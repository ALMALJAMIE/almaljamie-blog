// سلسلة «أبطال الجمهورية»: ثلاثون قصة للأطفال
export const series = {
  title: "أبطال الجمهورية",
  total: 30,
  authors: "أحمد عباس الملجمي وإشراق صالح سريح",
  intro: "ثلاثون قصة لأطفال اليمن عن يمنيين عاشوا للجمهورية وحرسوها. لكل قصة لوحاتها، وفي آخرها بطاقة بطل يطبعها الطفل ويلوّنها ويجيب عن أسئلتها.",
};

export type Hero = {
  n: number; slug: string; title: string; hero: string; summary: string;
  facts: [string, string][]; cover: string; pdf: string; cardPdf: string;
};

export const heroes: Hero[] = [
  {
    n: 1,
    slug: "hares-albawaba",
    title: "حارس البوابة",
    hero: "حميد القشيبي",
    summary: "طفل من جبال خمر صار قائدًا للواء 310 في عمران، ووقف على باب صنعاء الشمالي حتى استشهد دونه.",
    facts: [["الميلاد", "1956، خمر، محافظة عمران"], ["الموقع", "قائد اللواء 310، عمران"], ["الاستشهاد", "8 يوليو 2014"], ["لقبه", "حارس البوابة"]],
    cover: "/heroes/1/cover.jpg",
    pdf: "/heroes/1/hares-albawaba.pdf",
    cardPdf: "/heroes/1/batakat-albatal.pdf",
  },
];

export const ar = (n: number) => n.toLocaleString("ar-EG");
