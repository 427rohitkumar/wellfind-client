import type { Metadata } from 'next';
import { OnlineTestPreview } from '@/components/test/OnlineTestPreview';

export const metadata: Metadata = {
  title: 'Test Preview | Wellfind Academic',
  robots: { index: false, follow: false },
};

export default function TestPreviewPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <OnlineTestPreview />
    </main>
  );
}
