/* Tactical Broadcast style note: the home page is an asymmetric command screen; the hero sells the moment, while live data proves the tournament is active. */
import { ArrowUpRight, ChevronRight, Crosshair, Radio, Shield, Timer } from "lucide-react";
import { Link } from "wouter";
import { logoUrl, videoUrl } from "@/components/SiteShell";
import { SafeZoneRing } from "@/components/SafeZoneRing";
import { Countdown, Reveal } from "@/components/BroadcastPrimitives";
import { useLanguage, uiCopy } from "@/contexts/LanguageContext";
import { news, teams, tournament } from "@/lib/maestro-data";

const particles = Array.from({ length: 18 }, (_, index) => ({
  left: `${7 + ((index * 17) % 88)}%`,
  top: `${18 + ((index * 23) % 75)}%`,
  delay: `${(index % 7) * 0.7}s`,
  duration: `${6 + (index % 5)}s`,
}));

export default function Home() {
  const { language, isArabic } = useLanguage();
  const copy = uiCopy[language];
  const title = isArabic ? tournament.titleAr : tournament.titleEn;
  const tourSubtitle = isArabic ? tournament.subtitleAr : tournament.subtitleEn;

  return (
    <>
      <section className="hero">
        <video className="hero-video" autoPlay muted loop playsInline preload="auto" aria-hidden="true">
          <source src={videoUrl} type="video/mp4" />
        </video>
        <div className="video-overlay" />
        <div className="hero-scanlines" />
        <div className="hero-grid" />
        <div className="particle-field" aria-hidden="true">
          {particles.map((particle, index) => <i key={index} className="particle" style={{ left: particle.left, top: particle.top, animationDelay: particle.delay, animationDuration: particle.duration }} />)}
        </div>
        <SafeZoneRing label="SAFE ZONE // 04" />
        <img className="hero-watermark" src={logoUrl} alt="" aria-hidden="true" />
        <span className="hero-coordinates">COORD 24°42'48" N / 46°40'31" E</span>
        <div className="container">
          <div className="hero-content">
            <div className="eyebrow">{copy.season} / {isArabic ? "PUBG MOBILE" : "PUBG MOBILE"}</div>
            <h1 className="hero-title">{isArabic ? "الساحة" : "THE ARENA"}<br /><span className="accent">{isArabic ? "تستيقظ." : "AWAKENS."}</span></h1>
            <p className="hero-copy">{isArabic ? "RG MAESTRO هي غرفة البث التنافسية للفرق التي تدخل كل دائرة بقرار واضح. مواعيد، نتائج، تسجيل، وإشارة المباراة القادمة في مكان واحد." : "RG MAESTRO is the competitive broadcast layer for teams that enter every circle with a clear call. Fixtures, results, registration, and the next match signal — locked in one place."}</p>
            <div className="hero-actions">
              <Link href="/tournament" className="btn btn-primary">{copy.register} <ArrowUpRight size={15} /></Link>
              <Link href="/matches" className="btn btn-ghost">{copy.more} <ChevronRight size={15} /></Link>
            </div>
          </div>
        </div>
      </section>

      <div className="live-dock">
        <div className="container">
          <div className="live-panel">
            <div className="live-status">
              <span className="live-label"><Radio size={12} /> {copy.live}</span>
              <div className="live-value">{isArabic ? "المباراة القادمة" : "NEXT MATCH"} <span>/ M-041</span></div>
            </div>
            <div className="live-match">
              <div className="match-team">WFC</div>
              <div className="match-vs">VS</div>
              <div className="match-team">R7</div>
            </div>
            <div className="live-countdown">
              <span className="live-label">{copy.countdown}</span>
              <Countdown compact />
            </div>
          </div>
        </div>
      </div>

      <main className="container">
        <section className="section">
          <Reveal>
            <div className="section-grid">
              <div className="section-index"><strong>01</strong><span>{isArabic ? "إشارة البطولة" : "TOURNAMENT SIGNAL"}</span></div>
              <div>
                <div className="section-heading">
                  <div><div className="section-kicker">ACTIVE BRIEF / {tournament.code}</div><h2>{isArabic ? "المهمة" : "THE"} <em>{isArabic ? "الحالية" : "CURRENT MISSION"}</em></h2></div>
                  <Link href="/tournament" className="text-link">{copy.viewAll} <ArrowUpRight size={15} /></Link>
                </div>
                <div className="feature-panel">
                  <div className="feature-content">
                    <div>
                      <div className="feature-code">{tournament.code} // {isArabic ? tournament.dateAr : tournament.dateEn}</div>
                      <h3 className="feature-title">{title}</h3>
                      <p className="feature-copy">{tourSubtitle}</p>
                      <div className="feature-meta">
                        <span className="signal-chip red">{copy.open}</span>
                        <span className="signal-chip">{copy.mode}</span>
                        <span className="signal-chip">{copy.prize}</span>
                      </div>
                    </div>
                    <div className="feature-orbit"><i className="orbit-center" /><span className="orbit-label">20 / 25 LOCKED</span></div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section">
          <Reveal>
            <div className="section-grid">
              <div className="section-index"><strong>02</strong><span>{isArabic ? "بيانات البث" : "BROADCAST DATA"}</span></div>
              <div>
                <div className="section-heading">
                  <div><div className="section-kicker">SYSTEM READOUT / 2026</div><h2>{isArabic ? "على" : "IN THE"} <em>{isArabic ? "الميدان" : "FIELD"}</em></h2></div>
                  <span className="signal-chip"><Crosshair size={12} /> {isArabic ? "كل الأنظمة تعمل" : "ALL SYSTEMS NOMINAL"}</span>
                </div>
                <div className="stats-strip">
                  {[
                    ["184+", isArabic ? "لاعبًا على الإشارة" : "PLAYERS ON SIGNAL"],
                    ["12", isArabic ? "بطولة مؤرشفة" : "TOURNAMENTS LOGGED"],
                    ["48", isArabic ? "مباراة مقفلة" : "MATCHES LOCKED"],
                    ["100%", isArabic ? "تركيز تنافسي" : "ESPORTS FOCUS"],
                  ].map(([value, label]) => <div className="stat-block" key={label}><span className="stat-number">{value}</span><span className="stat-label">{label}</span></div>)}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section">
          <Reveal>
            <div className="section-grid">
              <div className="section-index"><strong>03</strong><span>{isArabic ? "آخر الإرسال" : "LATEST TRANSMISSION"}</span></div>
              <div>
                <div className="section-heading">
                  <div><div className="section-kicker">FIELD NOTES / ARCHIVE</div><h2>{isArabic ? "أخبار" : "FIELD"} <em>{isArabic ? "الميدان" : "NOTES"}</em></h2></div>
                  <Link href="/tournament" className="text-link">{copy.viewAll} <ArrowUpRight size={15} /></Link>
                </div>
                <div className="news-grid">
                  {news.map((item, index) => <article className={`news-card ${item.tone}`} key={item.titleEn}>
                    <div className="news-top"><span className="news-tag">{isArabic ? item.tagAr : item.tagEn}</span><span className="news-date">{isArabic ? item.dateAr : item.dateEn}</span></div>
                    <div><h3>{isArabic ? item.titleAr : item.titleEn}</h3><p>{isArabic ? item.copyAr : item.copyEn}</p></div>
                    <div className="news-bottom"><span className="mono" style={{ color: "#65747e", fontSize: 9 }}>0{index + 1} / RG-NEWS</span><span className="news-arrow"><ChevronRight size={15} /></span></div>
                  </article>)}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section">
          <Reveal>
            <div className="section-grid">
              <div className="section-index"><strong>04</strong><span>{isArabic ? "الفرق النشطة" : "ACTIVE TEAMS"}</span></div>
              <div>
                <div className="section-heading">
                  <div><div className="section-kicker">ROSTER / TOP READOUT</div><h2>{isArabic ? "من" : "THE"} <em>{isArabic ? "في المقدمة" : "FRONTLINE"}</em></h2></div>
                  <Link href="/teams" className="text-link">{copy.viewAll} <ArrowUpRight size={15} /></Link>
                </div>
                <div className="team-grid">
                  {teams.slice(0, 3).map((team) => <article className={`team-card ${team.color}`} key={team.id}>
                    <div className="team-top"><span className="team-seed">SEED / {team.seed}</span><span className="team-status">{isArabic ? team.statusAr : team.statusEn}</span></div>
                    <div className="team-mark">{team.short}</div>
                    <h3>{team.name}</h3><p>{isArabic ? team.regionAr : team.regionEn}</p>
                    <div className="team-footer"><span className="team-points">{team.points} <small>PTS</small></span><Shield size={16} color="var(--team-color)" /></div>
                  </article>)}
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
    </>
  );
}
