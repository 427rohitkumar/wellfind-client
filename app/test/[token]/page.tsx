import type { Metadata } from 'next';
import { OnlineTestAttempt } from '@/components/test/OnlineTestAttempt';

export const metadata: Metadata = {
  title: 'Online Assessment Test | Wellfind Academic',
  robots: { index: false, follow: false },
};

export default async function OnlineTestPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <OnlineTestAttempt token={token} />
    </main>
  );
}
