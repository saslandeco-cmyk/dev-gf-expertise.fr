"use client";

import { useEffect } from "react";

// The migrated markup has two Elementor video widgets that embedded a real
// <iframe src="youtube.com/embed/..."> eagerly - Lighthouse measured that at
// ~600KB of YouTube player JS loaded on every homepage visit, whether or not
// anyone watches. content/__home__/body.html now has <div class="yt-facade">
// placeholders instead (data-yt-id + data-yt-thumb); this builds a static
// thumbnail + play button for each one and only creates the real iframe once
// clicked.
export default function YouTubeFacade() {
  useEffect(() => {
    const facades = document.querySelectorAll<HTMLDivElement>(".yt-facade");

    facades.forEach((el) => {
      const videoId = el.dataset.ytId;
      const thumb = el.dataset.ytThumb;
      if (!videoId) return;

      el.style.position = "relative";
      el.style.cursor = "pointer";
      el.style.backgroundColor = "#000";
      el.style.minHeight = "150px";
      if (thumb) {
        el.style.backgroundImage = `url(${thumb})`;
        el.style.backgroundSize = "cover";
        el.style.backgroundPosition = "center";
      }

      const playButton = document.createElement("div");
      playButton.setAttribute("aria-hidden", "true");
      playButton.style.cssText =
        "position:absolute;inset:0;display:flex;align-items:center;justify-content:center;";
      playButton.innerHTML = `
        <svg width="68" height="48" viewBox="0 0 68 48">
          <path d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,0,34,0,34,0S12.21,0,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0,13.05,0,24,0,24s0,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19C12.21,48,34,48,34,48 s21.79,0,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C68,34.95,68,24,68,24S68,13.05,66.52,7.74z" fill="#f00" opacity="0.85"/>
          <path d="M 45,24 27,14 27,34" fill="#fff"/>
        </svg>`;
      el.appendChild(playButton);

      el.addEventListener(
        "click",
        () => {
          const iframe = document.createElement("iframe");
          iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
          iframe.title = "Vidéo GF Expertise";
          iframe.style.cssText = "width:100%;height:100%;border:0;";
          iframe.allow =
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
          iframe.allowFullscreen = true;
          el.replaceWith(iframe);
        },
        { once: true }
      );
    });
  }, []);

  return null;
}
