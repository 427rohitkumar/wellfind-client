import { Suspense } from "react";
import type { Metadata } from "next";
import CourseReviewInviteClient from "@/components/courses/CourseReviewInviteClient";

export const instant = false;

export const metadata: Metadata = {
  title: "Verified Course Review",
  robots: { index: false, follow: false },
};

async function Loader({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <CourseReviewInviteClient key={token} token={token} />;
}

export default function CourseReviewInvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <main className="min-h-[75vh] bg-[#F8FAFC] px-4 py-12">
      <Suspense
        fallback={
          <p className="text-center text-sm text-[#53647D]">
            Loading review invitation...
          </p>
        }
      >
        <Loader params={params} />
      </Suspense>
    </main>
  );
}
