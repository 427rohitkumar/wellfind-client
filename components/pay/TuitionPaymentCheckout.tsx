"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, CreditCard, Loader2, ShieldCheck, AlertCircle, BookOpen, Calendar, FileText, Printer, Receipt } from "lucide-react";

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "https://api.wellfindacademic.com").replace(/\/+$/, "");

interface TuitionHistoryItem {
  paymentId: number;
  billingMonth: string;
  monthLabel: string;
  amount: number;
  status: string;
  method: string | null;
  collectionChannel: string | null;
  referenceNumber: string | null;
  paidAt: string | null;
  paymentToken: string | null;
  invoiceNumber: string;
  receiptNumber: string | null;
}

interface TuitionInfo {
  paymentId: number;
  status: string;
  amount: number;
  currency: string;
  billingMonth: string;
  monthLabel: string;
  invoiceNumber?: string;
  receiptNumber?: string | null;
  parentName?: string | null;
  studentName: string;
  studentClass: string;
  subject: string;
  teacherName: string;
  paidAt: string | null;
  method: string | null;
  collectionChannel?: string | null;
  collectedByName?: string | null;
  referenceNumber?: string | null;
  razorpayPaymentId: string | null;
  gatewayConfigured: boolean;
  keyId: string | null;
  mode: "test" | "live";
  history?: TuitionHistoryItem[];
}

const CHANNEL_LABEL: Record<string, string> = {
  razorpay_link: "Online (Razorpay)",
  cash: "Cash",
  direct_qr: "Direct UPI / QR",
};

function fmtDate(iso?: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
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
    <div className="mx-auto max-w-xl space-y-6">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:border-slate-300 print:shadow-none">
        <div className="bg-[#101D36] px-6 py-6 text-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35D0BA]">Wellfind Academic</span>
            <div className="flex items-center gap-2">
              {info.mode === "test" && (
                <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                  TEST MODE
                </span>
              )}
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                  paidDone ? "bg-emerald-400/20 text-emerald-200" : "bg-white/10 text-slate-200"
                }`}
              >
                {paidDone ? "Receipt" : "Invoice"}
              </span>
            </div>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold">
            {paidDone ? "Official Tuition Fee Receipt" : "Monthly Tuition Fee"}
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            {info.studentName} {info.studentClass ? `(${info.studentClass})` : ""} · {info.subject}
          </p>
        </div>

        <div className="space-y-5 p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-sm">
            {info.invoiceNumber && (
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-600"><FileText className="h-4 w-4" /> Invoice No.</span>
                <span className="font-mono text-xs font-semibold text-slate-900">{info.invoiceNumber}</span>
              </div>
            )}
            {paidDone && info.receiptNumber && (
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-600"><Receipt className="h-4 w-4 text-emerald-600" /> Receipt No.</span>
                <span className="font-mono text-xs font-bold text-emerald-700">{info.receiptNumber}</span>
              </div>
            )}
            {info.parentName && (
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Parent / Guardian</span>
                <span className="font-semibold text-slate-900">{info.parentName}</span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-600"><Calendar className="h-4 w-4" /> Billing Month</span>
              <span className="font-semibold text-slate-900">{info.monthLabel || info.billingMonth}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-600"><BookOpen className="h-4 w-4" /> Subject &amp; Tutor</span>
              <span className="font-semibold text-slate-900">{info.subject} · {info.teacherName}</span>
            </div>
            {paidDone && (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Payment Mode</span>
                  <span className="font-semibold text-slate-900">
                    {CHANNEL_LABEL[info.collectionChannel || ""] || (info.method ? info.method.toUpperCase() : "Online")}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Paid On</span>
                  <span className="font-semibold text-slate-900">{fmtDate(info.paidAt)}</span>
                </div>
              </>
            )}
            <div className="flex items-center justify-between border-t border-slate-200 pt-2.5">
              <span className="font-semibold text-slate-700">{paidDone ? "Amount Paid" : "Total Fee"}</span>
              <span className="text-xl font-extrabold text-[#101D36]">₹{info.amount.toLocaleString("en-IN")}</span>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-lg bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700 print:hidden">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {paidDone ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <div>
                <h2 className="text-lg font-bold text-emerald-900">Payment Confirmed!</h2>
                <p className="mt-1 text-sm text-emerald-800">
                  ₹{info.amount.toLocaleString("en-IN")} received for {info.monthLabel || info.billingMonth}.
                </p>
                {(info.referenceNumber || info.razorpayPaymentId) && (
                  <p className="mt-1.5 font-mono text-xs text-emerald-700">
                    Reference ID: {info.referenceNumber || info.razorpayPaymentId}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#101D36] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#192c4e] cursor-pointer print:hidden"
              >
                <Printer className="h-4 w-4 text-[#35D0BA]" />
                Print / Download Receipt (PDF)
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={paying || !info.gatewayConfigured}
              onClick={startPayment}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#101D36] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#192c4e] disabled:opacity-60 cursor-pointer print:hidden"
            >
              {paying ? <Loader2 className="h-4 w-4 animate-spin" /> : <CreditCard className="h-4 w-4 text-[#35D0BA]" />}
              {paying ? "Opening Razorpay…" : `Pay ₹${info.amount.toLocaleString("en-IN")} (UPI QR / Card)`}
            </button>
          )}

          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 print:hidden">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>Secured by Razorpay · UPI QR, UPI Apps, Cards &amp; Netbanking</span>
          </div>
        </div>
      </div>

      {Array.isArray(info.history) && info.history.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm print:hidden">
          <h2 className="text-base font-bold text-slate-900">Payment History &amp; Receipts</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Monthly tuition invoices and receipts for {info.studentName}.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold uppercase text-slate-500">
                  <th className="py-2 pr-3">Month</th>
                  <th className="py-2 pr-3">Invoice / Receipt</th>
                  <th className="py-2 pr-3">Amount</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {info.history.map((item) => (
                  <tr key={item.paymentId}>
                    <td className="py-2.5 pr-3 font-medium text-slate-900">{item.monthLabel || item.billingMonth}</td>
                    <td className="py-2.5 pr-3 font-mono text-xs text-slate-600">
                      {item.receiptNumber || item.invoiceNumber}
                    </td>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">
                      ₹{Number(item.amount || 0).toLocaleString("en-IN")}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
                          item.status === "paid"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {item.status === "paid" ? "Paid" : "Pending"}
                      </span>
                    </td>
                    <td className="py-2.5 text-right">
                      {item.paymentToken ? (
                        item.paymentToken === token ? (
                          <span className="text-xs font-semibold text-slate-400">Viewing</span>
                        ) : (
                          <Link
                            href={`/pay/tuition/${item.paymentToken}`}
                            className="text-xs font-semibold text-teal-700 hover:underline"
                          >
                            {item.status === "paid" ? "View Receipt" : "Pay Now"}
                          </Link>
                        )
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
