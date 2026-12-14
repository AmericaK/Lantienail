/**
 * Lantie Nail — Specials: the current month's promotion poster, shown in the
 * language the site is set to. Everything that changes month to month lives
 * in `special` in @/lib/content, so this page itself needs no edits.
 */
import { ArrowUpRight, CalendarDays, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { ArchiveIndex, Eyebrow } from "@/components/SiteShell";
import { bookingUrl, special } from "@/lib/content";
import { useLang } from "@/lib/i18n";

const copy = {
  eyebrow: { en: "Specials", ko: "이벤트" },
  title: {
    en: <>This month<br />at <em>Lantie.</em></>,
    ko: <>이달의<br /><em>랑띠에.</em></>,
  },
  intro: {
    en: "Seasonal offers, loyalty rewards, and gifts for our guests.",
    ko: "계절별 혜택과 단골 감사 이벤트, 고객님을 위한 선물을 안내해 드립니다.",
  },
  nowOn: { en: "Now on", ko: "진행 중" },
  book: { en: "Book with Square", ko: "Square로 예약하기" },
  fineprint: {
    en: "Offers run while supplies last and may not be combined.",
    ko: "재고 소진 시 종료되며, 다른 할인과 중복 적용되지 않습니다.",
  },
  betweenEyebrow: { en: "Between offers", ko: "이벤트 준비 중" },
  betweenTitle: {
    en: <>No promotion<br />running <em>right now.</em></>,
    ko: <>현재 진행 중인<br /><em>이벤트가 없습니다.</em></>,
  },
  betweenText: {
    en: "Our next seasonal offer will appear here. In the meantime, the full service menu is always open for booking.",
    ko: "다음 이벤트가 준비되면 이곳에 안내해 드리겠습니다. 그동안에도 전체 시술 메뉴는 언제든 예약하실 수 있습니다.",
  },
  seeMenu: { en: "See the service menu", ko: "시술 메뉴 보기" },
};

export default function Specials() {
  const { t } = useLang();

  return (
    <>
      <section className="page-intro page-intro--specials">
        <div>
          <Eyebrow>{t(copy.eyebrow)}</Eyebrow>
          <h1>{t(copy.title)}</h1>
        </div>
        <p>{t(copy.intro)}</p>
        <ArchiveIndex index="05 / 07" />
      </section>

      {special.active ? (
        <section className="special-feature">
          <div className="special-head">
            <Eyebrow>{t(copy.nowOn)}</Eyebrow>
            <h2>{t(special.title)}</h2>
            <p className="special-period"><CalendarDays size={16} /> {t(special.period)}</p>
          </div>

          <figure className="special-poster">
            <img src={t(special.image)} alt={t(special.alt)} />
          </figure>

          <div className="special-actions">
            <a className="button-xl" href={bookingUrl} target="_blank" rel="noreferrer">
              {t(copy.book)} <ExternalLink size={24} strokeWidth={1.6} />
            </a>
            <p className="special-fineprint">{t(copy.fineprint)}</p>
          </div>
        </section>
      ) : (
        <section className="special-empty">
          <Eyebrow>{t(copy.betweenEyebrow)}</Eyebrow>
          <h2>{t(copy.betweenTitle)}</h2>
          <p>{t(copy.betweenText)}</p>
          <Link href="/services" className="button button--outline">
            {t(copy.seeMenu)} <ArrowUpRight size={17} />
          </Link>
        </section>
      )}
    </>
  );
}
