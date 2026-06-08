/* ==================================================================== *
 *  ❤  THIS IS THE ONLY FILE YOU NEED TO EDIT  ❤
 *  Change the names, add story moments, add letters.
 *
 *  EVERYTHING IS BILINGUAL: each bit of text has  en  (English) and
 *  mn  (Mongolian / Монгол). The EN/МН toggle in the corner flips it.
 *  Edit both, OR edit one and ask Claude to translate the other.
 * ==================================================================== */

/** A piece of text in both languages. */
export type Loc = { en: string; mn: string };

/* ---- Your names (kept the same in both languages) ------------------ */
export const HER = { name: "Emi" };
export const HIM = { name: "Turuu" };

/* ====================================================================
 *  OUR STORY — the timeline.
 *  Copy a { ... } block to add a moment. Order = top-to-bottom.
 *  photo is OPTIONAL — see public/our/README.txt (use .jpg, NOT .heic).
 * ==================================================================== */
export type StoryEntry = {
  date: Loc;
  title: Loc;
  body: Loc;
  photo?: string;
};

export const TIMELINE: StoryEntry[] = [
  {
    date: { en: "the beginning", mn: "эхлэл" },
    title: { en: "Where it started", mn: "Хаанаас эхэлсэн" },
    body: {
      en: "How we met, the first spark — the very start of us.",
      mn: "Бид хэрхэн уулзаж, анхны оч асч, бидний эхлэл тавигдсан тухай.",
    },
    // photo: "/our/beginning.jpg",
  },
  {
    date: { en: "the two years", mn: "хоёр жил" },
    title: { en: "Us, growing", mn: "Хамтдаа өссөн нь" },
    body: {
      en: "The everyday moments, the trips, the inside jokes — everything that made the two years ours.",
      mn: "Өдөр тутмын мөчүүд, аялал, зөвхөн хоёрын мэдэх онигоонууд — хоёр жилийг бидний болгосон бүхэн.",
    },
    // photo: "/our/two-years.jpg",
  },
  {
    date: { en: "the pause", mn: "завсарлага" },
    title: { en: "When we broke", mn: "Бид салсан үе" },
    body: {
      en: "Say it honestly, in your own words. This is part of the story too, and naming it matters.",
      mn: "Үүнийг өөрийнхөөрөө, чин үнэнээр хэл. Энэ ч бас бидний түүхийн нэг хэсэг бөгөөд нэрлэх нь чухал.",
    },
  },
  {
    date: { en: "finding our way back", mn: "эргэн нэгдсэн нь" },
    title: { en: "A second beginning", mn: "Хоёр дахь эхлэл" },
    body: {
      en: "Coming back together — and choosing the harder, slower work of rebuilding trust.",
      mn: "Дахин нэгдэж, итгэлийг сэргээх илүү хэцүү, удаан замыг сонгосон нь.",
    },
    // photo: "/our/back-together.jpg",
  },
  {
    date: { en: "today", mn: "өнөөдөр" },
    title: { en: "Showing up", mn: "Энд, чиний хажууд" },
    body: {
      en: "Where we are now: steady, honest, and here. One day at a time.",
      mn: "Бид одоо энд: тогтвортой, үнэнч, хажууд чинь. Өдөр өдрөөр.",
    },
  },
];

/* ====================================================================
 *  LETTERS TO HER.
 *  Copy a { ... } block to add a letter. New ones at the TOP show first.
 *  In  body , press Enter for new paragraphs — they're kept.
 * ==================================================================== */
export type Letter = {
  date: Loc;
  title?: Loc;
  body: Loc;
};

export const LETTERS: Letter[] = [
  {
    date: { en: "the first letter", mn: "анхны захидал" },
    body: {
      en: `Dear Emi,

I've rewritten this in my head a hundred times, because honestly, I've never been good with words — and I know that's cost us. When I try to explain myself I get tangled, and you end up hurting over things I never meant. So let me keep it simple and honest here, where I can finally get it right.

We've been through a lot, and you've carried pain that I caused. I won't dress that up or make excuses. All I can tell you is that I'm becoming a different person — not with promises, but with time, slowly, in a way you'll see for yourself. I don't want you to just believe me. I want to show you.

I made this little site for us as a small thank you — for still being here, for still answering, after everything. That means more to me than you know.

More than anything, I want us to be able to really talk, and figure this out together. I'd give up anything to do it all with you.

Always yours,`,
      mn: `Эми минь,

Би энэ захидлыг толгойдоо зуу дахин бичсэн. Учир нь үнэндээ би үгээ олж хэлж чаддаггүй хүн — тэр нь биднийг олон удаа хохироосныг би мэднэ. Тайлбарлая гэхэд үг минь ороолдоод, чамайг огт санаагүй зүйлээрээ гомдоодог. Тиймээс энэ удаад эцэст нь зөв хэлж чадах энэ газартаа, би энгийн бөгөөд үнэнчээр хэлье.

Бид их зүйлийг туулсан, чи миний буруугаас болж их зовлон тээсэн. Үүнийг би чимэглэхгүй, шалтаг ч тоочихгүй. Зөвхөн нэгийг л хэлье: би өөр хүн болж байна — амлалтаар биш, харин цаг хугацаагаар, аажмаар, чамд өөрт чинь харагдахаар. Намайг зүгээр л үгэнд итгэ гэж хүсэхгүй байна. Харин үйлдлээрээ чамд харуулъя.

Энэ багахан вэб хуудсыг би бид хоёрдоо зориулж, өчүүхэн талархлынхаа илэрхийлэл болгон хийлээ — энэ бүхний дараа ч намайг орхилгүй, хариу бичсээр байгаад чинь. Энэ нь миний хувьд чиний төсөөлснөөс хамаагүй их утгатай.

Юунаас ч илүү, би бид хоёр үнэхээр сэтгэлээ нээж ярилцаж, энэ бүхнийг хамтдаа давж гарасай гэж хүсэж байна. Чамтайгаа хамт байж чадвал би юугаа ч золиослоход бэлэн.

Үүрд чинь,`,
    },
  },
];
