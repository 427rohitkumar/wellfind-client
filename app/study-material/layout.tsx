import { notFound } from "next/navigation";

/** Study Material pages are temporarily hidden on the public website. */
export default function HiddenStudyMaterialLayout() {
  notFound();
}
