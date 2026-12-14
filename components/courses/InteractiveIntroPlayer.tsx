"use client";

import { useMemo } from "react";

export function isInteractivePlayerUrl(url?: string | null): boolean {
  return /\.(player\.js|js|manifest\.json)(\?|$)/i.test(String(url || "").trim());
}

function buildIntroPlayerSrcDoc(scriptUrl: string): string {
  const safeUrl = JSON.stringify(scriptUrl);
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #090d16;
      font-family: system-ui, -apple-system, sans-serif;
    }
    motioncraft-player {
      width: 100%;
      height: 100%;
      display: block;
    }
    #wf-loading {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      color: #cbd5e1;
      font-size: 13px;
    }
    #wf-spinner {
      width: 28px;
      height: 28px;
      border: 3px solid rgba(53, 208, 186, 0.25);
      border-top-color: #35d0ba;
      border-radius: 50%;
      animation: wfspin 0.8s linear infinite;
    }
    @keyframes wfspin {
      to { transform: rotate(360deg); }
    }
  </style>
</head>
<body>
  <div id="wf-loading">
    <div id="wf-spinner"></div>
    <span id="wf-msg">Loading interactive course intro...</span>
  </div>
  <script>
    (function () {
      var url = ${safeUrl};
      var msgEl = document.getElementById("wf-msg");
      function mountScript(src) {
        var s = document.createElement("script");
        s.src = src;
        s.onload = function () {
          var el = document.getElementById("wf-loading");
          if (el) el.remove();
          var player = document.createElement("motioncraft-player");
          player.setAttribute("controls", "true");
          document.body.appendChild(player);
        };
        s.onerror = function () {
          var el = document.getElementById("wf-loading");
          if (el) {
            el.innerHTML = '<span style="color:#f87171;">Could not load interactive intro video.</span>';
          }
        };
        document.body.appendChild(s);
      }
      if (/\\.manifest\\.json(\\?|$)/i.test(url)) {
        fetch(url).then(function (r) {
          if (!r.ok) throw new Error("Manifest load failed");
          return r.json();
        }).then(function (manifest) {
          var chunks = Array.isArray(manifest.chunks) ? manifest.chunks : [];
          var done = 0;
          return Promise.all(chunks.map(function (cUrl) {
            return fetch(cUrl).then(function (r) {
              if (!r.ok) throw new Error("Chunk load failed");
              return r.text();
            }).then(function (txt) {
              done += 1;
              if (msgEl) msgEl.textContent = "Loading interactive video (" + done + "/" + chunks.length + ")...";
              return txt;
            });
          }));
        }).then(function (parts) {
          var blobUrl = URL.createObjectURL(new Blob(parts, { type: "application/javascript" }));
          mountScript(blobUrl);
        }).catch(function () {
          var el = document.getElementById("wf-loading");
          if (el) {
            el.innerHTML = '<span style="color:#f87171;">Could not load interactive intro video.</span>';
          }
        });
      } else {
        mountScript(url);
      }
    })();
  </script>
</body>
</html>`;
}

export function InteractiveIntroPlayer({
  playerUrl,
  title,
}: {
  playerUrl: string;
  title: string;
}) {
  const srcDoc = useMemo(() => buildIntroPlayerSrcDoc(playerUrl), [playerUrl]);
  return (
    <iframe
      key={playerUrl}
      srcDoc={srcDoc}
      title={title}
      allow="autoplay; fullscreen"
      allowFullScreen
      className="h-full w-full border-0"
    />
  );
}
