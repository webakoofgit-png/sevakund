import { useCopy } from "@/lib/copy";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function FloatingActions() {
  const { copy } = useCopy();
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? (window.scrollY / h) * 100 : 0;
      setProgress(p);
      setShow(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* scroll progress */}
      <div className="fixed top-0 inset-x-0 h-1 z-[60] pointer-events-none">
        <div
          className="h-full gradient-accent transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* WhatsApp */}
      <a
        href="https://wa.me/918788390876"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 end-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-[oklch(0.62_0.17_145)] text-white shadow-elevated transition hover:scale-110 animate-pulse-ring md:bottom-6 md:end-6 md:h-14 md:w-14"
        aria-label={copy("Chat on WhatsApp")}
      >
        <WhatsAppIcon className="h-5 w-5 md:h-6 md:w-6" />
      </a>

      {/* Back to top */}
      {show && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-18 end-4 z-40 grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground shadow-elevated transition hover:scale-110 animate-fade-in md:bottom-24 md:end-6 md:h-11 md:w-11"
          aria-label={copy("Back to top")}
        >
          <ArrowUp className="h-4.5 w-4.5 md:h-5 md:w-5" />
        </button>
      )}
    </>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M19.05 4.94A9.77 9.77 0 0 0 12.09 2C6.66 2 2.23 6.42 2.23 11.86c0 1.74.45 3.44 1.31 4.95L2.14 22l5.33-1.37a9.84 9.84 0 0 0 4.61 1.17h.01c5.43 0 9.86-4.42 9.86-9.86 0-2.63-1.02-5.1-2.9-7Zm-6.96 15.2h-.01a8.16 8.16 0 0 1-4.15-1.13l-.3-.18-3.16.81.84-3.08-.2-.32a8.14 8.14 0 0 1-1.25-4.38c0-4.5 3.67-8.17 8.19-8.17 2.18 0 4.23.85 5.78 2.39a8.1 8.1 0 0 1 2.39 5.79c0 4.5-3.68 8.17-8.13 8.17Zm4.48-6.11c-.24-.12-1.43-.7-1.66-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1-.37-1.9-1.17-.7-.63-1.17-1.4-1.31-1.64-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.31-.74-1.8-.2-.47-.4-.41-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.61.57.25 1.02.4 1.37.51.58.18 1.11.15 1.53.09.47-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.05-.1-.21-.16-.45-.28Z" />
    </svg>
  );
}
