// The four worlds: the home gate, the world pages (/olam/[slug]), the book doors and the footer read from here.
// Copy marked "draft" in comments is Claude's wording waiting for Mazi's own.

export type Item = {
  title: string;
  line: string;
  href: string;
  img: string;
  kind: string; // label on the card
  type?: "play" | "book"; // read is the default
  minutes?: string;
  fromBook?: boolean;
};

export const ITEMS: Record<string, Item> = {
  bali: { title: "בא לי.", line: "״או שאני אסכים. או שאני ארצה. מה אתה מעדיף?״ על ההבדל בין להסכים לבין לרצות.", href: "/articles/ba-li", img: "/images/blog/ba-li.webp", kind: "לקרוא", minutes: "4 דקות" },
  nech: { title: "פעם הייתי הרבה יותר נחמדה", line: "אם היו מוכרים אותי באיקאה, הייתי מגיעה באריזה שטוחה.", href: "/articles/paam-hayiti-nechmada", img: "/images/blog/nechmada.webp", kind: "לקרוא", minutes: "3 דקות" },
  haz: { title: "חזקה עאלק.", line: "עשיתי כאילו לא מזיז לי. הגוף, מסתבר, לא קנה את הסיפור.", href: "/articles/hamitos-shel-lihyot-normalit", img: "/images/blog/hazaka.webp", kind: "הנשים שהייתי", minutes: "4 דקות" },
  lobali: { title: "אני אוהבת אותו. לא בא לי.", line: "היד שלו חמה, ואצלי בפנים הטמפרטורה צונחת מתחת לאפס.", href: "/articles/ani-ohevet-oto-lo-ba-li", img: "/images/blog/lo-ba-li.webp", kind: "מתוך משוגעת", minutes: "4 דקות", fromBook: true, type: "book" },
  gever: { title: "איך לבחור את הגבר הלא נכון", line: "התגרשת. מזל טוב. עכשיו נשאר רק למצוא גבר שיגרום לך להתגעגע לגרוש.", href: "/articles/eich-livchor-et-hagever-halo-nachon", img: "/images/blog/gever.webp", kind: "סאטירה", minutes: "5 דקות" },
  sind: { title: "גם סינדרלה בטינדר", line: "הילדים אצל הנסיך, הכרכרה בחניה, וסינדרלה כבר מחליקה ימינה.", href: "/articles/gam-sinderela-btinder", img: "/images/blog/sinderela.webp", kind: "סאטירה", minutes: "7 דקות" },
  naim: { title: "את יודעת מה כולם צריכים. אבל מה נעים לך?", line: "יכול להיות שאת יודעת מה כולם צריכים, ורק מול השאלה מה נעים לך נהיה שקט.", href: "/articles/kama-makom-la-naim", img: "/images/blog/naim.webp", kind: "לקרוא", minutes: "6 דקות" },
  ten: { title: "10% יותר עונג", line: "לא חיים חדשים. רק קצת יותר נעים בתוך החיים שכבר יש לך.", href: "/articles/10-achuz-yoter-oneg", img: "/images/velvet-burgundy.webp", kind: "Joyfulness", minutes: "3 דקות" },
  letter: { title: "לגלות מה בא לך באמת", line: "ספרי לי קצת עלייך. אכתוב לך בחזרה.", href: "/#questionnaire", img: "/images/mazi-desert-laugh.webp", kind: "לגלות", minutes: "4 דקות", type: "play" },
  mq: { title: "האם גם את משוגעת?", line: "12 שאלות. שתי דקות. ותעודה רשמית שאף מוסד לא הסכים לאשר.", href: "/mivchan", img: "/images/meshugaat-cover.webp", kind: "לשחק", minutes: "2 דקות", type: "play" },
};

export type World = {
  slug: string;
  title: string;
  quote: string; // draft
  sub: string;
  line: string;
  color: string;
  bg: string; // hero color under the texture (calmer than the accent)
  cta: string; // button on the gate
  heading: string; // replaces "בעולם הזה" — draft for Mazi
  stain: string;
  img: string;
  fx: number;
  fy: number;
  texture: string;
  light?: boolean;
  items: string[];
  shared: string[]; // items that also live in another world
  fairy: string; // a line of הפיה from the book
  chapter: { name: string; quote: string; href: string; online: boolean; pepper?: boolean };
  ask: number; // index into WHY
  soon?: string;
};

export const WORLDS: World[] = [
  {
    slug: "ba-li", bg: "#E76B36", cta: "מה בא לי באמת?", heading: "דברים שמותר לרצות.", title: "בא לי.", quote: "אני אומרת כן ומתכוונת לא.", sub: "רצון, גבולות וחופש",
    line: "ריצוי, הילדה הטובה, הרשות לרצות, והרשות להגיד לא.",
    color: "#E76B36", stain: "#E76B36", img: "/images/worlds/w1.webp", fx: 0.62, fy: 0.4, texture: "/images/worlds/tx1.webp",
    items: ["bali", "nech", "haz", "letter", "lobali"], shared: ["lobali"],
    fairy: "את כבר מי שאת רוצה להיות.\nאין מה לחפש,\nכי כבר מצאת.",
    chapter: { name: "ילדה טובה שותקת", quote: "ארבעים שנה של שיתוק.\nילדה טובה שותקת.\nעכשיו אני לא שותקת יותר,\nאבל אני גם לא יודעת מי אני.", href: "/book", online: false },
    ask: 4,
  },
  {
    slug: "haguf-yodea", bg: "#53151E", cta: "בא לי להרגיש", heading: "דברים שכדאי להרגיש.", title: "הגוף יודע.", quote: "מזמן לא היה לי באמת נעים.", sub: "עונג, גוף וחיות · Joyfulness",
    line: "חושניות, תשוקה, משחק, חמשת החושים, וגישת Joyfulness.",
    color: "#C51E32", stain: "#C51E32", img: "/images/worlds/w2.webp", fx: 0.5, fy: 0.3, texture: "/images/worlds/tx2.webp",
    items: ["ten", "naim", "haz"], shared: ["haz"],
    fairy: "הגוף זוכר.\nתשאלי אותו מה הוא רוצה.\nלכי אחרי הרעב,\nהוא המצפן.",
    chapter: { name: "יום אחד אני אעוף", quote: "אני תכף בת חמישים, ומרגישה כמו בתולה.\nחופשיה להתענג כמה שבא לי.", href: "/book/yom-echad-ani-aof", online: true, pepper: true },
    ask: 2, soon: "מפת העונג",
  },
  {
    slug: "ze-mesubach", bg: "#22393D", cta: "בואי נסתבך", heading: "בואי נדבר על ההוא.", title: "זה מסובך.", quote: "אני רוצה זוגיות. וגם ממש טוב לי שאף אחד לא מסתובב לי בבית.", sub: "אהבה, דייטים ואינטימיות",
    line: "אהבה, דייטים, אינטימיות, מיניות, וכל מה שקורה לי כשמישהו אחר נכנס לתמונה.",
    color: "#22393D", stain: "#22393D", img: "/images/worlds/w3.webp", fx: 0.62, fy: 0.45, texture: "/images/worlds/tx3.webp",
    items: ["lobali", "gever", "sind"], shared: [],
    fairy: "גם כשעוזבים אותי לאט\nזה כואב.",
    chapter: { name: "העץ", quote: "אני אחבק אותך כשאני ארצה,\nלא בגלל שביקשת.", href: "/book/haetz", online: true },
    ask: 1,
  },
  {
    slug: "at-yodaat", bg: "#53151E", cta: "רגע, אני מקשיבה", heading: "מה שידעת מההתחלה.", title: "את יודעת.", quote: "משהו בפנים אמר לי. ולא הקשבתי.", sub: "חיבור לאינטואיציה",
    line: "הקשבה פנימית, אמונות, דפוסים, והיכולת לראות את אותו דבר אחרת.",
    color: "#53151E", stain: "#D5C5B1", img: "/images/worlds/w4.webp", fx: 0.45, fy: 0.45, texture: "/images/worlds/tx4.webp", light: true,
    items: ["mq", "naim"], shared: ["naim"],
    fairy: "הכאב אמיתי.\nהסיפור עליו לא.",
    chapter: { name: "מנגו", quote: "האוטומט שלי מחפש רחוק,\nאבל עץ מנגו עמוס פירות צומח אצלי.\nבגינה שלי.\nאיך לא ראיתי את זה קודם?", href: "/book", online: false },
    ask: 3, soon: "מאמר שלישי לעולם הזה",
  },
];

// "מה הביא אותך?" — the two-beat lines are from the shared draft; the questions that open are drafts for Mazi to rewrite.
export const WHY: { said: string; twist: string; question: string; read: string; readTitle: string }[] = [
  { said: "אני אוהבת אותו. לא בא לי.", twist: "ואני כבר מתחילה לחשוש שמשהו אצלי התקלקל.", question: "ומה אם שום דבר לא התקלקל? אולי הגוף אומר את מה שעוד אין לך מילים להגיד.", read: "/articles/ani-ohevet-oto-lo-ba-li", readTitle: "אני אוהבת אותו. לא בא לי." },
  { said: "הוא עוד לא ענה לי.", twist: "ואני אישה מבוגרת ומצליחה, למען השם.", question: "מה החלטת על עצמך מהרגע שהוא הפסיק לענות?", read: "/articles/eich-livchor-et-hagever-halo-nachon", readTitle: "איך לבחור את הגבר הלא נכון" },
  { said: "אני יודעת בדיוק מה הוא אוהב במיטה.", twist: "לגבי עצמי אני קצת פחות בטוחה.", question: "ואם הערב כולו היה מוקדש לסקרנות שלך?", read: "/articles/kama-makom-la-naim", readTitle: "את יודעת מה כולם צריכים. אבל מה נעים לך?" },
  { said: "עשיתי כבר שנים של טיפול.", twist: "אני מבינה מצוין למה אני עושה את זה. ואני עדיין עושה את זה.", question: "אם מחר בבוקר היית מפסיקה לעבוד על עצמך, מה היית עושה עם כל הזמן שהתפנה?", read: "/articles/hamitos-shel-lihyot-normalit", readTitle: "חזקה עאלק." },
  { said: "יש לי הכול.", twist: "אז למה אני מרגישה שאני מחכה שהחיים שלי יתחילו?", question: "מה את עדיין מתביישת לרצות?", read: "/articles/ba-li", readTitle: "בא לי." },
  { said: "בא לי להתאהב.", twist: "הפעם בלי להיעלם.", question: "על איזה חלק בך את מוכנה לוותר כדי שיאהבו אותך?", read: "/articles/paam-hayiti-nechmada", readTitle: "פעם הייתי הרבה יותר נחמדה" },
];

// Until a Calendly event for the intro call exists, "meet" goes to WhatsApp, as the site does today.
export const MEET_HREF = "https://wa.me/972548197733?text=%D7%94%D7%99%D7%99%20%D7%9E%D7%96%D7%9C%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%93%D7%A8%D7%9A%20%D7%94%D7%90%D7%AA%D7%A8%20%D7%95%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%9B%D7%99%D7%A8";

export const worldHref = (w: World) => `/olam/${w.slug}`;
