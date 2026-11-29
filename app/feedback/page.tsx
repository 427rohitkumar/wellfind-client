import type { Metadata } from 'next';
import TutorFeedbackForm from '@/components/feedback/TutorFeedbackForm';

export const metadata: Metadata = {
  title: 'Parent & Student Feedback | Wellfind Academic',
  description: 'Share feedback or rating for your allocated Wellfind Academic home tutor using your Student ID or phone number.',
};

export default function FeedbackLookupPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-100 via-slate-50 to-teal-50/30 px-4 py-10 sm:py-14">
      <TutorFeedbackForm />
    </main>
  );
}
