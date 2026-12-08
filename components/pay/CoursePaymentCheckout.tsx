'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  createPublicCoursePaymentOrder,
  getPublicCoursePayment,
  verifyPublicCoursePayment,
  type PublicCoursePayment,
} from '@/lib/api';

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

export default function CoursePaymentCheckout({ token }: { token: string }) {
  const [data, setData] = useState<PublicCoursePayment | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    let active = true;
    getPublicCoursePayment(token)
      .then((res) => {
        if (!active) return;
        if (res.success && res.data) setData(res.data);
        else setError(res.message || 'Payment link not found or expired.');
      })
      .catch(() => {
        if (active) setError('Unable to load course payment details.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  const handlePay = async () => {
    if (!data || paying) return;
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

      const orderRes = await createPublicCoursePaymentOrder(token);
      if (!orderRes.success || !orderRes.data) {
        setError(orderRes.message || 'Unable to start payment.');
        setPaying(false);
        return;
      }

      const { orderId, amount, currency, keyId } = orderRes.data;
      const rzp = new window.Razorpay({
        key: keyId,
        amount,
        currency,
        name: 'Wellfind Academic',
        description: `${data.courseTitle} (${data.durationLabel})`,
        order_id: orderId,
        prefill: {
          name: data.studentName,
          email: data.studentEmail,
          contact: data.studentPhone,
        },
        theme: { color: '#101D36', backdrop_color: '#35D0BA' },
        modal: {
          ondismiss: () => setPaying(false),
        },
        handler: async (resp: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          try {
            const verifyRes = await verifyPublicCoursePayment(token, resp);
            if (verifyRes.success && verifyRes.data?.settled) {
              setSuccessMsg('Payment successful! Your skill course enrollment is now active.');
              const refreshed = await getPublicCoursePayment(token);
              if (refreshed.success && refreshed.data) setData(refreshed.data);
            } else {
              setError(verifyRes.message || 'Payment verification failed.');
            }
          } catch {
            setError('Failed to verify payment. Please contact support if amount was debited.');
          } finally {
            setPaying(false);
          }
        },
      });

      rzp.on('payment.failed', (res: { error?: { description?: string } }) => {
        setError(res?.error?.description || 'Payment failed. Please try again.');
        setPaying(false);
      });
      rzp.open();
    } catch {
      setError('Something went wrong while starting payment.');
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-medium text-slate-600">Loading course payment details…</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-xl font-bold text-slate-900">Invalid Payment Link</h1>
        <p className="mt-2 text-sm text-slate-600">{error || 'This payment link is invalid or has expired.'}</p>
        <Link href="/" className="mt-6 inline-block rounded-lg bg-[#101D36] px-5 py-2.5 text-sm font-semibold text-white">
          Back to Home
        </Link>
      </div>
    );
  }

  const isPaid = data.paymentStatus === 'paid';

  return (
    <div className="mx-auto max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
      <div className="bg-gradient-to-br from-[#0B1E36] via-[#101D36] to-[#162B4D] px-6 py-5 text-white">
        <div className="flex items-center justify-between gap-4">
          <Image src="/horizontal-logo.png" alt="Wellfind Academic" width={164} height={40} className="h-9 w-auto object-contain" priority />
          <span className="rounded-full bg-[#35D0BA]/20 px-3 py-1 text-xs font-semibold text-[#35D0BA]">
            Skill Course Checkout
          </span>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <h1 className="text-xl font-bold text-slate-900">{data.courseTitle}</h1>
        <p className="mt-1 text-sm text-slate-500">
          {data.mainCategory} · {data.courseCategory} · {data.durationLabel}
        </p>

        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm space-y-2">
          <div className="flex justify-between">
            <span className="text-slate-500">Student Name</span>
            <span className="font-semibold text-slate-900">{data.studentName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Email</span>
            <span className="font-medium text-slate-800">{data.studentEmail}</span>
          </div>
          {data.studentPhone && (
            <div className="flex justify-between">
              <span className="text-slate-500">Phone</span>
              <span className="font-medium text-slate-800">{data.studentPhone}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-slate-500">Plan &amp; Duration</span>
            <span className="font-medium text-slate-800">{data.planName} ({data.durationLabel})</span>
          </div>
          <div className="border-t border-slate-200 pt-2 flex justify-between items-center">
            <span className="font-semibold text-slate-700">Total Payable</span>
            <span className="text-xl font-bold text-[#101D36]">₹{data.amountInr.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            {successMsg}
          </div>
        )}

        {isPaid ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
            <p className="text-base font-bold text-emerald-800">Payment Confirmed</p>
            <p className="mt-1 text-xs text-emerald-700">
              {data.razorpayPaymentId ? `Payment ID: ${data.razorpayPaymentId}` : 'Enrollment is active.'}
            </p>
            {data.expiresAt && (
              <p className="mt-1 text-xs text-emerald-700">
                Valid until {new Date(data.expiresAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
              </p>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={handlePay}
            disabled={paying}
            className="mt-6 w-full rounded-xl bg-[#35D0BA] px-5 py-3.5 text-sm font-bold text-[#101D36] shadow-md transition hover:bg-[#2bbfaa] disabled:opacity-60 cursor-pointer"
          >
            {paying ? 'Opening Razorpay…' : `Pay ₹${data.amountInr.toLocaleString('en-IN')} via Razorpay`}
          </button>
        )}
      </div>
    </div>
  );
}
