/* Tactical Broadcast style note: teams are treated as active units in the season roster, with seed, form, points, and a visible identity line. */
import { ArrowUpRight, Crosshair, Shield, Target } from "lucide-react";
import { Link } from "wouter";
import { PageIntro, Reveal } from "@/components/BroadcastPrimitives";
import { useLanguage } from "@/contexts/LanguageContext";
import { teams } from "@/lib/maestro-data";

export default function Teams() {
  const { isArabic } = useLanguage();
  return (
    <div className="page-shell">
      <PageIntro eyebrow="ROSTER / ACTIVE UNITS" title={isArabic ? "الفرق" : "THE"} accent={isArabic ? "النشطة" : "ROSTER"} description={isArabic ? "الأسماء التي تقرأ الخريطة أسرع، تثبّت الإشارة، وتحوّل النقاط إلى ضغط مستمر." : "The units reading the map faster, holding the signal, and turning every point into pressure."} metric="06" metricLabel={isArabic ? "وحدات على الإشارة" : "UNITS ON SIGNAL"} />
      <main className="container">
        <section className="section">
          <Reveal>
            <div className="section-grid">
              <div className="section-index"><strong>01</strong><span>{isArabic ? "كشف الوحدات" : "UNIT READOUT"}</span></div>
              <div>
                <div className="section-heading"><div><div className="section-kicker">SEASON 04 / FIELD ROSTER</div><h2>{isArabic ? "الخط" : "THE"} <em>{isArabic ? "الأمامي" : "FRONTLINE"}</em></h2></div><span className="signal-chip"><Crosshair size={12} /> {teams.length} {isArabic ? "فرق على الإشارة" : "UNITS ON SIGNAL"}</span></div>
                <div className="team-grid teams-page-grid">
                  {teams.map((team) => <article className={`team-card ${team.color}`} key={team.id}>
                    <div className="team-top"><span className="team-seed">SEED / {team.seed}</span><span className="team-status">{isArabic ? team.statusAr : team.statusEn}</span></div>
                    <div className="team-mark">{team.short}</div>
                    <h3>{team.name}</h3><p>{isArabic ? team.regionAr : team.regionEn}</p>
                    <div className="team-footer"><span className="team-points">{team.points} <small>PTS</small></span><span className="mono team-kills">{team.kills} K / {team.wins} W</span><Shield size={16} color="var(--team-color)" /></div>
                    <div className="team-motto">“{isArabic ? team.mottoAr : team.mottoEn}”</div>
                  </article>)}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section">
          <Reveal>
            <div className="section-grid">
              <div className="section-index"><strong>02</strong><span>{isArabic ? "مقياس الأداء" : "PERFORMANCE READ"}</span></div>
              <div className="team-performance">
                <div className="performance-copy"><div className="section-kicker">LIVE METRIC / POINT VELOCITY</div><h2>{isArabic ? "كل" : "EVERY"} <em>{isArabic ? "قرار يُحسب" : "CALL COUNTS"}</em></h2><p className="section-lede">{isArabic ? "لا نعرض ترتيبًا مبهمًا. القتلات، الانتصارات، والنقاط تُقرأ جنبًا إلى جنب لتوضح شكل المنافسة." : "No opaque ladder. Kills, wins, and points sit side by side so the shape of competition stays clear."}</p><Link href="/standings" className="btn btn-ghost">{isArabic ? "افتح لوحة الترتيب" : "OPEN STANDINGS"} <ArrowUpRight size={15} /></Link></div>
                <div className="performance-metrics">
                  {teams.slice(0, 4).map((team, index) => <div className="performance-row" key={team.id}><span className="mono performance-rank">0{index + 1}</span><span className="performance-team">{team.short}</span><span className="performance-bar"><i style={{ width: `${Math.max(28, (team.points / 160) * 100)}%`, background: `var(--${team.color === "blue" ? "safe-blue-bright" : team.color === "orange" ? "orange" : team.color === "steel" ? "steel" : "red"})` }} /></span><strong>{team.points}</strong></div>)}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section section-last">
          <Reveal>
            <div className="signal-cta"><div><div className="section-kicker"><Target size={12} /> RECRUITMENT SIGNAL</div><h2>{isArabic ? "مكانك" : "YOUR"} <em>{isArabic ? "في الدائرة" : "PLACE IN THE ZONE"}</em></h2><p>{isArabic ? "الخمسة أماكن المتبقية لا تنتظر اسمًا إضافيًا." : "Five open slots are waiting for a call, not another spectator."}</p></div><Link href="/tournament#register" className="btn btn-primary">{isArabic ? "ابدأ التسجيل" : "START REGISTRATION"} <ArrowUpRight size={15} /></Link></div>
          </Reveal>
        </section>
      </main>
    </div>
  );
}
