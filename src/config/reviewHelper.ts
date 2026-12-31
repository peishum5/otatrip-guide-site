/**
 * Settings for the post-tour review page (/guest/review).
 *
 * Shown to guests at the END of a tour. They say where they booked and get a
 * button to that site's review page (plus Google Maps). They write the review
 * there themselves.
 *
 * 運用メモ（日本語）:
 * - このページはレビューの文面を作らない・言葉を選ばせない・先に評価を聞かない。
 *   TripAdvisor は事業者が「言い回しを提案する」「代わりに書く」ことと、良い評価の人
 *   だけを投稿に案内することを禁じている。Google も「特定の内容を入れるよう求める」
 *   ことを禁じている（2026-12-02 に公式ページで確認）。文面づくりの機能は足さないこと。
 * - ツアーが増えたら TOURS に1行足すだけ。専用ページ /review/<slug> が自動でできる。
 * - TripAdvisor・GetYourGuide はツアーごとに別商品なので、投稿リンクも各ツアーに書く。
 *   TripAdvisor が未設定のツアーは会社ページ（TRIPADVISOR_URL）に飛ぶ。
 *   GetYourGuide が未設定のツアーは「アプリから書いてね」という案内文を出す。
 * - 「どこで予約したか」で出るボタンが変わる（BOOKING_SOURCES）。
 *   Viator は配れる投稿リンクがないので TripAdvisor に案内する（同じグループ会社）。
 *   Klook・Airbnb も配れるリンクがないので、アプリでの書き方を案内する。
 * - Google マップのボタンは、どの予約サイトを選んでも下に出る（店舗単位で1つ）。
 * - ?g=Shumpei を付けたリンクを渡すと、記録にガイド名が残る（画面には出ない）。
 * - 予約サイトを選んだ人・押された投稿先・オーナーへの意見は、オーナー専用
 *   スプレッドシート「OTAtrip レビュー回答ログ」に記録する
 *   （送信先は下の REVIEW_LOG_ENDPOINT。GAS は ~/8E6/OTAtripGuide/ReviewLog）。
 *   記録に失敗しても、お客さんの画面（投稿先への移動）は止めない。
 */

import { TRIPADVISOR_URL } from './site';

export type ReviewTour = {
  slug: string;
  /** Full name shown on the page. */
  name: string;
  /** TripAdvisor "write a review" link for this tour product. */
  tripadvisor?: string;
  /**
   * GetYourGuide review link for this activity. From the supplier portal:
   * Performance > Reviews > Collect more reviews.
   */
  getyourguide?: string;
};

export const TOURS: ReviewTour[] = [
  {
    slug: 'gion-sake-walk',
    name: 'Kyoto Gion Night Walk',
    tripadvisor:
      'https://www.tripadvisor.com/UserReviewEdit-g298564-d27759588-Kyoto_Gion_Night_Walk_Sake_Secret_Alleys_Geisha_District-Kyoto_Kyoto_Prefecture_Kinki.html',
    getyourguide:
      'https://www.getyourguide.com/scan-review-qr?activity_id=717960&utm_medium=offline&utm_source=supplier_review_link&utm_campaign=supplier_review_qrcode&utm_content=717960',
  },
  {
    slug: 'izakaya-hopping',
    name: 'Kyoto Izakaya Hopping',
    tripadvisor:
      'https://www.tripadvisor.com/UserReviewEdit-g298564-d27704383-Kyoto_Izakaya_Hopping_Pontocho_Gion_Local_Food_Tour-Kyoto_Kyoto_Prefecture_Kinki.html',
  },
  {
    slug: 'shimogamo-manga-walk',
    name: 'Shimogamo Shrine & Manga Walk',
    tripadvisor:
      'https://www.tripadvisor.com/UserReviewEdit-g298564-d28008480-Kyoto_World_Heritage_Walk_Shimogamo_Shrine_Photos_Custom_Manga-Kyoto_Kyoto_Prefecture_Kinki.html',
    getyourguide:
      'https://www.getyourguide.com/scan-review-qr?activity_id=746885&utm_medium=offline&utm_source=supplier_review_link&utm_campaign=supplier_review_qrcode&utm_content=746885',
  },
  {
    slug: 'coffee-ceremony',
    name: 'Hands-On Coffee Ceremony',
    tripadvisor:
      'https://www.tripadvisor.com/UserReviewEdit-g298564-d34500003-Hands_On_Coffee_Ceremony_with_a_Master_near_Nishiki_Market-Kyoto_Kyoto_Prefecture_Kinki.html',
    getyourguide:
      'https://www.getyourguide.com/scan-review-qr?activity_id=1365458&utm_medium=offline&utm_source=supplier_review_link&utm_campaign=supplier_review_qrcode&utm_content=1365458',
  },
  {
    slug: 'tea-ceremony',
    name: 'Matcha Tea Ceremony',
    tripadvisor:
      'https://www.tripadvisor.com/UserReviewEdit-g298564-d34405946-Kyoto_Matcha_Tasting_and_Making_Class_with_Urasenke_Tea_Master-Kyoto_Kyoto_Prefecture_Kinki.html',
    getyourguide:
      'https://www.getyourguide.com/scan-review-qr?activity_id=1329761&utm_medium=offline&utm_source=supplier_review_link&utm_campaign=supplier_review_qrcode&utm_content=1329761',
  },
  {
    slug: 'shinto-magic-show',
    name: 'Hidden Shinto Night Experience & Close-Up Magic Show',
  },
];

export function findTour(slug: string): ReviewTour | undefined {
  return TOURS.find((tour) => tour.slug === slug);
}

export function tripadvisorUrlFor(tour: ReviewTour): string {
  return tour.tripadvisor || TRIPADVISOR_URL;
}

/**
 * Where the guest booked. Each review counts most on the site they booked
 * through, so the final button follows this answer.
 */
export const BOOKING_SOURCES = [
  { key: 'tripadvisor', label: 'TripAdvisor / Viator', logos: ['tripadvisor.svg', 'viator.png'] },
  { key: 'getyourguide', label: 'GetYourGuide', logos: ['getyourguide.png'] },
  { key: 'klook', label: 'Klook', logos: ['klook.svg'] },
  { key: 'airbnb', label: 'Airbnb', logos: ['airbnb.svg'] },
  { key: 'other', label: 'Somewhere else', logos: [] },
];

/**
 * Logos live in public/review-logos. SVGs are built from Simple Icons (CC0)
 * on each brand's colour; GetYourGuide and Viator are not in Simple Icons,
 * so theirs are the sites' own favicons. Used only to label the platforms.
 */
export const LOGO_DIR = '/review-logos/';

/**
 * Google's own "write a review" link for OTAtrip Guide: it opens the review
 * box (stars + text) directly, instead of the list of reviews where the guest
 * had to find the button. Google reviews belong to the business, not to one
 * tour, so this one link is on every page.
 * The placeid is the place's Google ID (same place as the Maps listing
 * 0xa03cccb43bf8f4b1:0x64235011b996cc1d). Checked 2026-12-31: opens the
 * review box for "OTAtrip Guide". If Google ever changes this, the Maps
 * listing link in GOOGLE_MAPS_LISTING_URL below still works.
 */
export const GOOGLE_REVIEW_URL =
  'https://search.google.com/local/writereview?placeid=ChIJsfT4O7TMPKARHcyWuRFQI2Q';

/** The Maps listing, on its Reviews tab. Fallback for GOOGLE_REVIEW_URL. */
export const GOOGLE_MAPS_LISTING_URL =
  'https://www.google.com/maps/place/OTAtrip+Guide/@35.0977501,135.3892209,10z/data=!4m16!1m9!3m8!1s0xa03cccb43bf8f4b1:0x64235011b996cc1d!2sOTAtrip+Guide!8m2!3d35.0981962!4d135.7188694!9m1!1b1!16s%2Fg%2F11yp1gsncq!3m5!1s0xa03cccb43bf8f4b1:0x64235011b996cc1d!8m2!3d35.0981962!4d135.7188694!16s%2Fg%2F11yp1gsncq';

/** Cap on the guide name read from the ?g= link. */
export const MAX_GUIDE_NAME_LENGTH = 40;

/**
 * Apps Script web app that logs answers to the owner-only spreadsheet.
 * Public by nature (it ships in the page), so it holds no secrets and the
 * script checks every field itself. Empty string turns logging off.
 */
/** Cap on the private message to the owner (mirrored in the Apps Script). */
export const MAX_OWNER_NOTE_LENGTH = 2000;

export const REVIEW_LOG_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbyYqGSOMyNZi50HGnM2uQ-bXOsgPQcLPWoUx6cr8LqtfJeI1LNiOjBrIShKHL8Xn6nFBQ/exec';
