/**
 * Lantie Nail — services and pricing. Treatment names, durations and prices
 * come from `serviceGroups` and `careServices` in @/lib/content.
 */
import { ExternalLink, Plus } from "lucide-react";
import { ArchiveIndex, Eyebrow } from "@/components/SiteShell";
import { bookingUrl, careServices, joyNote, serviceGroups } from "@/lib/content";
import { useLang } from "@/lib/i18n";

const copy = {
  eyebrow: { en: "Services & pricing", ko: "시술 · 가격" },
  title: {
    en: <>Choose your<br /><em>canvas.</em></>,
    ko: <>당신의 캔버스를<br /><em>고르세요.</em></>,
  },
  intro: {
    en: "A selected view of the Lantie Nail menu. See the booking page for full details, availability, and current pricing.",
    ko: "랑띠에네일 주요 메뉴입니다. 전체 메뉴와 가능 시간, 최신 가격은 예약 페이지에서 확인하실 수 있습니다.",
  },
  moreEyebrow: { en: "More from the menu", ko: "그 밖의 시술" },
  moreTitle: {
    en: <>Care for every<br /><em>kind of detail.</em></>,
    ko: <>모든 디테일을<br /><em>세심하게.</em></>,
  },
  beforeBook: { en: "Before you book", ko: "예약 전 안내" },
  squareTitle: {
    en: <>For the full menu,<br /><em>visit Square.</em></>,
    ko: <>전체 메뉴는<br /><em>Square에서.</em></>,
  },
  squareNote: {
    en: "Prices and treatment times shown here are selected from our current booking menu and may change. Our Square page has the latest details.",
    ko: "위 가격과 소요 시간은 현재 예약 메뉴 기준이며 변동될 수 있습니다. 최신 내용은 Square 예약 페이지에서 확인해 주세요.",
  },
  openMenu: { en: "Open booking menu", ko: "예약 메뉴 열기" },
  aesthetic: { en: "service aesthetic", ko: "시술 이미지" },
};

export default function Services() {
  const { t } = useLang();

  return (
    <>
      <section className="page-intro page-intro--services">
        <div><Eyebrow>{t(copy.eyebrow)}</Eyebrow><h1>{t(copy.title)}</h1></div>
        <p>{t(copy.intro)}</p>
        <ArchiveIndex index="04 / 07" />
      </section>

      <section className="service-feature-list">
        {serviceGroups.map((group, groupIndex) => (
          <article
            className={groupIndex % 2 ? "service-feature service-feature--reversed" : "service-feature"}
            key={group.id}>
            <div className="service-feature-image">
              <img src={group.image} alt={`${t(group.name)} ${t(copy.aesthetic)}`} />
              <span>0{groupIndex + 1}</span>
            </div>
            <div className="service-feature-content">
              <Eyebrow>0{groupIndex + 1}</Eyebrow>
              <h2>{t(group.name)}</h2>
              <p>{t(group.intro)}</p>
              <dl className="service-menu">
                {group.services.map((service) => (
                  <div key={service.name.en}>
                    <dt>{t(service.name)}<small>{t(service.time)}</small></dt>
                    <dd>{service.price}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </section>

      <section className="more-care">
        <div className="more-care-head">
          <Eyebrow>{t(copy.moreEyebrow)}</Eyebrow>
          <h2>{t(copy.moreTitle)}</h2>
        </div>
        <div className="more-care-list">
          {careServices.map((service, index) => (
            <article key={service.name.en}>
              <span>0{index + 4}</span>
              <div><h3>{t(service.name)}</h3><p>{t(service.detail)}</p></div>
              <strong>{t(service.price)}</strong>
              <Plus size={19} />
            </article>
          ))}
        </div>
      </section>

      <section className="services-note">
        <div className="services-note-symbol">LN</div>
        <div>
          <Eyebrow>{t(copy.beforeBook)}</Eyebrow>
          <h2>{t(copy.squareTitle)}</h2>
          <p>{t(copy.squareNote)}</p>
          <div className="joy-surcharge joy-surcharge--inline">
            <strong>{t(joyNote.surcharge)}</strong>
          </div>
        </div>
        <a className="button button--outline" href={bookingUrl} target="_blank" rel="noreferrer">
          {t(copy.openMenu)} <ExternalLink size={16} />
        </a>
      </section>
    </>
  );
}
