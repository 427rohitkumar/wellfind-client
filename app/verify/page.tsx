import type { Metadata } from 'next';
import CertificateVerifier from '@/components/certificates/CertificateVerifier';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Verify a Certificate',
  description: 'Check whether a Wellfind Academic course completion certificate is genuine by entering its Certificate ID.',
  alternates: { canonical: `${siteConfig.url}/verify` },
};

export default function VerifyPage() {
  return (
    <main className="min-h-screen bg-[#EAF0F8] px-4 py-12 sm:py-16">
      <CertificateVerifier />
    </main>
  );
}
