/**
 * "Where to go next" picks shown on the post-tour review page (/guest/review/<tour>).
 *
 * 運用メモ（日本語）:
 * - 狙いは、カードのQRを開く理由を1つ足すこと。ページを開いた人全員に、何も
 *   しなくても見える形で出す。**レビューを書いた人だけに見せる・書いたお礼として
 *   出す形にはしない**（TripAdvisor は「レビューと引き換えに何かを渡す・約束する」
 *   こと、Google は「投稿と引き換えの見返り」を禁じている。2026-12-07 に公式ページで
 *   確認。全員に無条件で見せる情報は、どちらの文言にも当たらない）。
 * - 店はお金や提携の関係がないところだけ載せる（提携候補の店は外す）。
 *   うちのツアーで使っている店も載せない。
 * - 元の一覧は ~/8E6/OTAtripGuide/Kyoto_Eats_List/list.md（2026-11-09 調べ）。
 *   営業時間・値段・定休日は変わるのでここには書かない。お客さんは MAP から
 *   Google マップで今の営業時間を見る。
 * - ツアーを足すときは PICKS に slug をキーにして足すだけ。無いツアーには欄が出ない。
 * - 地図リンクは Google マップの検索URL。q は店が一意に出る検索語にする
 *   （足したら実際に開いて、目当ての店が出るか確かめる）。name は Google マップの
 *   英語表記に合わせる（お客さんが地図と見比べるため）。祇園の6軒は 2026-12-07 に確認。
 */

export type LocalPick = {
  /** Short key for analytics (a-z, 0-9, hyphen). */
  id: string;
  /** Pixel label above the name: what kind of place it is. */
  kind: string;
  /** Name in English letters, as a guest would say it. */
  name: string;
  /** Name as written on the shop sign, to match what they see on the street. */
  nameJa: string;
  /** One or two short sentences: why go. No prices, no opening hours. */
  why: string;
  /** Practical warnings worth knowing before walking over. */
  notes?: string[];
  /** Google Maps search words that bring up this exact shop. */
  mapQuery: string;
};

export type LocalPickList = {
  /** Area name used in the heading and the teaser, e.g. "Gion". */
  area: string;
  picks: LocalPick[];
};

const PICKS: Record<string, LocalPickList> = {
  'gion-sake-walk': {
    area: 'Gion',
    picks: [
      {
        id: 'takeka',
        kind: 'KYOTO-STYLE CHINESE',
        name: 'Takeka',
        nameJa: '竹香',
        why: 'Chinese food made without garlic, so geiko could eat before work. Named after a real Gion geiko.',
        notes: ['Cash only', 'Order all your food at once'],
        mapQuery: '広東御料理 竹香 祇園',
      },
      {
        id: 'ping-ping',
        kind: 'DUMPLINGS',
        name: 'Ping Ping',
        nameJa: '萍萍',
        why: 'A tiny Taiwanese counter run by one woman. Gion locals come here for a second round. Get the boiled dumplings.',
        notes: ['Cash only', 'About 11 seats'],
        mapQuery: '萍萍 祇園 台湾料理',
      },
      {
        id: 'kawamichiya-ginka',
        kind: 'SOBA, OPEN LATE',
        name: 'Kawamichiya Ginka',
        nameJa: '河道屋銀華',
        why: 'An old soba shop across the river. Try nishin soba, the Kyoto classic topped with sweet simmered herring.',
        mapQuery: '河道屋銀華 木屋町',
      },
      {
        id: 'gion-yuki',
        kind: 'SAKE',
        name: 'Gion Yuki',
        nameJa: '遊亀 祇園店',
        why: 'Run by a sake brewery from next-door Shiga. You can taste your way through their whole line-up.',
        mapQuery: '遊亀 祇園店',
      },
      {
        id: 'gion-samboa',
        kind: 'CLASSIC BAR',
        name: 'Gion Samboa',
        nameJa: '祇園サンボア',
        why: 'An old-school bar down a Gion alley. Order the house highball: Japanese whisky and soda, no ice.',
        notes: ['Smoking allowed'],
        mapQuery: '祇園サンボア',
      },
      {
        id: 'kissa-san',
        kind: 'LATE-NIGHT COFFEE SHOP',
        name: 'Kissa San',
        nameJa: '喫茶サン',
        why: "Open only at night. This is the cafe that delivers egg sandwiches to Gion's teahouses and bars.",
        notes: ['Cash only', 'Smoking allowed'],
        mapQuery: '喫茶サン 祇園',
      },
    ],
  },
};

export function localPicksFor(slug: string | undefined): LocalPickList | undefined {
  return slug ? PICKS[slug] : undefined;
}

export function mapUrlFor(pick: LocalPick): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pick.mapQuery)}`;
}
