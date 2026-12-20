"use client";

import { useEffect, useRef } from "react";

const EVENTSAGE_ORIGIN = "https://app.eventsage.io";
const FORM_SLUG = "event-inquiry-8e8217ea";

export default function EventSageForm() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      const frame = iframeRef.current;
      if (!frame || !e.data || e.source !== frame.contentWindow) return;

      if (e.data.type === "eventsage:form_resize" && typeof e.data.height === "number") {
        // 24px of breathing room avoids inner scroll jitter when the form's
        // content animates (validation errors expanding and collapsing).
        frame.style.height = `${e.data.height + 24}px`;
        frame.contentWindow?.postMessage({ type: "eventsage:host_takes_redirect" }, EVENTSAGE_ORIGIN);
      } else if (
        e.data.type === "eventsage:redirect" &&
        e.origin === EVENTSAGE_ORIGIN &&
        typeof e.data.redirect_url === "string"
      ) {
        try {
          const url = new URL(e.data.redirect_url);
          if (url.protocol !== "https:" && url.protocol !== "http:") return;
          window.location.href = url.href;
        } catch {
          // Ignore malformed redirect URLs.
        }
      }
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={iframeRef}
      id={`eventsage-form-${FORM_SLUG}`}
      src={`${EVENTSAGE_ORIGIN}/f/${FORM_SLUG}?embed=1`}
      title="Event inquiry form"
      width="100%"
      className="block mx-auto w-full max-w-[600px] min-h-[700px] border-0"
    />
  );
}
