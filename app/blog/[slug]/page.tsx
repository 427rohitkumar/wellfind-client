import React, { Suspense } from "react";
import { redirect } from "next/navigation";

export const instant = false;

async function BlogSlugRedirect({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return redirect(`/blogs/${slug}`);
}

export default function BlogSlugRedirectPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={null}>
      <BlogSlugRedirect params={params} />
    </Suspense>
  );
}
