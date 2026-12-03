'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  createPublicTestPaymentOrder,
  getPublicTestPayment,
  verifyPublicTestPayment,
  type PublicTestPayment,
} from '@/lib/api';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: (res: { error?: { description?: string } }) => void) => void;
    };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function TestPaymentCheckout({ token }: { token: string }) {
  const [test, setTest] = useState<PublicTestPayment | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await getPublicTestPayment(token);
        if (!active) return;
        if (res.success && res.data) {
          setTest(res.data);
        } else {
          setError(res.message || 'Payment link not found or expired.');
        }
      } catch {
        if (active) setError('Unable to load payment details. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [token]);

  const handlePay = async () => {
    if (!test || paying) return;
    setPaying(true);
    setError('');
    setSuccessMsg('');

    try {
      const sdkReady = await loadRazorpayScript();
      if (!sdkReady || !window.Razorpay) {
        setError('Could not load Razorpay checkout. Please check your internet connection.');
        setPaying(false);
        return;
      }

      const orderRes = await createPublicTestPaymentOrder(token);
      if (!orderRes.success || !orderRes.data) {
        setError(orderRes.message || 'Unable to start payment.');
        setPaying(false);
        return;
      }

      const { orderId, amount, currency, keyId } = orderRes.data;
      const modeLabel = test.mode === 'physical' ? 'Home Visit (Physical)' : 'Online (Digital)';

      const rzp = new window.Razorpay({
        key: keyId,
        amount,
        currency,
        name: 'Wellfind Academic',
        description: `${modeLabel} Assessment Test Fee`,
        image: 'https://wellfindacademic.com/icon-logo-wellfind-blue.png',
        order_id: orderId,
        notes: {
          testId: String(test.id),
          mode: test.mode,
        },
        theme: { color: '#101D36', backdrop_color: '#35D0BA' },
        modal: {
          ondismiss: () => setPaying(false),
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await verifyPublicTestPayment(token, response);
          if (verifyRes.success && verifyRes.data) {
            setTest(verifyRes.data.test);
            setSuccessMsg('Payment successful! Your assessment test is now confirmed for scheduling.');
          } else {
            setError(
              verifyRes.message ||
                'Payment completed, but verification is still syncing. Please refresh in a moment.',
            );
          }
          setPaying(false);
        },
      });

      rzp.on('payment.failed', (resp) => {
        setError(resp?.error?.description || 'Payment failed. Please try again.');
        setPaying(false);
      });

      rzp.open();
    } catch {
      setError('Something went wrong while initiating payment.');
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-medium text-slate-600">Loading assessment test payment details…</p>
      </div>
    );
  }

  if (!test) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-xl font-bold text-slate-900">Payment Link Unavailable</h1>
        <p className="mt-2 text-sm text-red-600">{error || 'This payment link is invalid or expired.'}</p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Go to Wellfind Academic
        </Link>
      </div>
    );
  }

  const modeLabel = test.mode === 'physical' ? 'Home Visit Assessment Test (Physical)' : 'Online Assessment Test (Digital)';
  const isPaid = test.paymentStatus === 'paid';
  const isWaived = test.paymentStatus === 'waived';
  const isCancelled = test.status === 'cancelled';

  return (
    <div className="mx-auto max-w-lg overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/5">
      {/* Branded Wellfind Header */}
      <div className="bg-gradient-to-br from-[#0B1E36] via-[#101D36] to-[#162B4D] px-6 py-5 text-white sm:px-8 sm:py-6">
        <div className="flex items-center justify-between gap-4">
          <Image
            src="/horizontal-logo.png"
            alt="Wellfind Academic"
            width={164}
            height={40}
            className="h-9 w-auto object-contain"
            priority
          />
          <div className="text-right">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-teal-200/80">
              Test Fee
            </div>
            <div className="text-3xl font-extrabold leading-tight text-[#35D0BA]">
              ₹{test.fee}
            </div>
          </div>
        </div>
        <div className="mt-4 border-t border-white/10 pt-4">
          <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            Assessment Test Payment
          </h1>
          <p className="mt-1 text-xs font-medium text-slate-300 sm:text-sm">{modeLabel}</p>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <dl className="divide-y divide-slate-100 text-sm">
          {test.student?.name && (
            <div className="flex items-center justify-between gap-4 py-2.5 first:pt-0">
              <dt className="text-slate-500">Student</dt>
              <dd className="font-semibold text-[#0B1E36]">{test.student.name}</dd>
            </div>
          )}
          {test.student?.studentClass && (
            <div className="flex items-center justify-between gap-4 py-2.5">
              <dt className="text-slate-500">Class</dt>
              <dd className="font-medium text-slate-900">{test.student.studentClass}</dd>
            </div>
          )}
          {test.student?.subjects?.length ? (
            <div className="flex items-center justify-between gap-4 py-2.5">
              <dt className="text-slate-500">Subjects</dt>
              <dd className="text-right font-medium text-slate-900">{test.student.subjects.join(', ')}</dd>
            </div>
          ) : null}
          {test.student?.locality && (
            <div className="flex items-center justify-between gap-4 py-2.5">
              <dt className="text-slate-500">Locality</dt>
              <dd className="font-medium text-slate-900">{test.student.locality}</dd>
            </div>
          )}
          <div className="flex items-center justify-between gap-4 py-2.5 last:pb-0">
            <dt className="text-slate-500">Payment Status</dt>
            <dd>
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${
                  isPaid
                    ? 'border-teal-200 bg-teal-50 text-teal-800'
                    : isWaived
                      ? 'border-sky-200 bg-sky-50 text-sky-800'
                      : isCancelled
                        ? 'border-slate-200 bg-slate-100 text-slate-700'
                        : 'border-amber-200 bg-amber-50 text-amber-800'
                }`}
              >
                {test.paymentStatus}
              </span>
            </dd>
          </div>
        </dl>

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="mt-5 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-900">
            {successMsg}
          </div>
        )}

        {isPaid ? (
          <div className="mt-6 rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-sm text-teal-950">
            <p className="font-semibold">Payment Received</p>
            {test.paidAt && (
              <p className="mt-1 text-teal-900">
                Paid on {new Date(test.paidAt).toLocaleString('en-IN')}
              </p>
            )}
            {test.paymentReference && (
              <p className="mt-1 font-mono text-xs text-teal-900">Ref: {test.paymentReference}</p>
            )}
            <p className="mt-2 text-teal-900">
              Our team will schedule your assessment test and share details on WhatsApp.
            </p>
          </div>
        ) : isWaived ? (
          <div className="mt-6 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-900">
            This assessment test fee has been waived by Wellfind Academic.
          </div>
        ) : isCancelled ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            This assessment test has been cancelled.
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={handlePay}
              disabled={paying}
              className="mt-6 w-full cursor-pointer rounded-xl bg-[#35D0BA] px-5 py-3.5 text-base font-extrabold text-[#0B1E36] shadow-md shadow-teal-500/20 transition hover:bg-[#29B8A3] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {paying ? 'Opening Razorpay…' : `Pay ₹${test.fee} Securely`}
            </button>
            {test.gatewayMode === 'test' && (
              <div className="mt-4 space-y-1.5 rounded-xl border border-dashed border-amber-400 bg-amber-50 p-3.5 text-xs text-amber-950">
                <div className="font-semibold">Razorpay Test Mode Credentials (Test Only)</div>
                <div>UPI ID: <code className="rounded bg-white px-1.5 py-0.5 font-mono">success@razorpay</code></div>
                <div>Domestic Visa: <code className="rounded bg-white px-1.5 py-0.5 font-mono">4100 2800 0000 1007</code> · Exp <code className="rounded bg-white px-1.5 py-0.5 font-mono">12/29</code> · CVV <code className="rounded bg-white px-1.5 py-0.5 font-mono">123</code> · OTP <code className="rounded bg-white px-1.5 py-0.5 font-mono">123456</code></div>
              </div>
            )}
          </>
        )}

        <p className="mt-4 text-center text-xs text-slate-500">
          Powered by Razorpay · UPI, Cards, NetBanking &amp; Wallets accepted
        </p>
      </div>
    </div>
  );
}
