/* Tactical Broadcast style note: language is treated as a live broadcast channel; Arabic and English share the same hierarchy, signal colors, and HUD rhythm. */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type Language = "en" | "ar";

type LanguageContextValue = {
  language: Language;
  isArabic: boolean;
  toggleLanguage: () => void;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === "undefined") return "en";
    return window.localStorage.getItem("rg-language") === "ar" ? "ar" : "en";
  });

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem("rg-language", language);
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      isArabic: language === "ar",
      toggleLanguage: () => setLanguage((current) => (current === "en" ? "ar" : "en")),
      setLanguage,
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}

export const uiCopy = {
  en: {
    nav: ["Overview", "Tournament", "Teams", "Matches", "Standings"],
    register: "REGISTER TEAM",
    signIn: "SIGN IN",
    switchTo: "عربي",
    live: "LIVE SIGNAL",
    season: "SEASON 04 / WOW LEAGUE",
    command: "COMMAND CENTER",
    countdown: "NEXT DROP IN",
    more: "VIEW TRANSMISSION",
    back: "BACK TO COMMAND",
    open: "REGISTRATION OPEN",
    teamCount: "25 TEAM SLOTS",
    prize: "$50 PRIZE POOL",
    mode: "WOW MODE",
    viewAll: "VIEW ALL",
    all: "ALL",
    active: "ACTIVE",
    upcoming: "UPCOMING",
    finished: "FINISHED",
    footer: "RG MAESTRO / PUBG MOBILE WOW / SIGNAL EST. 2026",
  },
  ar: {
    nav: ["نظرة عامة", "البطولة", "الفرق", "المباريات", "الترتيب"],
    register: "سجّل فريقك",
    signIn: "دخول",
    switchTo: "EN",
    live: "إشارة مباشرة",
    season: "الموسم 04 / دوري WOW",
    command: "مركز القيادة",
    countdown: "الإنزال القادم خلال",
    more: "شاهد الإرسال",
    back: "العودة لمركز القيادة",
    open: "التسجيل مفتوح",
    teamCount: "25 مكانًا للفرق",
    prize: "جائزة بقيمة 50$",
    mode: "وضع WOW",
    viewAll: "عرض الكل",
    all: "الكل",
    active: "نشط",
    upcoming: "قادم",
    finished: "منتهٍ",
    footer: "RG MAESTRO / PUBG MOBILE WOW / إشارة منذ 2026",
  },
} as const;
