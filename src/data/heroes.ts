// سلسلة «أبطال الجمهورية»: ثلاثون قصة للأطفال
export const series = {
  title: "أبطال الجمهورية",
  total: 30,
  authors: "أحمد عباس الملجمي وإشراق صالح سريح",
  intro: "ثلاثون قصة لأطفال اليمن عن يمنيين عاشوا للجمهورية وحرسوها. لكل قصة لوحاتها، وفي آخرها بطاقة بطل يطبعها الطفل ويلوّنها ويجيب عن أسئلتها.",
};

export type Hero = {
  n: number; slug: string; title: string; hero: string; summary: string;
  facts: [string, string][]; cover: string; pdf: string;
};

export const heroes: Hero[] = [
  {
    n: 1,
    slug: "hares-albawaba",
    title: "حارس البوابة",
    hero: "حميد القشيبي",
    summary: "طفل من جبال خمر صار قائدًا للواء 310 في عمران، ووقف على باب صنعاء الشمالي حتى استشهد دونه.",
    facts: [["الميلاد", "1956، خمر، محافظة عمران"], ["الموقع", "قائد اللواء 310، عمران"], ["الاستشهاد", "8 يوليو 2014"], ["لقبه", "حارس البوابة"]],
    cover: "/heroes/1/cover-2.jpg",
    pdf: "/heroes/1/hares-albawaba.pdf",
  },
  {
    n: 2,
    slug: "almuqatil-alakhir",
    title: "المقاتلُ الأخير",
    hero: "صادق مكرم",
    summary: "ولد من ناعط صار ضابطًا لا يسكت عن الظلم، ووعد ألّا يدخل الحوثيون صنعاء وهو حي، فخرج إليهم في شملان ووفى بوعده.",
    facts: [["الميلاد", "1966، ناعط، محافظة عمران"], ["الموقع", "شملان، المدخل الشمالي لصنعاء"], ["الاستشهاد", "16 سبتمبر 2014"], ["لقبه", "المقاتل الأخير"]],
    cover: "/heroes/2/cover-2.jpg",
    pdf: "/heroes/2/almuqatil-alakhir.pdf",
  },
  {
    n: 3,
    slug: "rajul-alhiwar",
    title: "رجلُ الحوار",
    hero: "محمد قحطان",
    summary: "طفلة تسأل أباها: أين جدي؟ ولماذا لا يعود؟ فيحكي لها سيرته من أولها، يوم كان فتى في الأصروم بين جبال إب الخضراء.",
    facts: [],
    cover: "/heroes/3/cover-3.jpg",
    pdf: "/heroes/3/rajul-alhiwar.pdf",
  },
  {
    n: 4,
    slug: "sadd-marib",
    title: "سدُّ مأرب",
    hero: "عبدالرب الشدادي",
    summary: "أبٌ يجلس مع ابنه مازن على حجارة سد مأرب القديم، ويحكي له كيف صار رجلٌ من قرية الغول سدًّا من الرجال وقف في وجه السيل حتى لا تسقط مأرب.",
    facts: [["الميلاد", "1963، الغول، مديرية العبدية، مأرب"], ["الموقع", "قائد المنطقة العسكرية الثالثة، مأرب"], ["الاستشهاد", "7 أكتوبر 2016، صرواح"], ["لقبه", "سد مأرب"]],
    cover: "/heroes/4/cover-2.jpg",
    pdf: "/heroes/4/sadd-marib.pdf",
  },
];

// قصص جاهزة أُعيدت إلى «قريبًا»: تُنقل إلى heroes حين تُنشر من جديد
export const parked: Hero[] = [];

export const ar = (n: number) => n.toLocaleString("ar-EG");

// قصص أُعلن عنها ولم تصدر بعد: يظهر غلافها في الرف دون رابط
export const upcoming = [
  { n: 5, title: "شهيدُ القرآن", hero: "صالح حنتوس", cover: "/heroes/5/cover.jpg" },
  { n: 6, title: "حارسُ الجبل", hero: "رائد الكحلاني", cover: "/heroes/6/cover.jpg" },
  { n: 7, title: "فارسُ البلق", hero: "عبدالغني شعلان", cover: "/heroes/7/cover.jpg" },
  { n: 8, title: "صوتُ إب", hero: "حمدي «المكحل»", cover: "/heroes/8/cover-2.jpg" },
  { n: 9, title: "شهيدةُ النزاهة", hero: "افتهان المشهري", cover: "/heroes/9/cover.jpg" },
  { n: 10, title: "أسدُ ردفان", hero: "ثابت جواس", cover: "/heroes/10/cover.jpg" },
  { n: 11, title: "العائدُ إلى الميدان", hero: "محمد عبدالسلام الصباحي", cover: "/heroes/11/cover.jpg" },
  { n: 12, title: "عدسةُ تعز", hero: "وائل العبسي", cover: "/heroes/12/cover.jpg" },
  { n: 13, title: "وهجُ الجمهورية", hero: "نايف الجماعي", cover: "/heroes/13/cover.jpg" },
  { n: 14, title: "قائدُ أول لواء", hero: "أحمد يحيى الأبارة", cover: "/heroes/14/cover.jpg" },
  { n: 15, title: "صقرُ يافع", hero: "أحمد سيف اليافعي", cover: "/heroes/15/cover.jpg" },
  { n: 16, title: "نحلةُ تعز", hero: "ريهام البدر", cover: "/heroes/16/cover.jpg" },
  { n: 17, title: "صاحبُ الطلقة الأولى", hero: "عدنان الحمادي", cover: "/heroes/17/cover.jpg" },
  { n: 18, title: "شهيدةُ رمضان", hero: "جهاد الأصبحي", cover: "/heroes/18/cover-2.jpg" },
  { n: 19, title: "معلّمةُ القرآن", hero: "مشيرة الصبري", cover: "/heroes/19/cover.jpg" },
  { n: 20, title: "طفلةُ الماء", hero: "رويدا وأخوها عمري", cover: "/heroes/20/cover.jpg" },
];
