import { Suspense } from 'react';
import type { Metadata } from 'next';
import StudentAddressForm from '@/components/address/StudentAddressForm';

export const instant = false;

export const metadata: Metadata = {
  title: 'Complete Home Address | Wellfind Academic',
  robots: { index: false, follow: false },
};

async function AddressLoader({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <StudentAddressForm token={token} />;
}

export default function StudentAddressPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-100 via-slate-50 to-teal-50/30 px-4 py-10 sm:py-14">
      <Suspense
        fallback={
          <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-medium text-slate-600">Loading address form…</p>
          </div>
        }
      >
        <AddressLoader params={params} />
      </Suspense>
    </main>
  );
}
