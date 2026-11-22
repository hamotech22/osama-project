import { useEffect, useRef, useState } from "react";
import useLanguage from "../context/useLanguage";

export default function ErrorState({ type, onRetry, retrying = false, spacing = "py-16 sm:py-20" }) {
  const { t } = useLanguage();
  const error = t.errors[type] ?? t.errors.unknown;
  const offline = type === "offline";

  // نخلي حالة "جاري المحاولة" ظاهرة 600ms على الأقل حتى لو الطلب فشل بسرعة
  const [clicked, setClicked] = useState(false);
  const timerRef = useRef(null);
  const busy = retrying || clicked;

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleRetry = () => {
    if (busy) return;
    setClicked(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setClicked(false), 600);
    onRetry?.();
  };

  return (
    <div role="alert" className={`flex flex-col items-center text-center ${spacing}`}>
      <span
        className={`mb-5 grid size-14 place-items-center rounded-full ${
          offline ? "bg-amber-100 text-amber-600" : "bg-red-100 text-red-600"
        }`}
      >
        {offline ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-6">
            <path d="m2 2 20 20M8.5 8.5a5 5 0 0 1 7 7M5 5a12 12 0 0 1 14 14M2 9a16 16 0 0 1 5-5M12 20h.01" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-6">
            <path d="M8 10h.01M16 10h.01M9 16c1.8-1.3 4.2-1.3 6 0M12 2a9 9 0 0 0-9 9v3a3 3 0 0 0 3 3h1v-6H6a6 6 0 1 1 12 0h-1v6h1a3 3 0 0 0 3-3v-3a9 9 0 0 0-9-9Z" />
          </svg>
        )}
      </span>

      <h2 className="text-balance text-h3 font-semibold tracking-tight text-zinc-950">{error.title}</h2>
      <p className="mt-3 max-w-md text-pretty text-body leading-6 text-zinc-600">{error.description}</p>

      {!offline && (
        <button
          type="button"
          onClick={handleRetry}
          disabled={busy}
          aria-busy={busy}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#ff4d00]/40 px-5 py-2.5 text-small font-medium text-[#ff4d00] transition hover:border-[#ff4d00] hover:bg-[#ff4d00] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4d00] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-[#ff4d00]/40 disabled:hover:bg-transparent disabled:hover:text-[#ff4d00]"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`size-4 ${busy ? "animate-spin" : ""}`}>
            <path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" />
          </svg>
          {busy ? (t.errors.retrying ?? t.errors.retry) : t.errors.retry}
        </button>
      )}
    </div>
  );
}