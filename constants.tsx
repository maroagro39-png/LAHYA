
import React from 'react';
import { Truck, ShieldCheck, Zap, Droplets, Leaf, Sparkles } from 'lucide-react';
import { Review, FAQItem, Feature } from './types';

export const FEATURES: Feature[] = [
  {
    title: "مكونات طبيعية 100%",
    description: "مزيج فريد من الزيوت الطبيعية المعصورة على البارد لضمان أقصى استفادة.",
    icon: "Leaf"
  },
  {
    title: "تحفيز نمو البصيلات",
    description: "يعمل على تنشيط الدورة الدموية في منطقة اللحية لملء الفراغات.",
    icon: "Zap"
  },
  {
    title: "ترطيب عميق",
    description: "يمنع الحكة والقشرة ويرطب البشرة تحت اللحية.",
    icon: "Droplets"
  },
  {
    title: "رائحة زكية",
    description: "عطر رجولي فاخر يدوم طويلاً يمنحك الثقة طوال اليوم.",
    icon: "Sparkles"
  }
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "ياسين العطاري",
    rating: 5,
    comment: "أفضل زيت جربته حتى الآن. الفراغات بدأت تختفي بعد 3 أسابيع فقط من الاستخدام المنتظم.",
    date: "منذ أسبوعين"
  },
  {
    id: 2,
    name: "عمر بناني",
    rating: 5,
    comment: "الرائحة رائعة جداً والترطيب ممتاز. لم أعد أعاني من حكة اللحية المزعجة.",
    date: "منذ شهر"
  },
  {
    id: 3,
    name: "سفيان محمود",
    rating: 4,
    comment: "منتج رائع وتغليف محترم. التوصيل كان سريعاً جداً.",
    date: "منذ 5 أيام"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "متى تظهر النتائج الأولى؟",
    answer: "تختلف النتائج من شخص لآخر، لكن معظم مستخدمينا يلاحظون فرقاً في كثافة ونعومة اللحية خلال 3 إلى 6 أسابيع من الاستخدام اليومي."
  },
  {
    question: "هل يناسب جميع أنواع البشرة؟",
    answer: "نعم، المنتج مكون من زيوت طبيعية 100% وخالٍ من المواد الكيميائية الضارة، مما يجعله آمناً للبشرة الحساسة."
  },
  {
    question: "كيف يتم استخدام الزيت؟",
    answer: "ضع بضع قطرات على راحة يدك، ثم دلك بها لحيتك وجلدك تحتها بلطف لمدة دقيقتين. يفضل استخدامه بعد الاستحمام."
  }
];

export const PRODUCT_PRICE = "199";
export const CURRENCY = "درهم";
