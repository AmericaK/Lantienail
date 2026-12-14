/**
 * Lantie Nail — the month's promotion, shown as a pop-up.
 *
 * Opens shortly after the site loads, once per browser session, in the
 * visitor's language where we can tell, with buttons to switch. It closes on
 * a click anywhere (poster or backdrop), the close button, or the Esc key,
 * and stops appearing on its own once the promotion has ended.
 *
 * Everything it shows comes from `special` in @/lib/content, the same block
 * the Specials page reads, so one monthly edit updates both.
 */
import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { preferredPosterLang, special } from "@/lib/content";

const SEEN_KEY = "lantie-promo-seen";

export default function PromoPopup() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<"en" | "ko">("en");
  const closeRef = useRef<HTMLButtonElement>(null);

  const hasKorean = Boolean(special.imageKo);
  const showKorean = lang === "ko" && hasKorean;
  const poster = showKorean ? special.imageKo : special.image;
  const posterAlt = showKorean && special.altKo ? special.altKo : special.alt;

  useEffect(() => {
    if (!special.active || !special.popup) return;
    // Past the promotion window, never show it again.
    if (Date.now() > new Date(special.endsAt).getTime()) return;

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      // Private browsing can block storage; treat it as not yet seen.
    }
    if (seen) return;

    setLang(preferredPosterLang());
    const timer = window.setTimeout(() => setOpen(true), 450);
    return () => window.clearTimeout(timer);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    try {
      window.sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Ignore: the pop-up simply shows again next load.
    }
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      className="promo-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={posterAlt}
      onClick={close}>
      <div className="promo-dialog">
        <button
          ref={closeRef}
          type="button"
          className="promo-close"
          onClick={close}
          aria-label="Close announcement">
          <X size={20} strokeWidth={2} />
        </button>

        {hasKorean ? (
          <div
            className="promo-lang"
            role="group"
            aria-label="Poster language"
            onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className={lang === "en" ? "is-active" : undefined}
              aria-pressed={lang === "en"}
              onClick={() => setLang("en")}>
              English
            </button>
            <button
              type="button"
              className={lang === "ko" ? "is-active" : undefined}
              aria-pressed={lang === "ko"}
              onClick={() => setLang("ko")}
              lang="ko">
              한국어
            </button>
          </div>
        ) : null}

        <img src={poster} alt={posterAlt} />

        <Link
          href="/specials"
          className="promo-more"
          onClick={close}>
          {showKorean ? "이벤트 자세히 보기" : "See the full offer"}
        </Link>
      </div>
    </div>
  );
}
