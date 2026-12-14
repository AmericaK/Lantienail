/**
 * Lantie Nail — Contact: the studio's phone, address, map link and Instagram.
 * Booking links live on the Book page, not here.
 */
import { ArrowUpRight, Instagram, MapPin, Phone } from "lucide-react";
import { ArchiveIndex, Eyebrow } from "@/components/SiteShell";
import { contact, instagramHandle, instagramUrl } from "@/lib/content";
import { useLang } from "@/lib/i18n";

const copy = {
  eyebrow: { en: "Contact", ko: "오시는 길" },
  title: {
    en: <>Let’s make<br />time for <em>you.</em></>,
    ko: <>당신을 위한<br /><em>시간을 비워둘게요.</em></>,
  },
  intro: {
    en: "Call us, drop by the studio, or send a message on Instagram.",
    ko: "전화, 매장 방문, 인스타그램 메시지 어느 쪽이든 편하게 연락 주세요.",
  },
  callEyebrow: { en: "Call the studio", ko: "매장 전화" },
  callText: {
    en: "Questions about services or timing — we’re happy to help.",
    ko: "시술이나 예약 시간 문의는 전화로 편하게 주세요.",
  },
  igEyebrow: { en: "Follow & message", ko: "인스타그램" },
  igTitle: {
    en: <>Instagram<br /><em>{instagramHandle}</em></>,
    ko: <>인스타그램<br /><em>{instagramHandle}</em></>,
  },
  igText: {
    en: "See current work and send a direct message.",
    ko: "최근 작업을 확인하고 DM으로 문의하실 수 있습니다.",
  },
  mapLabel: { en: "Open Lantie Nail in Google Maps", ko: "구글 지도에서 랑띠에네일 보기" },
  mapOpen: { en: "Open in Google Maps", ko: "구글 지도로 열기" },
  mapCity: { en: <>Duluth<br />Georgia</>, ko: <>둘루스<br />조지아</> },
  studioEyebrow: { en: "Our studio", ko: "매장 안내" },
  studioTitle: {
    en: <>In the heart<br />of <em>Duluth, GA.</em></>,
    ko: <>둘루스<br /><em>중심에 있습니다.</em></>,
  },
  mapsLink: { en: "Google Maps", ko: "구글 지도" },
  signoff: {
    en: <>We look forward to<br /><em>seeing what you choose.</em></>,
    ko: <>어떤 선택을 하실지<br /><em>기대하고 있겠습니다.</em></>,
  },
};

export default function Contact() {
  const { t } = useLang();

  return (
    <>
      <section className="page-intro page-intro--contact">
        <div>
          <Eyebrow>{t(copy.eyebrow)}</Eyebrow>
          <h1>{t(copy.title)}</h1>
        </div>
        <p>{t(copy.intro)}</p>
        <ArchiveIndex index="07 / 07" />
      </section>

      <section className="contact-routes">
        <a className="contact-route contact-route--phone" href={contact.phoneHref}>
          <div className="contact-route-icon"><Phone size={24} /></div>
          <div>
            <Eyebrow light>{t(copy.callEyebrow)}</Eyebrow>
            <h2>{contact.phone}</h2>
            <p>{t(copy.callText)}</p>
          </div>
          <ArrowUpRight className="contact-route-arrow" size={25} />
        </a>

        <a className="contact-route contact-route--instagram" href={instagramUrl} target="_blank" rel="noreferrer">
          <div className="contact-route-icon"><Instagram size={24} /></div>
          <div>
            <Eyebrow>{t(copy.igEyebrow)}</Eyebrow>
            <h2>{t(copy.igTitle)}</h2>
            <p>{t(copy.igText)}</p>
          </div>
          <ArrowUpRight className="contact-route-arrow" size={25} />
        </a>
      </section>

      <section className="contact-location">
        <a
          className="contact-location-map"
          href={contact.mapUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={t(copy.mapLabel)}>
          <div className="map-contour map-contour--one" aria-hidden="true" />
          <div className="map-contour map-contour--two" aria-hidden="true" />
          <div className="map-pin" aria-hidden="true"><MapPin size={22} fill="currentColor" /></div>
          <span aria-hidden="true">{t(copy.mapCity)}</span>
          <em className="map-open">{t(copy.mapOpen)} <ArrowUpRight size={14} /></em>
        </a>
        <div className="contact-location-copy">
          <Eyebrow>{t(copy.studioEyebrow)}</Eyebrow>
          <h2>{t(copy.studioTitle)}</h2>
          <address className="studio-address">
            <a href={contact.mapUrl} target="_blank" rel="noreferrer">
              {contact.addressLine1}<br />{contact.addressLine2}
            </a>
          </address>
          <div className="studio-lines">
            <a className="studio-line" href={contact.phoneHref}>
              <Phone size={16} /> {contact.phone}
            </a>
            <a className="studio-line" href={contact.mapUrl} target="_blank" rel="noreferrer">
              <MapPin size={16} /> {t(copy.mapsLink)}
            </a>
            <a className="studio-line" href={instagramUrl} target="_blank" rel="noreferrer">
              <Instagram size={16} /> {instagramHandle}
            </a>
          </div>
        </div>
      </section>

      <section className="contact-signoff">
        <p>{t(copy.signoff)}</p>
        <span aria-hidden="true">LN</span>
      </section>
    </>
  );
}
