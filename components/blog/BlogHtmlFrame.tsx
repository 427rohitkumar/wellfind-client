"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

function buildSrcDoc(html: string): string {
  if (/<!doctype|<html[\s>]/i.test(html)) {
    return html;
  }
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; line-height: 1.65; }
  </style>
</head>
<body>${html}</body>
</html>`;
}

const CACHE_PREFIX = "wf_blog_html_v1:";

export function BlogHtmlFrame({
  html,
  title,
  cacheKey,
}: {
  html: string;
  title: string;
  cacheKey?: string;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(900);
  const renderedHtml =
    html ||
    (typeof window !== "undefined" && cacheKey
      ? window.localStorage.getItem(`${CACHE_PREFIX}${cacheKey}`) || ""
      : "");

  useEffect(() => {
    if (!html || typeof window === "undefined" || !cacheKey) return;
    try {
      window.localStorage.setItem(`${CACHE_PREFIX}${cacheKey}`, html);
    } catch {
      // Ignore storage quota errors
    }
  }, [html, cacheKey]);

  const syncHeight = useCallback(() => {
    const doc = iframeRef.current?.contentWindow?.document;
    if (!doc) return;
    const h = Math.max(
      doc.documentElement?.scrollHeight || 0,
      doc.body?.scrollHeight || 0,
    );
    if (h > 200) setHeight(h);
  }, []);

  useEffect(() => {
    const timer = setInterval(syncHeight, 600);
    return () => clearInterval(timer);
  }, [syncHeight]);

  return (
    <iframe
      ref={iframeRef}
      title={title}
      srcDoc={buildSrcDoc(renderedHtml)}
      onLoad={syncHeight}
      style={{ width: "100%", height: `${height}px`, border: "none", display: "block" }}
      sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
    />
  );
}
