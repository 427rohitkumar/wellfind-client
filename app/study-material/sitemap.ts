import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { siteConfig } from "@/config/site";
import { classPath, coursePath, getStudyBook, getStudyList, slugify, subjectPath } from "@/lib/study";

/** /study-material/sitemap.xml: only pages that have published material. Empty when the API cannot be reached. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const items = await getStudyList().catch(() => []);
  const pages = new Map<string, string>();
  const touch = (path: string, at: string) => {
    if ((pages.get(path) ?? "") < at) pages.set(path, at);
  };
  const books = new Map<string, { board: string; studentClass: string; subject: string; at: string }>();
  for (const item of items) {
    pages.set(item.path, item.lastUpdated);
    if (item.track === "course") {
      touch(coursePath(item.courseName), item.lastUpdated);
      continue;
    }
    touch(classPath(item.board, item.studentClass), item.lastUpdated);
    touch(subjectPath(item.board, item.studentClass, item.subjectSlug), item.lastUpdated);
    const key = subjectPath(item.board, item.studentClass, item.subjectSlug);
    const book = books.get(key);
    if (!book || book.at < item.lastUpdated) books.set(key, { board: slugify(item.board), studentClass: slugify(item.studentClass), subject: item.subjectSlug, at: item.lastUpdated });
  }
  // Chapter overviews and practice pages come from each book's menu.
  await Promise.all(
    [...books.values()].map(async (b) => {
      const menu = await getStudyBook(b.board, b.studentClass, b.subject).catch(() => null);
      for (const c of menu?.chapters ?? []) {
        touch(c.path, b.at);
        if (c.practice) touch(c.practice.path, b.at);
      }
    }),
  );
  return [...pages].map(([path, updatedAt]) => ({ url: `${siteConfig.url}${path}`, lastModified: new Date(updatedAt), changeFrequency: "weekly" }));
}
