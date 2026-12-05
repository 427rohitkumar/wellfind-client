import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { siteConfig } from "@/config/site";
import { classPath, coursePath, getStudyList, notePath } from "@/lib/study";

/** /study-material/sitemap.xml: only pages that have published material. Empty when the API cannot be reached. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const items = await getStudyList().catch(() => []);
  const pages = new Map<string, string>();
  for (const item of items) {
    const parent = item.track === "course" ? coursePath(item.courseName) : classPath(item.board, item.studentClass);
    if ((pages.get(parent) ?? "") < item.updatedAt) pages.set(parent, item.updatedAt);
    pages.set(notePath(item.slug), item.updatedAt);
  }
  return [...pages].map(([path, updatedAt]) => ({ url: `${siteConfig.url}${path}`, lastModified: new Date(updatedAt), changeFrequency: "weekly" }));
}
