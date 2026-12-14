/**
 * Lantie Nail — About: the salon's philosophy, product standards, Korean
 * artistry, and the Duluth studio, told in the brand's own words.
 */
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { ArchiveIndex, Eyebrow } from "@/components/SiteShell";
import { assets, bookingUrl, safetyStandards } from "@/lib/content";
import { useLang } from "@/lib/i18n";

const copy = {
  eyebrow: { en: "About Lantie Nail", ko: "랑띠에네일 소개" },
  title: {
    en: <>A moment<br />to <em>rest.</em></>,
    ko: <>잠시<br /><em>쉬어가는 시간.</em></>,
  },
  intro: {
    en: "A nail appointment should be more than beautiful nails. It should be a moment to slow down, breathe, and take care of yourself.",
    ko: "네일 시술은 예쁜 손톱 그 이상이어야 한다고 생각합니다. 잠시 속도를 늦추고 숨을 고르며, 나를 돌보는 시간이 되기를 바랍니다.",
  },
  storyAlt: {
    en: "Inside the Lantie Nail studio — polish shelves beside a sunlit window",
    ko: "랑띠에네일 매장 내부 — 햇살이 드는 창가의 폴리시 선반",
  },
  storyEyebrow: { en: "A moment to care for yourself", ko: "나를 돌보는 시간" },
  storyTitle: {
    en: <>Comfort, warmth,<br />and <em>relaxation.</em></>,
    ko: <>편안함과 따뜻함,<br />그리고 <em>휴식.</em></>,
  },
  story1: {
    en: "Our goal is simple — to offer every guest who walks through our doors a sense of comfort, warmth, and relaxation, while creating beautiful nails that are designed to stay healthy.",
    ko: "저희의 목표는 단순합니다. 문을 열고 들어오시는 모든 분께 편안함과 따뜻함, 그리고 휴식을 드리는 것. 그리고 건강하게 유지되는 아름다운 손톱을 만들어 드리는 것입니다.",
  },
  story2: {
    en: "At Lantie Nail, the appointment itself is part of the care: a quieter room, an unhurried pace, and attention given to the details that make a set feel like yours.",
    ko: "랑띠에네일에서는 시술 시간 자체가 관리의 일부입니다. 조용한 공간, 서두르지 않는 속도, 그리고 당신만의 손끝을 완성하는 디테일에 대한 집중입니다.",
  },
  plan: { en: "Plan your visit", ko: "방문 예약하기" },
  philosophyEyebrow: { en: "Our philosophy", ko: "저희의 철학" },
  philosophyTitle: {
    en: <>Healthy nails,<br /><em>beautifully designed.</em></>,
    ko: <>건강한 손톱,<br /><em>아름다운 디자인.</em></>,
  },
  philosophy1: {
    en: "Healthy nails are the heart of Lantie Nail. We believe beautiful nails begin with healthy, natural nails.",
    ko: "건강한 손톱은 랑띠에네일의 중심입니다. 아름다운 네일은 건강한 자연 손톱에서 시작한다고 믿습니다.",
  },
  philosophy2: {
    en: "Rather than relying on unnecessary or excessive chemical products, we carefully consider the condition of your natural nails and the surrounding skin, and minimize product use wherever possible to reduce damage and maintain the health of your nails.",
    ko: "불필요하거나 과한 화학 제품에 의존하지 않습니다. 자연 손톱과 주변 피부 상태를 꼼꼼히 살핀 뒤, 가능한 한 제품 사용을 줄여 손상을 낮추고 손톱 건강을 지킵니다.",
  },
  philosophy3: {
    en: "Every service is thoughtfully designed around your individual nail condition, lifestyle, and beauty preferences — from trend-forward Korean nail art to premium personalized care.",
    ko: "모든 시술은 손톱 상태와 생활 방식, 취향에 맞춰 설계합니다. 트렌드를 앞서가는 한국식 네일 아트부터 맞춤형 프리미엄 케어까지입니다.",
  },
  safetyEyebrow: { en: "Products we choose", ko: "저희가 쓰는 제품" },
  safetyNote: {
    en: "We carefully select products with your nail health and overall experience in mind.",
    ko: "손톱 건강과 시술 경험을 함께 고려해 제품을 신중히 선별합니다.",
  },
  koreaEyebrow: { en: "Korean nail artistry", ko: "한국의 네일 아트" },
  koreaTitle: {
    en: <>From Korea<br />to the <em>United States.</em></>,
    ko: <>한국에서<br /><em>미국으로.</em></>,
  },
  korea1: {
    en: "With ten years of experience in Korea, Lantie brings the artistry, precision, and attention to detail of Korean nail culture to the United States.",
    ko: "한국에서 쌓은 10년의 경험을 바탕으로, 랑띠에는 한국 네일 문화의 감각과 정교함, 디테일에 대한 집중을 미국으로 가져왔습니다.",
  },
  korea2: {
    en: "From sophisticated, trend-setting nail art to refined natural nail care, every detail is designed with intention.",
    ko: "세련된 트렌드 네일 아트부터 정제된 자연 손톱 관리까지, 모든 디테일에 의도를 담았습니다.",
  },
  koreaStat: { en: "10 years", ko: "10년" },
  koreaStatNote: {
    en: "in Korea — now together with you in the United States.",
    ko: "한국에서의 시간 — 이제 미국에서 여러분과 함께합니다.",
  },
  koreaAlt: {
    en: "The Lantie reception desk and premium nail salon sign, established 2016",
    ko: "2016년에 문을 연 랑띠에의 리셉션과 프리미엄 네일살롱 사인",
  },
  pullEyebrow: { en: "More than a nail appointment", ko: "단순한 네일 시술 그 이상" },
  pullTitle: {
    en: <>Your time.<br />Your space.<br /><em>Your value.</em></>,
    ko: <>당신의 시간.<br />당신의 공간.<br /><em>당신의 가치.</em></>,
  },
  pullLines: {
    en: ["A little quieter.", "A little slower.", "A little more personal."],
    ko: ["조금 더 조용하게.", "조금 더 천천히.", "조금 더 당신에게 맞춰."],
  },
  pullText: {
    en: "Whether you are here for a signature care service or a trend-forward Korean nail design, our goal is for you to leave feeling refreshed, cared for, and confident.",
    ko: "시그니처 케어든 트렌디한 한국식 네일 디자인이든, 돌아가실 때 개운하고 잘 관리받았다는 느낌과 자신감을 함께 가져가시길 바랍니다.",
  },
  locationTitle: {
    en: <>The first U.S. studio,<br />in <em>Duluth, Georgia.</em></>,
    ko: <>미국 1호점,<br /><em>조지아주 둘루스.</em></>,
  },
  locationNote: {
    en: "Our Duluth location is the first U.S. company-operated Lantie studio, bringing the Lantie experience directly from Korea to the Atlanta area.",
    ko: "둘루스 매장은 랑띠에가 직접 운영하는 미국 1호점으로, 한국의 랑띠에 경험을 애틀랜타 지역에 그대로 옮겨 왔습니다.",
  },
  contactCta: { en: "Contact Lantie Nail", ko: "랑띠에네일 연락처" },
};

export default function About() {
  const { t } = useLang();

  return (
    <>
      <section className="page-intro page-intro--about">
        <div>
          <Eyebrow>{t(copy.eyebrow)}</Eyebrow>
          <h1>{t(copy.title)}</h1>
        </div>
        <p>{t(copy.intro)}</p>
        <ArchiveIndex index="02 / 07" />
      </section>

      <section className="about-story">
        <div className="about-image-frame">
          <img src={assets.aboutNails} alt={t(copy.storyAlt)} />
          <div className="about-image-index">A / 01</div>
        </div>
        <div className="about-story-copy">
          <Eyebrow>{t(copy.storyEyebrow)}</Eyebrow>
          <h2>{t(copy.storyTitle)}</h2>
          <p>{t(copy.story1)}</p>
          <p>{t(copy.story2)}</p>
          <a className="underlined-link" href={bookingUrl} target="_blank" rel="noreferrer">
            {t(copy.plan)} <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <section className="about-philosophy">
        <div className="philosophy-head">
          <Eyebrow>{t(copy.philosophyEyebrow)}</Eyebrow>
          <h2>{t(copy.philosophyTitle)}</h2>
        </div>
        <div className="philosophy-copy">
          <p>{t(copy.philosophy1)}</p>
          <p>{t(copy.philosophy2)}</p>
          <p>{t(copy.philosophy3)}</p>
        </div>
      </section>

      <section className="safety-standards">
        <div className="safety-head">
          <Eyebrow>{t(copy.safetyEyebrow)}</Eyebrow>
          <p>{t(copy.safetyNote)}</p>
        </div>
        <div className="safety-list">
          {safetyStandards.map((standard, index) => (
            <article key={standard.name.en}>
              <span>{`0${index + 1}`}</span>
              <h3>{t(standard.name)}</h3>
              <p>{t(standard.note)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-korea">
        <div className="about-korea-copy">
          <Eyebrow>{t(copy.koreaEyebrow)}</Eyebrow>
          <h2>{t(copy.koreaTitle)}</h2>
          <p>{t(copy.korea1)}</p>
          <p>{t(copy.korea2)}</p>
          <div className="about-korea-stat">
            <strong>{t(copy.koreaStat)}</strong>
            <span>{t(copy.koreaStatNote)}</span>
          </div>
        </div>
        <div className="about-korea-image">
          <img src={assets.koreaNails} alt={t(copy.koreaAlt)} />
          <div className="about-image-index">A / 02</div>
        </div>
      </section>

      <section className="about-pullquote">
        <Eyebrow>{t(copy.pullEyebrow)}</Eyebrow>
        <h2>{t(copy.pullTitle)}</h2>
        <div className="pullquote-lines">
          {t(copy.pullLines).map((line) => <span key={line}>{line}</span>)}
        </div>
        <p>{t(copy.pullText)}</p>
      </section>

      <section className="about-location">
        <div className="location-mark" aria-hidden="true"><Sparkles size={24} /></div>
        <Eyebrow light>Lantie Nail</Eyebrow>
        <h2>{t(copy.locationTitle)}</h2>
        <p className="about-location-note">{t(copy.locationNote)}</p>
        <Link href="/contact" className="button button--outline">
          {t(copy.contactCta)} <ArrowUpRight size={17} />
        </Link>
      </section>
    </>
  );
}
