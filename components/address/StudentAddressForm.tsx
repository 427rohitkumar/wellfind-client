'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Image from 'next/image';
import { getPublicStudentAddress, submitPublicStudentAddress, type PublicStudentAddress } from '@/lib/api';

export default function StudentAddressForm({ token }: { token: string }) {
  const [student, setStudent] = useState<PublicStudentAddress | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedMsg, setSavedMsg] = useState('');
  const [fullAddress, setFullAddress] = useState('');
  const [landmark, setLandmark] = useState('');
  const [pincode, setPincode] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await getPublicStudentAddress(token);
        if (!active) return;
        if (res.success && res.data) {
          setStudent(res.data);
          setFullAddress(res.data.fullAddress || '');
          setLandmark(res.data.addressLandmark || '');
          setPincode(res.data.pincode || '');
        } else {
          setError(res.message || 'Address link not found or expired.');
        }
      } catch {
        if (active) setError('Unable to load address form. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [token]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    setError('');
    setSavedMsg('');
    try {
      const res = await submitPublicStudentAddress(token, {
        fullAddress,
        addressLandmark: landmark,
        pincode,
      });
      if (res.success && res.data) {
        setStudent(res.data);
        setSavedMsg('Home address saved successfully! Your assigned tutor and Wellfind Academic team can now view it.');
      } else {
        setError(res.message || 'Please check the address details and try again.');
      }
    } catch {
      setError('Could not save address. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-lg">
        <p className="text-sm font-medium text-slate-600">Loading student address form…</p>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-red-200 bg-white p-8 text-center shadow-lg">
        <h1 className="text-xl font-bold text-[#0B1E36]">Address Link Unavailable</h1>
        <p className="mt-2 text-sm text-red-600">{error || 'This link is invalid or expired.'}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl md:grid-cols-12">
      {/* Left Brand Panel */}
      <div className="flex flex-col justify-between bg-[#0B1E36] p-5 text-white md:col-span-5 md:p-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2DD4BF]/15 px-3 py-1 text-xs font-semibold text-[#2DD4BF] ring-1 ring-[#2DD4BF]/30">
            Wellfind Academic
          </span>
          <h2 className="mt-3 text-lg font-bold leading-snug text-white md:mt-4 md:text-xl">
            Help your home tutor reach you easily
          </h2>
          <p className="mt-2 hidden text-xs leading-relaxed text-slate-300 md:block">
            Share your exact house/flat details and nearby landmark so your assigned tutor arrives on time.
          </p>
        </div>

        <div className="my-5 hidden overflow-hidden rounded-2xl bg-[#0B1E36] p-2 ring-1 ring-white/10 md:block">
          <Image
            src="/home-address-illustration.jpg"
            alt="Home tuition address location illustration"
            width={480}
            height={480}
            className="h-auto max-h-64 w-full rounded-xl object-contain"
            priority
          />
        </div>

        <div className="mt-4 rounded-2xl bg-white/5 p-3.5 ring-1 ring-white/10 md:mt-0">
          <div className="text-[11px] font-medium uppercase tracking-wider text-[#2DD4BF]">Student Profile</div>
          <div className="mt-1 text-sm font-semibold text-white">{student.name}</div>
          <div className="text-xs text-slate-300">
            {student.studentClass} · {student.customLocality || student.locality}
          </div>
          <div className="mt-2 text-[11px] text-slate-400">
            Private &amp; secure · Visible only to Wellfind Academic &amp; your assigned tutor.
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="p-7 md:col-span-7 md:p-9">
        <h1 className="text-2xl font-bold text-[#0B1E36]">Complete Home Address</h1>
        <p className="mt-1 text-sm text-slate-600">
          Enter your complete residential address for home tuition visits.
        </p>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
        {savedMsg && (
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-900">
            {savedMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-[#0B1E36]">
              House / Flat No., Building, Street, Mohalla <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={3}
              required
              maxLength={500}
              value={fullAddress}
              onChange={(e) => setFullAddress(e.target.value)}
              placeholder="e.g. House No. 42, Road No. 3, Near Shiv Mandir, Kankarbagh, Patna"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#14B8A6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-[#0B1E36]">Nearby Landmark</label>
              <input
                type="text"
                maxLength={200}
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder="e.g. Near Kendriya Vidyalaya"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#14B8A6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0B1E36]">Pincode</label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="800020"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#14B8A6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-xl bg-[#2DD4BF] px-5 py-3.5 text-sm font-bold text-[#0B1E36] shadow-sm transition hover:bg-[#14B8A6] disabled:opacity-60"
          >
            {saving ? 'Saving Address…' : 'Save Home Address'}
          </button>
        </form>
      </div>
    </div>
  );
}
