import type { Language } from "@/lib/translations";

const frame = "inline-block shrink-0 overflow-hidden rounded-[2px] shadow-sm ring-1 ring-black/15";

export const LanguageFlag = ({ code }: { code: Language }) => {
  if (code === "de") {
    return (
      <svg viewBox="0 0 32 32" className={`${frame} h-5 w-5`} aria-hidden="true">
        <rect width="32" height="32" fill="#DA291C" />
        <rect x="13" y="6" width="6" height="20" fill="#fff" />
        <rect x="6" y="13" width="20" height="6" fill="#fff" />
      </svg>
    );
  }

  if (code === "fr") {
    return (
      <svg viewBox="0 0 3 2" className={`${frame} h-4 w-6`} aria-hidden="true">
        <rect width="1" height="2" fill="#0055A4" />
        <rect x="1" width="1" height="2" fill="#fff" />
        <rect x="2" width="1" height="2" fill="#EF4135" />
      </svg>
    );
  }

  if (code === "it") {
    return (
      <svg viewBox="0 0 3 2" className={`${frame} h-4 w-6`} aria-hidden="true">
        <rect width="1" height="2" fill="#009246" />
        <rect x="1" width="1" height="2" fill="#fff" />
        <rect x="2" width="1" height="2" fill="#CE2B37" />
      </svg>
    );
  }

  if (code === "en") {
    return (
      <svg viewBox="0 0 60 30" className={`${frame} h-4 w-6`} aria-hidden="true">
        <rect width="60" height="30" fill="#012169" />
        <path d="M0 0 L60 30 M60 0 L0 30" stroke="#fff" strokeWidth="6" />
        <path d="M0 0 L60 30 M60 0 L0 30" stroke="#C8102E" strokeWidth="3" />
        <path d="M30 0 V30 M0 15 H60" stroke="#fff" strokeWidth="10" />
        <path d="M30 0 V30 M0 15 H60" stroke="#C8102E" strokeWidth="6" />
      </svg>
    );
  }

  if (code === "pt") {
    return (
      <svg viewBox="0 0 32 22" className={`${frame} h-4 w-6`} aria-hidden="true">
        <rect width="32" height="22" fill="#009B3A" />
        <polygon points="16,2 28,11 16,20 4,11" fill="#FEDD00" />
        <circle cx="16" cy="11" r="4.2" fill="#002776" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 3 2" className={`${frame} h-4 w-6`} aria-hidden="true">
      <rect width="3" height="0.66" fill="#AA151B" />
      <rect y="0.66" width="3" height="0.68" fill="#F1BF00" />
      <rect y="1.34" width="3" height="0.66" fill="#AA151B" />
    </svg>
  );
};
