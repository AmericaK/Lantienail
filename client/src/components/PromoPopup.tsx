/**
 * Lantie Nail — the month's promotion, shown as a pop-up.
 *
 * Opens shortly after the site loads, once per browser session, in whichever
 * language the site is set to. It closes on a click anywhere (poster or
 * backdrop), the close button, or the Esc key, and stops appearing on its own
 * once the promotion has ended.
 *
 * Everything it shows comes from `special` in @/lib/content, the same block
 * the Specials page reads, so one monthly edit updates both.
 */
import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { special } from "@/lib/content";
import { useLang } from "@/lib/i18n";

const SEEN_KEY = "lantie-promo-seen";

const copy = {
  close: { en: "Close announcement", ko: "안내 닫기" },
  more: { en: "See the full offer", ko: "이벤트 자세히 보기" },
};

export default function PromoPopup() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { t } = useLang();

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
      aria-label={t(special.alt)}
      onClick={close}>
      <div className="promo-dialog">
        <button
          ref={closeRef}
          type="button"
          className="promo-close"
          onClick={close}
          aria-label={t(copy.close)}>
          <X size={20} strokeWidth={2} />
        </button>

        <img src={t(special.image)} alt={t(special.alt)} />

        <Link href="/specials" className="promo-more" onClick={close}>
          {t(copy.more)}
        </Link>
      </div>
    </div>
  );
}
