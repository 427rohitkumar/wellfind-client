import { Suspense } from 'react';
import type { Metadata } from 'next';
import CertificateVerifier from '@/components/certificates/CertificateVerifier';

export const instant = false;

// A single certificate names a student, so these pages stay out of search engines.
export const metadata: Metadata = {
  title: 'Certificate Verification',
  robots: { index: false, follow: false },
};

async function Loader({ params }: { params: Promise<{ certificateId: string }> }) {
  const { certificateId } = await params;
  return <CertificateVerifier key={certificateId} initialId={certificateId} />;
}

export default function CertificatePage({ params }: { params: Promise<{ certificateId: string }> }) {
  return (
    <main className="min-h-screen bg-[#EAF0F8] px-4 py-12 sm:py-16">
      <Suspense fallback={<p className="text-center text-sm text-[#53647D]">Checking certificate…</p>}>
        <Loader params={params} />
      </Suspense>
    </main>
  );
}
