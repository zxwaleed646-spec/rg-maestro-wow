/* Tactical Broadcast style note: repeated motion is restrained to signal changes in state, never to decorate empty space. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage, uiCopy } from "@/contexts/LanguageContext";

const markUrl = "/manus-storage/rg-maestro-mark_6d2d185d.png";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`reveal ${visible ? "visible" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function Countdown({ compact = false }: { compact?: boolean }) {
  const { isArabic } = useLanguage();
  const [remaining, setRemaining] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date("2026-09-28T21:00:00").getTime();
    const tick = () => {
      const difference = Math.max(target - Date.now(), 0);
      const totalSeconds = Math.floor(difference / 1000);
      setRemaining({
        days: Math.floor(totalSeconds / 86400),
        hours: Math.floor((totalSeconds % 86400) / 3600),
        minutes: Math.floor((totalSeconds % 3600) / 60),
        seconds: totalSeconds % 60,
      });
    };
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const parts = [
    [remaining.days, isArabic ? "يوم" : "D"],
    [remaining.hours, isArabic ? "ساعة" : "H"],
    [remaining.minutes, isArabic ? "دقيقة" : "M"],
    [remaining.seconds, isArabic ? "ثانية" : "S"],
  ];

  return (
    <div className={`countdown ${compact ? "compact" : ""}`} aria-label={isArabic ? "العد التنازلي للمباراة القادمة" : "Countdown to next match"}>
      {parts.map(([value, label], index) => (
        <span className="countdown-unit" key={label}>
          <strong>{String(value).padStart(2, "0")}</strong><small>{label}</small>
          {index < parts.length - 1 ? <i>:</i> : null}
        </span>
      ))}
    </div>
  );
}

export function PageIntro({ eyebrow, title, accent, description, metric, metricLabel }: { eyebrow: string; title: string; accent: string; description: string; metric?: string; metricLabel?: string }) {
  const { isArabic } = useLanguage();
  const copy = uiCopy[isArabic ? "ar" : "en"];
  return (
    <section className="page-intro">
      <div className="container">
        <Link href="/" className="back-link">{isArabic ? <ArrowRight size={13} /> : <ArrowLeft size={13} />} {copy.back}</Link>
        <div className="section-kicker">{eyebrow}</div>
        <h1>{title} <span>{accent}</span></h1>
        <p>{description}</p>
        <div className="intro-ops"><img src={markUrl} alt="" /><div><span className="live-label">{isArabic ? "نقطة التشغيل" : "OPERATING POINT"}</span><strong>{metric ?? "SIGNAL ONLINE"}</strong><small>{metricLabel ?? "CHANNEL / 04"}</small></div></div>
      </div>
    </section>
  );
}

export function SectionIntro({ index, title, accent, description, action }: { index: string; title: string; accent?: string; description: string; action?: ReactNode }) {
  return (
    <div className="section-grid">
      <div className="section-index"><strong>{index}</strong><span>TRANSMISSION</span></div>
      <div>
        <div className="section-heading">
          <div><div className="section-kicker">FIELD CHANNEL / {index}</div><h2>{title} {accent ? <em>{accent}</em> : null}</h2></div>
          <div>{action}</div>
        </div>
        <p className="section-lede">{description}</p>
      </div>
    </div>
  );
}
