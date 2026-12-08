import { Suspense } from 'react';
import type { Metadata } from 'next';
import CoursePaymentCheckout from '@/components/pay/CoursePaymentCheckout';

export const instant = false;

export const metadata: Metadata = {
  title: 'Skill Course Payment | Wellfind Academic',
  robots: { index: false, follow: false },
};

async function CoursePaymentLoader({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <CoursePaymentCheckout token={token} />;
}

export default function CoursePaymentPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:py-16">
      <Suspense
        fallback={
          <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-medium text-slate-600">Loading payment page…</p>
          </div>
        }
      >
        <CoursePaymentLoader params={params} />
      </Suspense>
    </main>
  );
}
