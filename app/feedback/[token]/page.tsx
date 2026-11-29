import { Suspense } from 'react';
import type { Metadata } from 'next';
import TutorFeedbackForm from '@/components/feedback/TutorFeedbackForm';

export const instant = false;

export const metadata: Metadata = {
  title: 'Tutor Feedback | Wellfind Academic',
  robots: { index: false, follow: false },
};

async function FeedbackLoader({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <TutorFeedbackForm token={token} />;
}

export default function FeedbackTokenPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-100 via-slate-50 to-teal-50/30 px-4 py-10 sm:py-14">
      <Suspense
        fallback={
          <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg">
            <p className="text-sm font-medium text-slate-600">Loading feedback form…</p>
          </div>
        }
      >
        <FeedbackLoader params={params} />
      </Suspense>
    </main>
  );
}
