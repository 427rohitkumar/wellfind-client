"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, CreditCard, Loader2, ShieldCheck, AlertCircle, BookOpen, Calendar } from "lucide-react";

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "https://api.wellfindacademic.com").replace(/\/+$/, "");

interface TuitionInfo {
  paymentId: number;
  status: string;
  amount: number;
  currency: string;
  billingMonth: string;
  monthLabel: string;
  studentName: string;
  studentClass: string;
  subject: string;
  teacherName: string;
  paidAt: string | null;
  method: string | null;
  razorpayPaymentId: string | null;
  gatewayConfigured: boolean;
  keyId: string | null;
  mode: "test" | "live";
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && (window as unknown as { Razorpay?: unknown }).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function TuitionPaymentCheckout({ token }: { token: string }) {
  const [info, setInfo] = useState<TuitionInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");
  const [paidDone, setPaidDone] = useState(false);

  const loadInfo = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/public/tuition-payments/${encodeURIComponent(token)}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || json.error || "Payment link not found.");
      const data = (json.data || json) as TuitionInfo;
      setInfo(data);
      if (data.status === "paid") setPaidDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load payment details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let alive = true;
    fetch(`${API_BASE}/api/public/tuition-payments/${encodeURIComponent(token)}`)
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || json.error || "Payment link not found.");
        return (json.data || json) as TuitionInfo;
      })
      .then((data) => {
        if (!alive) return;
        setInfo(data);
        if (data.status === "paid") setPaidDone(true);
      })
      .catch((err) => {
        if (!alive) return;
        setError(err instanceof Error ? err.message : "Could not load payment details.");
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [token]);

  const startPayment = async () => {
    if (!info) return;
    setPaying(true);
    setError("");
    try {
      const ok = await loadRazorpayScript();
      if (!ok) throw new Error("Failed to load Razorpay Checkout. Check your internet connection.");

      const orderRes = await fetch(`${API_BASE}/api/public/tuition-payments/${encodeURIComponent(token)}/order`, {
        method: "POST",
      });
      const orderJson = await orderRes.json();
      if (!orderRes.ok) throw new Error(orderJson.message || orderJson.error || "Could not start payment.");
      const order = orderJson.data || orderJson;

      const RazorpayCtor = (window as unknown as { Razorpay: new (opts: Record<string, unknown>) => { open: () => void } }).Razorpay;
      const rzp = new RazorpayCtor({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency || "INR",
        order_id: order.orderId,
        name: "Wellfind Academic",
        description: `Monthly Tuition Fee (${info.monthLabel || info.billingMonth}) — ${info.studentName}`,
        theme: { color: "#101D36" },
        handler: async (resp: Record<string, string>) => {
          try {
            const verifyRes = await fetch(`${API_BASE}/api/public/tuition-payments/${encodeURIComponent(token)}/verify`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(resp),
            });
            const verifyJson = await verifyRes.json();
            if (!verifyRes.ok) throw new Error(verifyJson.message || verifyJson.error || "Payment verification failed.");
            setPaidDone(true);
            await loadInfo();
          } catch (e) {
            setError(e instanceof Error ? e.message : "Verification failed.");
          } finally {
            setPaying(false);
          }
        },
        modal: {
          ondismiss: () => setPaying(false),
        },
      });
      rzp.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not initiate payment.");
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <Loader2 className="mx-auto h-8 w-8 animate-spin text-[#101D36]" />
        <p className="mt-3 text-sm font-medium text-slate-600">Loading tuition fee details…</p>
      </div>
    );
  }

  if (error && !info) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
        <AlertCircle className="mx-auto h-10 w-10 text-rose-500" />
        <h1 className="mt-3 text-lg font-bold text-slate-900">Payment Link Unavailable</h1>
        <p className="mt-1 text-sm text-slate-600">{error}</p>
        <Link href="/" className="mt-5 inline-block rounded-lg bg-[#101D36] px-5 py-2.5 text-sm font-semibold text-white">
          Go to Wellfind Academic
        </Link>
      </div>
    );
  }

  if (!info) return null;

  return (
    <div className="mx-auto max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="bg-[#101D36] px-6 py-6 text-white">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#35D0BA]">Wellfind Academic</span>
          {info.mode === "test" && (
            <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
              TEST MODE
            </span>
          )}
        </div>
        <h1 className="mt-2 text-2xl font-extrabold">Monthly Tuition Fee</h1>
        <p className="mt-1 text-sm text-slate-300">
          {info.studentName} {info.studentClass ? `(${info.studentClass})` : ""} · {info.subject}
        </p>
      </div>

      <div className="space-y-5 p-6">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-sm">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-slate-600"><Calendar className="h-4 w-4" /> Billing Month</span>
            <span className="font-semibold text-slate-900">{info.monthLabel || info.billingMonth}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-slate-600"><BookOpen className="h-4 w-4" /> Subject &amp; Tutor</span>
            <span className="font-semibold text-slate-900">{info.subject} · {info.teacherName}</span>
          </div>
          <div className="flex items-center justify-between border-t border-slate-200 pt-2.5">
            <span className="font-semibold text-slate-700">Total Fee</span>
            <span className="text-xl font-extrabold text-[#101D36]">₹{info.amount.toLocaleString("en-IN")}</span>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-lg bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {paidDone ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <h2 className="mt-2 text-lg font-bold text-emerald-900">Payment Confirmed!</h2>
            <p className="mt-1 text-sm text-emerald-800">
              ₹{info.amount.toLocaleString("en-IN")} received for {info.monthLabel || info.billingMonth}.
            </p>
            {info.razorpayPaymentId && (
              <p className="mt-2 text-xs text-emerald-700">Reference ID: {info.razorpayPaymentId}</p>
            )}
          </div>
        ) : (
          <button
            type="button"
            disabled={paying || !info.gatewayConfigured}
            onClick={startPayment}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#101D36] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#192c4e] disabled:opacity-60 cursor-pointer"
          >
            {paying ? <Loader2 className="h-4 w-4 animate-spin" /> : <CreditCard className="h-4 w-4 text-[#35D0BA]" />}
            {paying ? "Opening Razorpay…" : `Pay ₹${info.amount.toLocaleString("en-IN")} (UPI QR / Card)`}
          </button>
        )}

        <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span>Secured by Razorpay · UPI QR, UPI Apps, Cards &amp; Netbanking</span>
        </div>
      </div>
    </div>
  );
}
