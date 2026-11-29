"use client";

import { useEffect, useRef } from "react";

const ORIGIN = "https://app.eventsage.io";
const FORM_ID = "eventsage-form-event-inquiry-8e8217ea";

type EventsageMessage = {
  type?: unknown;
  height?: unknown;
  redirect_url?: unknown;
};

export default function EventsageForm() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      const frame = iframeRef.current;
      if (!e.source || !e.data || !frame) return;
      if (frame.contentWindow !== e.source) return;

      const data = e.data as EventsageMessage;

      if (data.type === "eventsage:form_resize" && typeof data.height === "number") {
        // 24px breathing room avoids inner scroll jitter when content
        // animates (validation errors expanding/collapsing, etc.).
        frame.style.height = `${data.height + 24}px`;
        frame.contentWindow?.postMessage({ type: "eventsage:host_takes_redirect" }, ORIGIN);
      } else if (
        data.type === "eventsage:redirect" &&
        e.origin === ORIGIN &&
        typeof data.redirect_url === "string"
      ) {
        try {
          const u = new URL(data.redirect_url);
          if (u.protocol !== "https:" && u.protocol !== "http:") return;
          try {
            window.top!.location.href = u.href;
          } catch {
            window.location.href = u.href;
          }
        } catch {
          // Ignore malformed URLs.
        }
      }
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={iframeRef}
      id={FORM_ID}
      title="Event inquiry form"
      src={`${ORIGIN}/f/event-inquiry-8e8217ea?embed=1`}
      width="100%"
      className="mx-auto"
      style={{ border: 0, minHeight: 700, maxWidth: 600, display: "block" }}
    />
  );
}
