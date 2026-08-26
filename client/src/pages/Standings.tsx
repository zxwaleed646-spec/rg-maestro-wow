/* Tactical Broadcast style note: standings use mono numerals and restrained hierarchy so points, kills, and wins are legible before the decorative safe-zone layer. */
import { ArrowUpRight, BarChart3, ChevronUp, Crosshair, Medal } from "lucide-react";
import { Link } from "wouter";
import { PageIntro, Reveal } from "@/components/BroadcastPrimitives";
import { useLanguage } from "@/contexts/LanguageContext";
import { teams } from "@/lib/maestro-data";

export default function Standings() {
  const { isArabic } = useLanguage();
  return (
    <div className="page-shell">
      <PageIntro eyebrow="BOARD / LIVE STANDINGS" title={isArabic ? "لوحة" : "LIVE"} accent={isArabic ? "الترتيب" : "STANDINGS"} description={isArabic ? "القرار لا يعيش في الذاكرة. النقاط تتحدث الآن، وكل مركز يحمل ضغط المباراة التالية." : "The call does not live in memory. Points speak now, and every position carries pressure into the next match."} metric="03:24" metricLabel={isArabic ? "آخر تحديث" : "LAST UPDATE"} />
      <main className="container">
        <section className="section">
          <Reveal>
            <div className="section-grid">
              <div className="section-index"><strong>01</strong><span>{isArabic ? "الترتيب العام" : "OVERALL BOARD"}</span></div>
              <div>
                <div className="section-heading"><div><div className="section-kicker">POINT LEDGER / 28 SEP</div><h2>{isArabic ? "كل" : "EVERY"} <em>{isArabic ? "نقطة محسوبة" : "POINT COUNTS"}</em></h2></div><span className="signal-chip"><BarChart3 size={12} /> {isArabic ? "محدّث الآن" : "UPDATED LIVE"}</span></div>
                <div className="data-table-wrap">
                  <table className="data-table">
                    <thead><tr><th>#</th><th>{isArabic ? "الفريق" : "TEAM"}</th><th>{isArabic ? "المباريات" : "MATCHES"}</th><th>{isArabic ? "القتلات" : "KILLS"}</th><th>{isArabic ? "الانتصارات" : "WINS"}</th><th>{isArabic ? "النقاط" : "POINTS"}</th></tr></thead>
                    <tbody>{teams.map((team, index) => <tr key={team.id}><td className="table-rank">{String(index + 1).padStart(2, "0")}</td><td><span className="table-team">{team.short}</span><small className="table-sub">{team.name}</small></td><td className="mono">{index + 3}</td><td className="mono">{team.kills}</td><td className="mono">{team.wins}</td><td className="points">{team.points} {index < 2 ? <ChevronUp size={14} color="var(--safe-blue-bright)" /> : null}</td></tr>)}</tbody>
                  </table>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section">
          <Reveal>
            <div className="section-grid">
              <div className="section-index"><strong>02</strong><span>{isArabic ? "قواعد النقاط" : "POINT PROTOCOL"}</span></div>
              <div className="points-layout">
                <div className="points-copy"><div className="section-kicker">SCORING / TRANSPARENT BY DESIGN</div><h2>{isArabic ? "الضغط" : "THE"} <em>{isArabic ? "مرئي" : "PRESSURE IS VISIBLE"}</em></h2><p className="section-lede">{isArabic ? "نقرأ الأداء كما يُلعب: المركز يثبت النتيجة، والقتلات تقيس القرار، والانتصار يغيّر المسار." : "We read performance as it is played: placement anchors the result, kills measure the call, and wins change the route."}</p><Link href="/matches" className="btn btn-ghost">{isArabic ? "تابع المباريات" : "TRACK FIXTURES"} <ArrowUpRight size={15} /></Link></div>
                <div className="points-cards">
                  {[{ icon: Medal, value: "01", title: isArabic ? "نقاط المركز" : "PLACEMENT POINTS", copy: isArabic ? "المركز النهائي يكوّن الأساس." : "Final placement forms the base." }, { icon: Crosshair, value: "+1", title: isArabic ? "نقاط القتل" : "KILL POINTS", copy: isArabic ? "كل قرار هجومي يترك أثرًا." : "Every aggressive call leaves a mark." }, { icon: BarChart3, value: "x2", title: isArabic ? "مضاعف النهائي" : "FINAL MULTIPLIER", copy: isArabic ? "النهائي يرفع المخاطرة." : "The final doubles the pressure." }].map(({ icon: Icon, value, title, copy }) => <article className="point-card" key={title}><Icon size={17} color="var(--safe-blue-bright)" /><strong>{value}</strong><span>{title}</span><p>{copy}</p></article>)}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section section-last">
          <Reveal>
            <div className="signal-cta"><div><div className="section-kicker"><Crosshair size={12} /> BOARD STATUS</div><h2>{isArabic ? "الإشارة" : "THE SIGNAL IS"} <em>{isArabic ? "مفتوحة" : "OPEN"}</em></h2><p>{isArabic ? "شاهد المباراة القادمة لمعرفة من سيغيّر ترتيب الغد." : "Watch the next fixture to see who changes tomorrow's order."}</p></div><Link href="/matches" className="btn btn-primary">{isArabic ? "شاهد الجدول" : "VIEW MATCH BOARD"} <ArrowUpRight size={15} /></Link></div>
          </Reveal>
        </section>
      </main>
    </div>
  );
}
