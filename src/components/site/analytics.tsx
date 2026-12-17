import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

const id = import.meta.env["VITE_GA_MEASUREMENT_ID"];
const preference = "sevakund-analytics";
let lastPath = "";

export function Analytics() {
  const path = useRouterState({ select: ({ location }) => location.pathname });
  const [choice, setChoice] = useState<string | null>(null);
  useEffect(() => {
    try {
      setChoice(localStorage.getItem(preference) ?? "ask");
    } catch {
      setChoice("no");
    }
  }, []);
  useEffect(() => {
    if (choice !== "yes" || !/^G-[A-Z0-9]+$/.test(id) || path.startsWith("/admin")) return;
    const w = window as Window & { dataLayer?: unknown[] };
    function tag(..._args: unknown[]) {
      // The Google tag consumes an arguments object for each command.
      // eslint-disable-next-line prefer-rest-params -- gtag requires an Arguments object
      w.dataLayer?.push(arguments);
    }
    if (!document.getElementById("sevakund-ga")) {
      w.dataLayer ??= [];
      tag("js", new Date());
      tag("config", id, { send_page_view: false, allow_google_signals: false });
      const script = document.createElement("script");
      script.id = "sevakund-ga";
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
      document.head.appendChild(script);
    }
    if (lastPath !== path) {
      lastPath = path;
      tag("event", "page_view", {
        page_location: location.origin + path,
        page_title: document.title,
      });
    }
  }, [path, choice]);
  if (!/^G-[A-Z0-9]+$/.test(id) || !choice) return null;
  function choose(value: string) {
    try {
      localStorage.setItem(preference, value);
    } catch {
      return;
    }
    setChoice(value);
    if (choice === "yes") window.location.reload();
  }
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 py-3 text-sm">
      {choice === "ask" && (
        <>
          Allow Google Analytics cookies to measure page visits?
          <button className="underline" onClick={() => choose("no")}>
            Decline
          </button>
        </>
      )}
      <button className="underline" onClick={() => choose(choice === "yes" ? "no" : "yes")}>
        {choice === "yes" ? "Disable analytics" : "Allow analytics"}
      </button>
    </div>
  );
}
