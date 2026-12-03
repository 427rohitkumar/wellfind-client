import { Suspense } from 'react';
import type { Metadata } from 'next';
import { OnlineTestAttempt } from '@/components/test/OnlineTestAttempt';

export const instant = false;

export const metadata: Metadata = {
  title: 'Online Assessment Test | Wellfind Academic',
  robots: { index: false, follow: false },
};

async function OnlineTestLoader({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <OnlineTestAttempt token={token} />;
}

export default function OnlineTestPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-medium text-slate-600">Loading online test…</p>
          </div>
        }
      >
        <OnlineTestLoader params={params} />
      </Suspense>
    </main>
  );
}
