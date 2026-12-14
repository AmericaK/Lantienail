/**
 * Lantie Nail — Book: a large, unmistakable route into the Square booking
 * flow, with the "Request Joy" note and the founder surcharge.
 */
import { ArrowDown, ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { ArchiveIndex, Eyebrow } from "@/components/SiteShell";
import { assets, bookingUrl, joyNote } from "@/lib/content";
import { useLang, type Bi } from "@/lib/i18n";

const steps: { title: Bi<string>; detail: Bi<string> }[] = [
  {
    title: { en: "Choose a service", ko: "시술 선택" },
    detail: {
      en: "Browse treatments and select the service that fits your day.",
      ko: "시술 목록을 살펴보고 그날 일정에 맞는 메뉴를 고르세요.",
    },
  },
  {
    title: { en: "Select your time", ko: "시간 선택" },
    detail: {
      en: "Use the online calendar to find an available appointment.",
      ko: "온라인 캘린더에서 예약 가능한 시간을 확인하세요.",
    },
  },
  {
    title: { en: "Leave a note, if needed", ko: "필요하면 메모 남기기" },
    detail: {
      en: "To request Joy, please add “Request Joy” to your booking note.",
      ko: "원장 지정을 원하시면 예약 메모란에 “Request Joy”를 적어 주세요.",
    },
  },
];

const copy = {
  eyebrow: { en: "Online booking", ko: "온라인 예약" },
  title: {
    en: <>Your time,<br /><em>beautifully held.</em></>,
    ko: <>당신의 시간을<br /><em>소중히.</em></>,
  },
  intro: {
    en: "Choose your service and appointment time through our secure online booking page.",
    ko: "안전한 온라인 예약 페이지에서 원하시는 시술과 시간을 선택하세요.",
  },
  bookOnlineEyebrow: { en: "Book online", ko: "온라인 예약" },
  bookOnlineTitle: {
    en: <>Book <em>online.</em></>,
    ko: <>온라인으로 <em>예약하기.</em></>,
  },
  book: { en: "Book with Square", ko: "Square로 예약하기" },
  secure: { en: "Secure booking hosted by Square", ko: "Square 보안 예약 시스템" },
  deskLeft: { en: "Appointment desk", ko: "예약 안내" },
  deskRight: { en: "Open online", ko: "온라인 상시 접수" },
  beginEyebrow: { en: "Begin your appointment", ko: "예약 시작하기" },
  beginTitle: {
    en: <>Find a time<br /><em>that feels right.</em></>,
    ko: <>편한 시간을<br /><em>찾아보세요.</em></>,
  },
  beginText: {
    en: "Our appointment calendar, complete service menu, and live availability are hosted securely through Square.",
    ko: "예약 캘린더와 전체 시술 메뉴, 실시간 예약 현황은 모두 Square에서 안전하게 운영됩니다.",
  },
  secureFooter: { en: "Secure online booking", ko: "안전한 온라인 예약" },
  howEyebrow: { en: "How booking works", ko: "예약 방법" },
  joyEyebrow: { en: "Requesting Joy", ko: "원장 지정 안내" },
  joyTitle: {
    en: <>One small<br />booking note.</>,
    ko: <>예약 메모<br />한 줄이면 됩니다.</>,
  },
  bottomText: { en: "Not ready to choose a service?", ko: "아직 시술을 정하지 못하셨나요?" },
  browse: { en: "Browse the full service menu", ko: "전체 시술 메뉴 보기" },
  posterAlt: {
    en: "Nude gel colour palette laid out on a travertine tray",
    ko: "트래버틴 트레이 위에 놓인 누드 톤 젤 컬러 팔레트",
  },
};

export default function Book() {
  const { t } = useLang();

  return (
    <>
      <section className="page-intro page-intro--book">
        <div>
          <Eyebrow>{t(copy.eyebrow)}</Eyebrow>
          <h1>{t(copy.title)}</h1>
        </div>
        <p>{t(copy.intro)}</p>
        <ArchiveIndex index="06 / 07" />
      </section>

      <section className="book-cta">
        <Eyebrow>{t(copy.bookOnlineEyebrow)}</Eyebrow>
        <h2>{t(copy.bookOnlineTitle)}</h2>
        <a className="button-xl" href={bookingUrl} target="_blank" rel="noreferrer">
          {t(copy.book)} <ExternalLink size={26} strokeWidth={1.6} />
        </a>
        <span className="book-cta-note">{t(copy.secure)}</span>
      </section>

      <section className="booking-main">
        <div className="booking-panel">
          <img className="booking-panel-art" src={assets.book} alt={t(copy.posterAlt)} />
          <div className="booking-panel-top">
            <span>{t(copy.deskLeft)}</span><span>{t(copy.deskRight)}</span>
          </div>
          <div className="booking-panel-content">
            <p className="booking-number">01</p>
            <Eyebrow light>{t(copy.beginEyebrow)}</Eyebrow>
            <h2>{t(copy.beginTitle)}</h2>
            <p>{t(copy.beginText)}</p>
            <a className="button-xl button-xl--light" href={bookingUrl} target="_blank" rel="noreferrer">
              {t(copy.book)} <ExternalLink size={24} strokeWidth={1.6} />
            </a>
          </div>
          <div className="booking-panel-footer"><ArrowDown size={17} /> {t(copy.secureFooter)}</div>
        </div>
        <div className="booking-steps">
          <Eyebrow>{t(copy.howEyebrow)}</Eyebrow>
          {steps.map((step, index) => (
            <article key={step.title.en}>
              <span>0{index + 1}</span>
              <div>
                <h3>{t(step.title)}</h3>
                <p>{t(step.detail)}</p>
              </div>
              <Check size={19} />
            </article>
          ))}
        </div>
      </section>

      <section className="joy-note">
        <div className="joy-note-number">Note / 01</div>
        <div>
          <Eyebrow>{t(copy.joyEyebrow)}</Eyebrow>
          <h2>{t(copy.joyTitle)}</h2>
        </div>
        <div className="joy-note-body">
          <p className="joy-note-en">{t(joyNote.request)}</p>
          <div className="joy-surcharge">
            <strong>{t(joyNote.surcharge)}</strong>
          </div>
        </div>
      </section>

      <section className="book-bottom">
        <p>{t(copy.bottomText)}</p>
        <a className="underlined-link" href={bookingUrl} target="_blank" rel="noreferrer">
          {t(copy.browse)} <ArrowUpRight size={16} />
        </a>
      </section>
    </>
  );
}
