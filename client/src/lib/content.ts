/**
 * Gallery Nail Atelier design system: editorial restraint, genuinely verified
 * Square service details, and Lacquer Rouge as the selective brand signal.
 */
export const bookingUrl =
  "https://book.squareup.com/appointments/8qwpo8v0v73ax5/location/LS4B438NDPFE6/services";

export const instagramUrl = "https://www.instagram.com/lantienail_us/";
export const instagramHandle = "@lantienail_us";

/** Studio contact details, taken from the salon's own Square booking page. */
export const contact = {
  phone: "(678) 400-9087",
  phoneHref: "tel:+16784009087",
  addressLine1: "3294 Peachtree Industrial Blvd, Ste 2002",
  addressLine2: "Duluth, GA 30096",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=3294+Peachtree+Industrial+Blvd+Ste+2002+Duluth+GA+30096",
};

/* ─────────────────────────────────────────────────────────────────────────
 * MONTHLY SPECIAL — the only block to edit each month.
 *
 * It drives BOTH the Specials page and the pop-up that greets visitors.
 * Each visitor sees it in whichever language the site is set to.
 *
 *  1. Upload the new poster(s) to  client/public/specials/
 *     (name them like 2027-01-en.jpg and 2027-01-ko.jpg)
 *  2. Change title, period, image and endsAt below
 *  3. Rewrite alt so the offer is readable to search engines and to
 *     visitors using a screen reader
 *
 *  active: false  → the Specials page shows a short "no current offer"
 *                   note and the pop-up stays closed.
 *  popup:  false  → the Specials page still works; only the pop-up is off.
 *  endsAt         → the moment both stop on their own: midnight after the
 *                   last day of the promotion, New York time.
 *  Only one poster? Put the same file path in both en and ko.
 * ──────────────────────────────────────────────────────────────────────── */
export const special = {
  active: true,
  popup: true,
  title: { en: "December Event", ko: "12월 이벤트" },
  period: { en: "December 1 – 31, 2026", ko: "2026년 12월 1일 – 31일" },
  image: { en: "/specials/2026-12-en.jpg", ko: "/specials/2026-12-ko.jpg" },
  endsAt: "2027-01-01T00:00:00-05:00",
  alt: {
    en:
      "Lantie Nail December event: every guest who visits in December can spin the Christmas prize wheel; " +
      "a complimentary tote made in Korea with a nail design service and a checkout total of $100 or more, " +
      "or with a membership sign-up or gift card purchase; 20 to 30% off the December featured nail art; " +
      "a 10% off coupon for new clients, complimentary accent art on two nails at the third visit and a " +
      "complimentary upgrade with a pedicure at the fifth; digital gift cards available.",
    ko:
      "랑띠에네일 12월 이벤트: 12월에 방문하시는 모든 고객께 크리스마스 룰렛 선물 증정, " +
      "디자인 시술 후 100달러 이상 결제 시 또는 멤버십 가입·기프트카드 구매 시 한국에서 제작한 에코백 증정, " +
      "12월 이달의 아트 20~30퍼센트 할인, 신규 고객 10퍼센트 할인 쿠폰, 3번째 방문 시 네일 디자인 2개 서비스, " +
      "5번째 방문 시 페디큐어 업그레이드, e-기프트카드 판매.",
  },
};

/** Requesting Joy — shown on the booking page and the services page. */
export const joyNote = {
  request: {
    en: "Would you like an appointment with Joy? Please leave the note “Request Joy” when booking. Without the request note, your appointment may be assigned to another technician.",
    ko: "원장(Joy) 지정 예약을 원하시면 예약 시 메모란에 “Request Joy”를 남겨 주세요. 메모가 없으면 다른 담당자에게 배정될 수 있습니다.",
  },
  surcharge: {
    en: "Services with Joy are +$10 per service.",
    ko: "원장 지정 시 서비스당 $10이 추가됩니다.",
  },
};

export const assets = {
  hero: "/lantie-hero.jpg",
  mark: "/lantie-mark.png",
  badge: "/lantie-badge.png",
  founder: "/lantie-founder.jpg",
  founderAlt: "/lantie-founder-alt.jpg",
  team: "/lantie-team.jpg",
  aboutNails: "/lantie-about-nails.jpg",
  koreaNails: "/lantie-korea-nails.jpg",
  manicure: "/lantie-manicure.jpg",
  pedicure: "/lantie-pedicure.jpg",
  extension: "/lantie-extension.jpg",
  book: "/lantie-book.jpg",
  contact: "/lantie-contact.jpg",
};

/** Product-safety standards shown on the About page. */
export const safetyStandards = [
  {
    name: { en: "HEMA-Free", ko: "HEMA 무첨가" },
    note: {
      en: "Formulated without HEMA, a common cause of gel sensitivity.",
      ko: "젤 알러지의 흔한 원인인 HEMA를 넣지 않은 제품만 씁니다.",
    },
  },
  {
    name: { en: "TPO-Free", ko: "TPO 무첨가" },
    note: {
      en: "Selected without TPO photoinitiators.",
      ko: "광개시제 TPO가 들어가지 않은 제품으로 선별합니다.",
    },
  },
  {
    name: { en: "Non-Toxic", ko: "무독성 제품" },
    note: {
      en: "Products chosen with your nail health and overall experience in mind.",
      ko: "손톱 건강과 시술 경험을 함께 고려해 제품을 고릅니다.",
    },
  },
];

export const serviceGroups = [
  {
    id: "manicure",
    name: { en: "Manicure", ko: "매니큐어" },
    intro: {
      en: "Careful shaping, color, and finishes for a polished everyday ritual.",
      ko: "결을 다듬고 색을 올려, 매일 보기 좋은 손끝으로 마무리합니다.",
    },
    image: assets.manicure,
    services: [
      { name: { en: "Standard Manicure", ko: "기본 매니큐어" }, price: "$35", time: { en: "30 min", ko: "30분" } },
      { name: { en: "Gel Manicure", ko: "젤 매니큐어" }, price: "$50", time: { en: "1 hr", ko: "1시간" } },
      { name: { en: "Gel French", ko: "젤 프렌치" }, price: "$60", time: { en: "1 hr", ko: "1시간" } },
      { name: { en: "Gel Ombre", ko: "젤 그라데이션" }, price: "$65", time: { en: "1 hr 15 min", ko: "1시간 15분" } },
      { name: { en: "Cateye Gel", ko: "캣아이 젤" }, price: "$80", time: { en: "1 hr 30 min", ko: "1시간 30분" } },
    ],
  },
  {
    id: "pedicure",
    name: { en: "Pedicure", ko: "페디큐어" },
    intro: {
      en: "Unhurried care, balanced with the clean finish you want to keep seeing.",
      ko: "서두르지 않는 관리와, 오래 보아도 좋은 깔끔한 마무리를 함께 담았습니다.",
    },
    image: assets.pedicure,
    services: [
      { name: { en: "Standard Pedicure", ko: "기본 페디큐어" }, price: "$40", time: { en: "35 min", ko: "35분" } },
      { name: { en: "Gel Pedicure", ko: "젤 페디큐어" }, price: "$60", time: { en: "1 hr", ko: "1시간" } },
      { name: { en: "Relaxing Pedicure", ko: "릴랙싱 페디큐어" }, price: "$70", time: { en: "1 hr", ko: "1시간" } },
      { name: { en: "Callus Removal", ko: "각질 제거" }, price: "$10", time: { en: "10 min", ko: "10분" } },
      { name: { en: "Polish Change for Pedicure", ko: "페디큐어 컬러 변경" }, price: "$35", time: { en: "30 min", ko: "30분" } },
    ],
  },
  {
    id: "extensions",
    name: { en: "Extensions", ko: "익스텐션" },
    intro: {
      en: "Length, shape, and a tailored canvas for considered nail design.",
      ko: "길이와 모양을 만들어, 원하는 디자인을 올릴 바탕을 잡아 드립니다.",
    },
    image: assets.extension,
    services: [
      { name: { en: "Gel Tip Extension — Short", ko: "젤 팁 익스텐션 — 숏" }, price: "$70", time: { en: "1 hr 10 min", ko: "1시간 10분" } },
      { name: { en: "Gel Tip Extension — Medium", ko: "젤 팁 익스텐션 — 미디엄" }, price: "$80", time: { en: "1 hr 30 min", ko: "1시간 30분" } },
      { name: { en: "Gel Tip Extension — Long", ko: "젤 팁 익스텐션 — 롱" }, price: "$90", time: { en: "1 hr 30 min", ko: "1시간 30분" } },
      { name: { en: "Gel Form Extension", ko: "젤 폼 익스텐션" }, price: "$100", time: { en: "30 min", ko: "30분" } },
      { name: { en: "Gel Removal — Hand Only", ko: "젤 제거 — 손만" }, price: "$10", time: { en: "15 min", ko: "15분" } },
    ],
  },
];

export const careServices = [
  {
    name: { en: "Men’s & Kids’ Care", ko: "남성·아동 관리" },
    detail: {
      en: "Gentlemen’s manicure and pedicure, plus services for children under 10.",
      ko: "남성 매니큐어와 페디큐어, 10세 이하 아동 시술을 함께 운영합니다.",
    },
    price: { en: "From $20", ko: "$20부터" },
  },
  {
    name: { en: "Removal", ko: "제거 시술" },
    detail: {
      en: "Gel, hard gel, acrylic, and pedicure gel removal options.",
      ko: "젤, 하드젤, 아크릴, 페디큐어 젤 제거를 모두 다룹니다.",
    },
    price: { en: "From $10", ko: "$10부터" },
  },
  {
    name: { en: "Special Care", ko: "스페셜 케어" },
    detail: {
      en: "Ingrown nail care, Lantie special care, gel repair, and other tailored services.",
      ko: "내향성 손발톱 관리, 랑띠에 스페셜 케어, 젤 보수 등 상태에 맞춘 시술입니다.",
    },
    price: { en: "From $20", ko: "$20부터" },
  },
];
