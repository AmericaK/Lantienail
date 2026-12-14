/**
 * Lantie Nail — Meet the Founder: Joy Kang's background, philosophy, and the
 * standard she keeps in the Duluth studio.
 */
import { ArrowUpRight } from "lucide-react";
import { ArchiveIndex, Eyebrow } from "@/components/SiteShell";
import { assets, bookingUrl } from "@/lib/content";
import { useLang } from "@/lib/i18n";

const copy = {
  eyebrow: { en: "Meet the founder", ko: "원장 소개" },
  title: {
    en: <>Joy <em>Kang.</em></>,
    ko: <>원장 <em>Joy Kang.</em></>,
  },
  intro: {
    en: "Founder & Nail Artist — Lantie Nail, Duluth, Georgia.",
    ko: "랑띠에네일 원장 겸 네일 아티스트 — 조지아주 둘루스.",
  },
  portraitAlt: {
    en: "Joy Kang, founder and nail artist at Lantie Nail",
    ko: "랑띠에네일 원장이자 네일 아티스트인 Joy Kang",
  },
  portraitCaption: {
    en: "Joy Kang · Founder & Nail Artist",
    ko: "Joy Kang · 원장 겸 네일 아티스트",
  },
  storyEyebrow: { en: "Her story", ko: "원장 이야기" },
  storyTitle: {
    en: <>A passion for<br /><em>healthy nails.</em></>,
    ko: <>건강한 손톱을<br /><em>향한 마음.</em></>,
  },
  story1: {
    en: "Lantie Nail was created from Joy's passion for beautiful nails — and an even greater passion for healthy nails.",
    ko: "랑띠에네일은 아름다운 손톱에 대한 원장의 애정, 그리고 그보다 더 큰 건강한 손톱에 대한 마음에서 시작됐습니다.",
  },
  story2: {
    en: "With years of experience in the Korean nail industry and a deep understanding of Korean nail artistry, Joy wanted to create a space where clients could experience both beautiful design and thoughtful nail care.",
    ko: "한국 네일 업계에서 쌓은 오랜 경력과 한국식 네일 아트에 대한 깊은 이해를 바탕으로, 아름다운 디자인과 세심한 관리를 함께 경험할 수 있는 공간을 만들고자 했습니다.",
  },
  story3: {
    en: "At Lantie Nail, Joy focuses on personalized care, precise technique, and selecting the right products and services for each client's natural nails. Her goal is not simply to create nails that look beautiful today, but to help clients enjoy beautiful, healthy nails for the long term.",
    ko: "랑띠에네일에서 원장은 맞춤 관리와 정확한 테크닉, 그리고 고객 한 분 한 분의 자연 손톱에 맞는 제품과 시술 선택에 집중합니다. 오늘 하루 예뻐 보이는 손톱이 아니라, 오래도록 아름답고 건강한 손톱을 목표로 합니다.",
  },
  bookTeam: { en: "Book with our team", ko: "예약하러 가기" },
  philosophyEyebrow: { en: "Her philosophy", ko: "원장의 철학" },
  quote: {
    en: <>Beautiful nails should never come at the expense of <em>healthy nails.</em></>,
    ko: <>아름다운 손톱이 <em>건강한 손톱</em>을 해쳐서는 안 됩니다.</>,
  },
  quoteLines: {
    en: ["Korean artistry.", "Thoughtful care.", "A space made for you."],
    ko: ["한국의 감각.", "세심한 관리.", "당신을 위한 공간."],
  },
  studioEyebrow: { en: "In the studio", ko: "매장에서" },
  studioTitle: {
    en: <>Every set, held<br />to one <em>standard.</em></>,
    ko: <>모든 시술을<br />하나의 <em>기준으로.</em></>,
  },
  studioText: {
    en: "Minimal product, precise technique, and a finish designed around your own nails — the standard Joy keeps for every guest who sits down at Lantie Nail.",
    ko: "최소한의 제품, 정확한 테크닉, 그리고 자연 손톱에 맞춘 마무리. 랑띠에네일을 찾는 모든 분께 원장이 지키는 기준입니다.",
  },
  studioAlt: {
    en: "Joy Kang, founder of Lantie Nail, in the Duluth studio",
    ko: "둘루스 매장의 랑띠에네일 원장 Joy Kang",
  },
};

export default function Founder() {
  const { t } = useLang();

  return (
    <>
      <section className="page-intro page-intro--founder">
        <div>
          <Eyebrow>{t(copy.eyebrow)}</Eyebrow>
          <h1>{t(copy.title)}</h1>
        </div>
        <p>{t(copy.intro)}</p>
        <ArchiveIndex index="03 / 07" />
      </section>

      <section className="founder-feature">
        <div className="founder-portrait">
          <img src={assets.founder} alt={t(copy.portraitAlt)} />
          <div className="founder-portrait-caption">{t(copy.portraitCaption)}</div>
        </div>
        <div className="founder-copy">
          <Eyebrow>{t(copy.storyEyebrow)}</Eyebrow>
          <h2>{t(copy.storyTitle)}</h2>
          <p>{t(copy.story1)}</p>
          <p>{t(copy.story2)}</p>
          <p>{t(copy.story3)}</p>
          <a className="underlined-link" href={bookingUrl} target="_blank" rel="noreferrer">
            {t(copy.bookTeam)} <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <section className="founder-quote">
        <Eyebrow>{t(copy.philosophyEyebrow)}</Eyebrow>
        <blockquote>{t(copy.quote)}</blockquote>
        <div className="founder-quote-lines">
          {t(copy.quoteLines).map((line) => <span key={line}>{line}</span>)}
        </div>
      </section>

      <section className="founder-team">
        <div className="founder-team-copy">
          <Eyebrow>{t(copy.studioEyebrow)}</Eyebrow>
          <h2>{t(copy.studioTitle)}</h2>
          <p>{t(copy.studioText)}</p>
        </div>
        <div className="founder-team-image">
          <img src={assets.team} alt={t(copy.studioAlt)} />
          <div className="about-image-index">B / 01</div>
        </div>
      </section>
    </>
  );
}
