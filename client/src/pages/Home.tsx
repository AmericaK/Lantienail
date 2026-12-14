/**
 * Lantie Nail — landing page. Copy for both languages sits in `copy` below,
 * so a wording change is a single edit in one place.
 */
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { ArchiveIndex, Eyebrow } from "@/components/SiteShell";
import { assets, bookingUrl, serviceGroups } from "@/lib/content";
import { useLang } from "@/lib/i18n";

const copy = {
  eyebrow: { en: "Contemporary nail atelier", ko: "컨템포러리 네일 아틀리에" },
  heroTitle: {
    en: <>Beauty in<br /><em>the details.</em></>,
    ko: <>아름다움은<br /><em>디테일에서.</em></>,
  },
  heroText: {
    en: "Considered nail care and artful finishes, made for your everyday.",
    ko: "건강한 손톱을 먼저 생각하는 관리와, 매일을 위한 섬세한 마무리.",
  },
  book: { en: "Book an appointment", ko: "예약하러 가기" },
  explore: { en: "Explore services", ko: "시술 둘러보기" },
  heroAlt: {
    en: "The Lantie Nail studio — a sunlit styling table, polish shelves and the Lantie wall mark",
    ko: "랑띠에네일 매장 내부 — 햇살이 드는 작업 테이블과 폴리시 선반, 벽면 로고",
  },
  heroCaption: { en: "The studio / Duluth, GA", ko: "매장 / 조지아주 둘루스" },
  approach: { en: "Our approach", ko: "저희의 방식" },
  everyday: { en: "A little art for everyday", ko: "일상에 더하는 작은 예술" },
  statement: {
    en: "Nails are the smallest canvas you carry with you. We give every shape, shade, and finish the time it deserves.",
    ko: "손톱은 늘 지니고 다니는 가장 작은 캔버스입니다. 모양 하나, 색 하나, 마무리 하나에 충분한 시간을 들입니다.",
  },
  meet: { en: "Meet Lantie Nail", ko: "랑띠에네일 소개" },
  selected: { en: "Selected treatments", ko: "주요 시술" },
  rhythmTitle: {
    en: <>Made for<br /><em>your rhythm.</em></>,
    ko: <>당신의 속도에<br /><em>맞춰서.</em></>,
  },
  rhythmText: {
    en: "From a clean natural manicure to thoughtful extensions and specialist care, choose a service that fits your day.",
    ko: "깔끔한 내추럴 매니큐어부터 익스텐션, 전문 케어까지 그날 일정에 맞는 시술을 고르실 수 있습니다.",
  },
  yourTime: { en: "Your time, your details", ko: "당신의 시간, 당신의 디테일" },
  readyTitle: {
    en: <>Ready when<br /><em>you are.</em></>,
    ko: <>준비되셨다면<br /><em>언제든.</em></>,
  },
  readyText: {
    en: "View availability and select your service through our online booking page.",
    ko: "온라인 예약 페이지에서 가능한 시간을 확인하고 원하시는 시술을 선택하세요.",
  },
  bookShort: { en: "Book", ko: "예약" },
  duluth: { en: "Duluth, GA", ko: "둘루스, GA" },
};

export default function Home() {
  const { t } = useLang();

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <Eyebrow>{t(copy.eyebrow)}</Eyebrow>
          <h1>{t(copy.heroTitle)}</h1>
          <p>{t(copy.heroText)}</p>
          <div className="hero-actions">
            <a className="button button--primary" href={bookingUrl} target="_blank" rel="noreferrer">
              {t(copy.book)} <ArrowUpRight size={17} />
            </a>
            <Link className="text-link" href="/services">{t(copy.explore)} <ArrowDown size={16} /></Link>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img className="hero-image" src={assets.hero} alt={t(copy.heroAlt)} />
          <div className="hero-image-caption"><span>01</span> {t(copy.heroCaption)}</div>
          <div className="hero-arch" aria-hidden="true" />
        </div>
        <div className="hero-side-note"><Sparkles size={14} /> {t(copy.duluth)}</div>
        <ArchiveIndex index="01 / 07" />
      </section>

      <section className="home-manifesto">
        <div className="manifesto-rail"><span>{t(copy.approach)}</span><span>01</span></div>
        <div className="manifesto-content">
          <Eyebrow>{t(copy.everyday)}</Eyebrow>
          <p className="manifesto-statement">{t(copy.statement)}</p>
          <Link href="/about" className="underlined-link">{t(copy.meet)} <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="home-services">
        <div className="section-heading section-heading--split">
          <div><Eyebrow>{t(copy.selected)}</Eyebrow><h2>{t(copy.rhythmTitle)}</h2></div>
          <p>{t(copy.rhythmText)}</p>
        </div>
        <div className="service-strip">
          {serviceGroups.map((group, index) => (
            <Link href="/services" className="service-strip-item" key={group.id}>
              <span>0{index + 1}</span><h3>{t(group.name)}</h3><ArrowUpRight size={20} />
            </Link>
          ))}
        </div>
      </section>

      <section className="home-booking-callout">
        <div className="callout-copy">
          <Eyebrow light>{t(copy.yourTime)}</Eyebrow>
          <h2>{t(copy.readyTitle)}</h2>
          <p>{t(copy.readyText)}</p>
        </div>
        <a className="round-cta" href={bookingUrl} target="_blank" rel="noreferrer" aria-label={t(copy.book)}>
          <span>{t(copy.bookShort)}</span><ArrowUpRight size={29} />
        </a>
      </section>
    </>
  );
}
