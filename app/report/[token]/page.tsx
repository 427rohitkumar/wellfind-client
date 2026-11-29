import { Suspense } from 'react';
import type { Metadata } from 'next';
import PublicProgressReportView from '@/components/report/PublicProgressReportView';

export const instant = false;

export const metadata: Metadata = {
  title: 'Student Progress Report | Wellfind Academic',
  robots: { index: false, follow: false },
};

async function ReportLoader({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <PublicProgressReportView token={token} />;
}

export default function PublicProgressReportPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:py-16">
      <Suspense
        fallback={
          <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-medium text-slate-600">Loading progress report…</p>
          </div>
        }
      >
        <ReportLoader params={params} />
      </Suspense>
    </main>
  );
}
