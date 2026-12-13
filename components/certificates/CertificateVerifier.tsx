'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { BadgeCheck, Ban, SearchX } from 'lucide-react';
import { verifyCertificate, type CertificateVerification } from '@/lib/api';

type Result =
  | { kind: 'loading' }
  | { kind: 'found'; data: CertificateVerification }
  | { kind: 'missing' }
  | { kind: 'error'; message: string };

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

const card = 'rounded-2xl border border-[#D7E2EE] bg-white p-6 shadow-sm sm:p-8';

export default function CertificateVerifier({ initialId = '' }: { initialId?: string }) {
  const router = useRouter();
  const [value, setValue] = useState(initialId);
  const [result, setResult] = useState<Result | null>(initialId ? { kind: 'loading' } : null);

  useEffect(() => {
    if (!initialId) return;
    let active = true;
    verifyCertificate(initialId)
      .then((res) => {
        if (active) setResult(res.success && res.data ? { kind: 'found', data: res.data } : { kind: 'missing' });
      })
      .catch((err) => {
        if (active) setResult({ kind: 'error', message: err instanceof Error ? err.message : 'Please try again.' });
      });
    return () => {
      active = false;
    };
  }, [initialId]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const id = value.trim().toUpperCase();
    if (!id) return;
    if (id === initialId.toUpperCase()) window.location.reload();
    else router.push(`/verify/${encodeURIComponent(id)}`);
  };

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5">
      <div className={card}>
        <h1 className="text-2xl font-extrabold text-[#101D36] sm:text-3xl">Verify a certificate</h1>
        <p className="mt-2 text-sm text-[#53647D]">
          Enter the Certificate ID printed on a Wellfind Academic certificate, or scan its QR code.
        </p>
        <form onSubmit={submit} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="certificate-id" className="sr-only">Certificate ID</label>
          <input
            id="certificate-id"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="WF-XXXX-XXXX-XXXX-XXXX"
            maxLength={40}
            autoComplete="off"
            className="flex-1 rounded-xl border border-[#D7E2EE] px-4 py-3 font-mono text-sm uppercase text-[#101D36]"
          />
          <button type="submit" className="rounded-xl bg-[#101D36] px-6 py-3 text-sm font-bold text-white">
            Verify
          </button>
        </form>
      </div>

      <div aria-live="polite">
        {result?.kind === 'loading' && <p className="text-center text-sm text-[#53647D]">Checking certificate…</p>}
        {result?.kind === 'error' && <div className={`${card} text-sm text-red-700`}>{result.message}</div>}
        {result?.kind === 'missing' && (
          <div className={`${card} flex items-start gap-3`}>
            <SearchX className="h-6 w-6 shrink-0 text-[#53647D]" />
            <div>
              <p className="font-bold text-[#101D36]">No certificate found</p>
              <p className="mt-1 text-sm text-[#53647D]">
                Check the ID and try again. Wellfind Academic has not issued a certificate with this ID.
              </p>
            </div>
          </div>
        )}
        {result?.kind === 'found' && <Certificate data={result.data} />}
      </div>
    </div>
  );
}

function Certificate({ data }: { data: CertificateVerification }) {
  const valid = data.status === 'VALID';
  const rows = [
    ['Student', data.studentName],
    ['Course', data.courseName],
    ['Completed on', formatDate(data.completionDate)],
    ['Issued on', formatDate(data.issueDate)],
    ['Certificate ID', data.certificateId],
    ['Issued by', data.issuedBy],
    ['Status', data.status],
  ];
  return (
    <div className={card}>
      <div
        className={`flex items-center gap-3 rounded-xl p-4 ${valid ? 'bg-[#D7F6F1] text-[#0F6F63]' : 'bg-red-50 text-red-700'}`}
      >
        {valid ? <BadgeCheck className="h-7 w-7 shrink-0" /> : <Ban className="h-7 w-7 shrink-0" />}
        <div>
          <p className="font-extrabold">{valid ? 'Genuine certificate' : 'This certificate has been revoked'}</p>
          <p className="text-sm">
            {valid ? 'Issued by Wellfind Academic and currently valid.' : 'Wellfind Academic no longer considers it valid.'}
          </p>
        </div>
      </div>
      <dl className="mt-5 divide-y divide-[#EAF0F8]">
        {rows.map(([label, text]) => (
          <div key={label} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-4">
            <dt className="w-36 shrink-0 text-sm text-[#53647D]">{label}</dt>
            <dd className="break-words text-sm font-bold text-[#101D36]">{text}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs text-[#53647D]">
        This is a course completion certificate issued by Wellfind Academic. It is not a government-recognised qualification.
      </p>
    </div>
  );
}
