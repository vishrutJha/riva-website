"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

const GOOGLE_LISTING = "https://www.google.com/maps/search/?api=1&query=Riva+Skin+Hair+and+Aesthetics+Hennur+Bengaluru";

export default function ReviewFeed({ enabled }) {
  const [status, setStatus] = useState("waiting");
  const embedRef = useRef(null);

  useEffect(() => {
    if (!enabled || !embedRef.current) return undefined;
    const root = embedRef.current;
    let disposed = false;
    let timeout;
    const frames = new Set();
    const ready = () => {
      if (disposed) return;
      window.clearTimeout(timeout);
      setStatus("ready");
    };
    const inspect = () => {
      // The script being downloaded is not evidence that the feed has rendered.
      root.querySelectorAll("iframe").forEach((frame) => {
        if (frames.has(frame)) return;
        frames.add(frame);
        frame.addEventListener("load", ready);
      });
      const text = root.innerText?.trim() || "";
      if (text.length > 120 && !/^(loading|please wait)/i.test(text)) ready();
    };
    setStatus("loading");
    timeout = window.setTimeout(() => {
      if (!disposed) setStatus((current) => current === "ready" ? current : "unavailable");
    }, 12000);
    const observer = new MutationObserver(inspect);
    observer.observe(root, { childList: true, subtree: true, characterData: true });
    inspect();
    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      observer.disconnect();
      frames.forEach((frame) => frame.removeEventListener("load", ready));
    };
  }, [enabled]);

  const message = status === "ready" ? "" : status === "unavailable"
    ? "The review feed is unavailable here. You can still view Riva’s patient reviews on Google Maps."
    : enabled ? "Loading patient reviews…" : "Patient reviews will load when this section is in view.";

  return (
    <div className={`clinic-review-feed is-${status}`}>
      <p className="clinic-reviews-status" role="status">{message}</p>
      <div className="clinic-reviews-widget" aria-label="Live Google reviews for Riva Skin Clinic" aria-busy={status === "loading"} hidden={status === "unavailable" || !enabled}>
        {enabled && <div ref={embedRef} className="sk-ww-google-reviews" data-embed-id="25701879" />}
      </div>
      <a className="riva-button riva-button-secondary clinic-reviews-source" href={GOOGLE_LISTING} target="_blank" rel="noreferrer">View Riva on Google Maps</a>
      {enabled && <Script id="sociablekit-google-reviews" src="https://widgets.sociablekit.com/google-reviews/widget.js" strategy="afterInteractive" onError={() => setStatus("unavailable")} />}
    </div>
  );
}
