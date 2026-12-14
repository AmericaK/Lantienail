/**
 * Lantie Nail — the shell every page sits in: header, navigation, the
 * English / Korean switch, and the footer.
 */
import { ArrowUpRight, Instagram, Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { assets, bookingUrl, instagramUrl } from "@/lib/content";
import { LanguageSwitch, useLang, type Bi } from "@/lib/i18n";

const navItems: { href: string; label: Bi<string> }[] = [
  { href: "/about", label: { en: "About", ko: "소개" } },
  { href: "/founder", label: { en: "Founder", ko: "원장 소개" } },
  { href: "/services", label: { en: "Services", ko: "시술·가격" } },
  { href: "/specials", label: { en: "Specials", ko: "이벤트" } },
  { href: "/book", label: { en: "Book", ko: "예약" } },
  { href: "/contact", label: { en: "Contact", ko: "오시는 길" } },
];

const copy = {
  bookNow: { en: "Book now", ko: "예약하기" },
  bookAppointment: { en: "Book an appointment", ko: "예약하러 가기" },
  openNav: { en: "Open navigation", ko: "메뉴 열기" },
  closeNav: { en: "Close navigation", ko: "메뉴 닫기" },
  footerEyebrow: { en: "In Duluth, Georgia", ko: "조지아주 둘루스" },
  footerHeading: {
    en: <>Small details,<br /><em>beautifully held.</em></>,
    ko: <>작은 디테일까지,<br /><em>정성껏.</em></>,
  },
  footerBook: { en: "Book your visit", ko: "방문 예약하기" },
  rights: { en: "All care, all detail.", ko: "손끝의 모든 디테일까지." },
  contact: { en: "Contact", ko: "오시는 길" },
};

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`eyebrow ${light ? "eyebrow--light" : ""}`}>
      <span aria-hidden="true" />
      {children}
    </p>
  );
}

export function ArchiveIndex({ index }: { index: string }) {
  return <span className="archive-index" aria-hidden="true">{index}</span>;
}

export default function SiteShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location]);

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link href="/" className="brand" aria-label="Lantie Nail home">
          <img src={assets.mark} alt="Lantie" className="brand-mark" />
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={location === item.href ? "nav-link nav-link--active" : "nav-link"}>
              {t(item.label)}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <LanguageSwitch className="lang-switch--header" />
          <a className="header-book" href={bookingUrl} target="_blank" rel="noreferrer">
            <span>{t(copy.bookNow)}</span><ArrowUpRight size={16} strokeWidth={1.7} />
          </a>
        </div>

        <button
          className="mobile-menu-button"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? t(copy.closeNav) : t(copy.openNav)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <div id="mobile-navigation" className={menuOpen ? "mobile-nav mobile-nav--open" : "mobile-nav"}>
        <nav aria-label="Mobile navigation">
          <LanguageSwitch className="lang-switch--mobile" />
          {navItems.map((item, index) => (
            <Link key={item.href} href={item.href} className="mobile-nav-link">
              <span>0{index + 1}</span>{t(item.label)}
            </Link>
          ))}
          <a className="mobile-nav-book" href={bookingUrl} target="_blank" rel="noreferrer">
            {t(copy.bookAppointment)} <ArrowUpRight size={18} />
          </a>
        </nav>
      </div>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="footer-orbit" aria-hidden="true"><span>LN</span></div>
        <div className="footer-top">
          <div>
            <Eyebrow light>{t(copy.footerEyebrow)}</Eyebrow>
            <h2>{t(copy.footerHeading)}</h2>
          </div>
          <img className="footer-logo-mark" src={assets.mark} alt="" />
          <a className="footer-book" href={bookingUrl} target="_blank" rel="noreferrer">
            {t(copy.footerBook)} <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Lantie Nail. {t(copy.rights)}</p>
          <div className="footer-links">
            <a href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={15} /> Instagram</a>
            <Link href="/contact">{t(copy.contact)}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
