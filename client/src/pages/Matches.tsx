/* Tactical Broadcast style note: the match board is the operational heart of the site—filters and live states are explicit, scannable, and never buried. */
import { useMemo, useState } from "react";
import { CalendarDays, ChevronRight, Radio, SlidersHorizontal } from "lucide-react";
import { PageIntro, Reveal } from "@/components/BroadcastPrimitives";
import { useLanguage } from "@/contexts/LanguageContext";
import { matches } from "@/lib/maestro-data";

type MatchFilter = "all" | "live" | "upcoming" | "finished";

export default function Matches() {
  const { isArabic } = useLanguage();
  const [filter, setFilter] = useState<MatchFilter>("all");
  const copy = isArabic ? { all: "الكل", live: "مباشر", upcoming: "قادم", finished: "منتهٍ" } : { all: "ALL", live: "LIVE", upcoming: "UPCOMING", finished: "FINISHED" };
  const visibleMatches = useMemo(() => filter === "all" ? matches : matches.filter((match) => match.status === filter), [filter]);

  return (
    <div className="page-shell">
      <PageIntro eyebrow="BOARD / FIXTURES" title={isArabic ? "جدول" : "MATCH"} accent={isArabic ? "المباريات" : "BOARD"} description={isArabic ? "المواعيد مقفلة على الإشارة. تابع المراحل، الخرائط، وحالة كل مباراة من لوحة واحدة." : "Fixtures locked to the signal. Track stages, maps, and every match state from one board."} metric="M-041" metricLabel={isArabic ? "مباراة مباشرة" : "LIVE MATCH"} />
      <main className="container">
        <section className="section">
          <Reveal>
            <div className="section-grid">
              <div className="section-index"><strong>01</strong><span>{isArabic ? "الإرسال الكامل" : "FULL TRANSMISSION"}</span></div>
              <div>
                <div className="section-heading"><div><div className="section-kicker">FIXTURES / SEASON 04</div><h2>{isArabic ? "المواعيد" : "THE"} <em>{isArabic ? "المقفلة" : "LOCKED"}</em></h2></div><span className="signal-chip"><CalendarDays size={12} /> 28—29 SEP 2026</span></div>
                <div className="filter-bar" role="tablist" aria-label={isArabic ? "فلترة المباريات" : "Filter matches"}>
                  {(Object.keys(copy) as MatchFilter[]).map((item) => <button className={`filter-button ${filter === item ? "active" : ""}`} role="tab" aria-selected={filter === item} type="button" key={item} onClick={() => setFilter(item)}><SlidersHorizontal size={11} /> {copy[item]}</button>)}
                </div>
                <div className="match-board">
                  {visibleMatches.map((match) => <article className="match-row" key={match.id}>
                    <div className="match-time"><strong>{match.time}</strong><span>{isArabic ? match.dateAr : match.dateEn}</span></div>
                    <div><div className="match-versus"><strong>{match.home}</strong><em>VS</em><strong>{match.away}</strong></div><span className="match-stage">{isArabic ? match.stageAr : match.stageEn} // {match.id}</span></div>
                    <span className="match-map">{isArabic ? match.mapAr : match.mapEn}</span>
                    <span className={`match-state ${match.status}`}>{match.status === "live" ? <><Radio size={12} /> {isArabic ? "مباشر الآن" : "LIVE NOW"}</> : match.status === "upcoming" ? (isArabic ? "قادم" : "UPCOMING") : (isArabic ? "مؤرشف" : "ARCHIVED")}<ChevronRight size={13} /></span>
                  </article>)}
                  {!visibleMatches.length ? <div className="empty-state">{isArabic ? "لا توجد مباريات بهذه الحالة بعد." : "No matches in this state yet."}</div> : null}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section section-last">
          <Reveal>
            <div className="brief-grid match-brief-grid">
              <article className="brief-stat"><Radio size={18} color="var(--red)" /><strong>01</strong><span>{isArabic ? "إشارة مباشرة" : "LIVE SIGNAL"}</span><p>{isArabic ? "المباراة الحالية تُحدّث من مركز البث." : "Current match is fed from broadcast control."}</p></article>
              <article className="brief-stat"><CalendarDays size={18} color="var(--safe-blue-bright)" /><strong>04</strong><span>{isArabic ? "خرائط الموسم" : "MAP ROTATIONS"}</span><p>{isArabic ? "إرانغل، ميرامار، فيكندي، سانهوك." : "Erangel, Miramar, Vikendi, Sanhok."}</p></article>
              <article className="brief-stat"><SlidersHorizontal size={18} color="var(--orange)" /><strong>03</strong><span>{isArabic ? "حالات اللوحة" : "BOARD STATES"}</span><p>{isArabic ? "مباشر، قادم، ومؤرشف." : "Live, upcoming, and archived."}</p></article>
            </div>
          </Reveal>
        </section>
      </main>
    </div>
  );
}
