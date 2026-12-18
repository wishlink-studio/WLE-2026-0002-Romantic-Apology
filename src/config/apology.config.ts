/**
 * ============================================================================
 * WISHLINK EVENTS — ROMANTIC APOLOGY WEBSITE CONFIG (WLE-2026-0002)
 * Edit this single file to personalize for your girlfriend or a paying client!
 * ============================================================================
 */

export interface PromiseCardItem {
  id: string;
  number: string;
  frontEn: string;
  frontMy: string;
  promiseMy: string;
  promiseEn: string;
}

export interface RomanticMemory {
  id: string;
  titleMy: string;
  titleEn: string;
  captionMy: string;
  imageUrl: string;
  tiltClass: string;
}

export interface DateCoupon {
  id: string;
  emoji: string;
  titleMy: string;
  titleEn: string;
  descMy: string;
  code: string;
}

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const APOLOGY_CONFIG = {
  // Set to `false` when gifting to your real girlfriend / paying client
  isShowcaseDemo: true,
  showcaseNoticeMy: 'WishLink Events — Romantic Apology Concept Showcase',

  // Personalization
  girlfriendNameMy: 'ချစ်လေး',
  girlfriendNameEn: 'My Dearest Love',
  senderNameMy: 'ကိုယ်',
  senderNameEn: 'Always Yours',
  heroImageUrl: `${BASE}/images/hero-roses.jpg`,

  // Sealed Envelope Intro
  intro: {
    eyebrowEn: 'A LETTER FROM MY HEART',
    titleMy: 'ချစ်ရတဲ့သူလေးဆီသို့ တောင်းပန်စာလွှာ',
    subtitleMy:
      'ကိုယ်တကယ်စိတ်ရင်းနဲ့ တောင်းပန်ချင်လို့ ဒီစာအိတ်လေးကို ဖွင့်ဖတ်ပေးပါနော် ♥',
    buttonMy: 'နှလုံးသားစာလွှာ ဖွင့်ဖတ်မည်',
    buttonEn: 'Open My Heart',
  },

  // Hero Section
  hero: {
    eyebrowEn: 'I AM TRULY SORRY',
    headlineMy: 'ကိုယ်တကယ် တောင်းပန်ပါတယ် ချစ်လေး',
    subheadEn: 'You mean the entire world to me.',
    introLineMy:
      'မင်းဝမ်းနည်းသွားအောင် လုပ်မိတဲ့အတွက် ကိုယ်အရမ်းနောင်တရမိပါတယ်။ ဘာဆင်ခြေမှ မပေးဘဲ ရင်ထဲကနေ အနူးအညွတ် တောင်းပန်ပါတယ်နော်။',
    heartBtnMy: 'အချစ်နှလုံးသားလေးတွေ ပို့ပေးမည် ♥',
  },

  // Sincere Apology Letter
  letter: {
    eyebrowEn: 'NO EXCUSES • ONLY HONESTY',
    titleMy: 'ရင်ထဲက စကားလုံးများ',
    salutationMy: 'အချစ်ဆုံးလေး သို့ —',
    paragraphsMy: [
      'ကိုယ့်ရဲ့ မဆင်မခြင်ပြောဆိုမိတာ၊ လျစ်လျူရှုမိသလို ဖြစ်သွားတာကြောင့် မင်းစိတ်မကောင်းဖြစ်သွားရတဲ့အတွက် ကိုယ်တကယ် အများကြီး တောင်းပန်ပါတယ်။ မင်းမျက်နှာလေး ညှိုးငယ်နေတာကို မြင်ရတာ ကိုယ့်အတွက် အခက်ခဲဆုံးပါပဲ။',
      'ဘယ်သူမှားတယ် ဘယ်သူမှန်တယ်ဆိုတာထက် မင်းပျော်ရွှင်နေဖို့နဲ့ မင်းစိတ်လုံခြုံမှုရှိနေဖို့က ကိုယ့်အတွက် အရေးကြီးဆုံးပါ။ ကိုယ်မှားခဲ့တာကို အပြည့်အဝ ဝန်ခံပါတယ်။',
      'နောက်တစ်ခါ ဒီလိုမျိုး မင်းဝမ်းနည်းအောင် ဘယ်တော့မှ ထပ်မလုပ်တော့ဘူးလို့ ကတိပေးပါတယ်။ ကိုယ့်ကို တစ်ခါလောက် ထပ်ပြီး ခွင့်လွှတ်ပေးပါနော်။',
    ],
    closingMy: 'မင်းတစ်ယောက်တည်းကိုပဲ အမြဲချစ်နေမယ့် —',
    signatureEn: 'Forever & Always Yours ♥',
  },

  // 6 Interactive 3D Flip Promise Cards
  promises: [
    {
      id: 'p1',
      number: '01',
      frontEn: 'Patience & Listening',
      frontMy: 'စိတ်ရှည်စွာ နားထောင်ပေးခြင်း',
      promiseMy: 'ဘယ်လိုအခြေအနေပဲဖြစ်ဖြစ် မင်းပြောချင်တာတွေကို စိတ်ရှည်ရှည်နဲ့ အဆုံးထိ နားထောင်ပေးပါ့မယ်။',
      promiseEn: 'I promise to listen with patience and understand your heart first.',
    },
    {
      id: 'p2',
      number: '02',
      frontEn: 'Gentle Words Only',
      frontMy: 'နူးညံ့သော စကားလုံးများ',
      promiseMy: 'စိတ်တိုနေရင်တောင် မင်းနှလုံးသားကို နာကျင်စေမယ့် စကားတစ်ခွန်းမှ မပြောတော့ပါဘူး။',
      promiseEn: 'I promise to protect your feelings with gentle, loving words.',
    },
    {
      id: 'p3',
      number: '03',
      frontEn: 'Always Your Side',
      frontMy: 'အမြဲမင်းဘေးမှာ ရှိနေမယ်',
      promiseMy: 'မင်းပျော်တဲ့အချိန်ရော ဝမ်းနည်းတဲ့အချိန်မှာပါ ဘယ်တော့မှ တစ်ယောက်တည်း မထားခဲ့ပါဘူး။',
      promiseEn: 'I promise to stand beside you on both bright days and rainy nights.',
    },
    {
      id: 'p4',
      number: '04',
      frontEn: 'Little Surprises',
      frontMy: 'အသေးအဖွဲလေးတွေ ဂရုစိုက်မယ်',
      promiseMy: 'မင်းကြိုက်တဲ့ ကော်ဖီ၊ မုန့်နဲ့ ပန်းလေးတွေကို အမှတ်တရနေ့မဟုတ်လည်း အမြဲဂရုစိုက်ပေးပါ့မယ်။',
      promiseEn: 'I promise never to stop dating you and making you smile.',
    },
    {
      id: 'p5',
      number: '05',
      frontEn: 'No Sleeping Angry',
      frontMy: 'စိတ်ဆိုးပြီး အိပ်မသွားကြေး',
      promiseMy: 'ညဘက် အိပ်ရာမဝင်ခင် ပြဿနာတိုင်းကို ချစ်ချစ်ခင်ခင် ပြေလည်အောင် အမြဲချော့ပါ့မယ်။',
      promiseEn: 'I promise we will never go to sleep without hugging it out.',
    },
    {
      id: 'p6',
      number: '06',
      frontEn: 'Choosing You Daily',
      frontMy: 'နေ့တိုင်း မင်းကိုပဲ ရွေးချယ်မယ်',
      promiseMy: 'ဒီနေ့ရော၊ မနက်ဖြန်ရော၊ ဘဝတစ်သက်လုံး မင်းတစ်ယောက်တည်းကိုပဲ တန်ဖိုးထားချစ်သွားပါ့မယ်။',
      promiseEn: 'I promise to choose you, cherish you, and love you every day.',
    },
  ] as PromiseCardItem[],

  // 4 Real Romantic Photography Polaroid Cards
  memories: [
    {
      id: 'rm1',
      titleMy: 'နှင်းဆီပန်းစည်းနဲ့ တောင်းပန်မှု',
      titleEn: 'Roses For My Favorite Person',
      captionMy: 'ပန်းလေးတွေလိုပဲ မင်းအပြုံးလေး ပြန်လည်ပွင့်လန်းလာပါစေ။',
      imageUrl: `${BASE}/images/hero-roses.jpg`,
      tiltClass: '-rotate-2',
    },
    {
      id: 'rm2',
      titleMy: 'မိုးရွာတဲ့ညနေ ကော်ဖီဆိုင်လေး',
      titleEn: 'Our Cozy Cafe Moments',
      captionMy: 'မင်းနဲ့အတူ ကော်ဖီသောက်ရင်း စကားပြောရတဲ့ အချိန်တိုင်းက အပျော်ဆုံးပါပဲ။',
      imageUrl: `${BASE}/images/memory-coffee.jpg`,
      tiltClass: 'rotate-2',
    },
    {
      id: 'rm3',
      titleMy: 'နေဝင်ချိန် လက်တွဲလျှောက်ခဲ့တဲ့လမ်း',
      titleEn: 'Hand in Hand at Sunset',
      captionMy: 'ဘယ်လမ်းပဲလျှောက်လျှောက် မင်းလက်လေးကို ဘယ်တော့မှ မလွှတ်တမ်း တွဲထားချင်တယ်။',
      imageUrl: `${BASE}/images/memory-sunset.jpg`,
      tiltClass: '-rotate-1',
    },
    {
      id: 'rm4',
      titleMy: 'ကြယ်ရောင်အောက်က ညချမ်းလေး',
      titleEn: 'Under The Starlight Together',
      captionMy: 'အေးချမ်းတဲ့ ညချမ်းတိုင်းကို မင်းနဲ့အတူတူ ထာဝရ ဖြတ်သန်းချင်ပါတယ်။',
      imageUrl: `${BASE}/images/memory-starlight.jpg`,
      tiltClass: 'rotate-1',
    },
  ] as RomanticMemory[],

  // Interactive Peace-Offering Make-Up Date Coupons
  coupons: [
    {
      id: 'c1',
      emoji: '☕',
      titleMy: 'ကော်ဖီ & ကိတ်မုန့် ချော့ကျွေးမယ်',
      titleEn: 'Cafe & Dessert Date Treat',
      descMy: 'မင်းအကြိုက်ဆုံး Cafe မှာ ကြိုက်သလောက် မှာစား — ကိုယ်အကုန်ရှင်းမယ်!',
      code: 'SWEET-CAFE-DATE',
    },
    {
      id: 'c2',
      emoji: '🍽️',
      titleMy: 'Candlelight Dinner ညစာစားပွဲ',
      titleEn: 'Romantic Candlelit Dinner',
      descMy: 'မင်းစားချင်တဲ့ ဆိုင်ကောင်းကောင်းမှာ နှစ်ယောက်တည်း အေးအေးဆေးဆေး ညစာစားမယ်။',
      code: 'DINNER-FOR-MY-LOVE',
    },
    {
      id: 'c3',
      emoji: '🌹',
      titleMy: 'နှင်းဆီပန်းစည်း & Surprise လက်ဆောင်',
      titleEn: 'Fresh Roses & Surprise Gift',
      descMy: 'မင်းလိုချင်နေတဲ့ ပစ္စည်းလေးတစ်ခုနဲ့ နှင်းဆီပန်းစည်း လှလှလေး ဝယ်ပေးမယ်။',
      code: 'ROSE-SURPRISE-VIP',
    },
    {
      id: 'c4',
      emoji: '🎬',
      titleMy: 'Movie Night + Unlimited Hugs',
      titleEn: 'Cozy Movie & Cuddle Night',
      descMy: 'မင်းကြိုက်တဲ့ ဇာတ်ကားကြည့်ရင်း မုန့်အပြည့်နဲ့ တစ်ညလုံး ချော့ပေးမယ် ♥',
      code: 'UNLIMITED-HUGS',
    },
  ] as DateCoupon[],

  // Playful "Still Mad" Pleading Prompts for the Viral Forgive-Me Finale
  pleadingLines: [
    'မခွင့်လွှတ်သေးဘူး 🥺',
    'တကယ်စိတ်ဆိုးနေတုန်းလား ချစ်လေး 🥺',
    'မုန့်အများကြီး ဝယ်ကျွေးမယ်လေ 🍰',
    'ပန်းစည်းလေးနဲ့ လာချော့မယ်နော် 🌹',
    'ကိုယ်တကယ် မှားပါတယ် ခွင့်လွှတ်ပေးပါ ♥',
    'Please ချစ်လေး... ဟိုဘက်ခလုတ်လေး နှိပ်ပေးပါ 🥺✨',
  ],
};
