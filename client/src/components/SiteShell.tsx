/* Tactical Broadcast style note: the shell behaves like a persistent broadcast console with a narrow transmission rail and explicit escape routes on every page. */
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { toast } from "sonner";
import { useLanguage, uiCopy } from "@/contexts/LanguageContext";

const logoUrl = "/manus-storage/rg-maestro-mark_6d2d185d.png";
const videoUrl = "/manus-storage/rg-maestro-background_9c14eff7.mp4";

export function SiteShell({ children, showRail = true }: { children: ReactNode; showRail?: boolean }) {
  const { language, isArabic, toggleLanguage } = useLanguage();
  const copy = uiCopy[language];
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const navItems = [
    { href: "/", label: copy.nav[0] },
    { href: "/tournament", label: copy.nav[1] },
    { href: "/teams", label: copy.nav[2] },
    { href: "/matches", label: copy.nav[3] },
    { href: "/live", label: isArabic ? "البث المباشر" : "LIVE" },
    { href: "/application-status", label: isArabic ? "حالة الطلب" : "STATUS" },
    { href: "/standings", label: copy.nav[4] },
  ];

  const openAuth = () => setAuthOpen(true);
  const closeAuth = () => setAuthOpen(false);
  const submitAuth = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    closeAuth();
    toast.success(isArabic ? "تم تأكيد طلب الدخول — سنرسل الإشارة قريبًا." : "Access request confirmed — signal queued.");
  };

  return (
    <div className="app-shell">
      <header className="site-nav">
        <div className="container nav-inner">
          <Link href="/" className="brand-lockup" aria-label="RG MAESTRO home">
            <img className="brand-mark" src={logoUrl} alt="RG MAESTRO emblem" />
            <span className="brand-wordmark">RG <span>MAESTRO</span><small>PUBG MOBILE / WOW</small></span>
          </Link>
          <nav className="nav-links" aria-label={isArabic ? "التنقل الرئيسي" : "Primary navigation"}>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className={`nav-link ${location === item.href ? "active" : ""}`}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <button className="lang-toggle" type="button" onClick={toggleLanguage} aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}>
              {copy.switchTo}
            </button>
            <button className="nav-signin" type="button" onClick={openAuth}>{copy.signIn}</button>
            <button className="mobile-menu-button" type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} onClick={() => setMobileOpen((value) => !value)}>
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        {mobileOpen ? (
          <nav className="mobile-drawer" aria-label={isArabic ? "التنقل للجوال" : "Mobile navigation"}>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className={location === item.href ? "active" : ""}>{item.label}</Link>
            ))}
            <button className="btn btn-primary" type="button" onClick={openAuth}>{copy.signIn} <ArrowUpRight size={14} /></button>
          </nav>
        ) : null}
      </header>

      {showRail ? (
        <div className="transmission-rail">
          <div className="container rail-inner">
            <div className="rail-left">
              <span className="signal-live">{copy.live}</span>
              <span className="rail-divider">//</span>
              <span>{copy.season}</span>
            </div>
            <div className="rail-right">
              <span>LAT 24.7136° N</span>
              <span className="rail-divider">/</span>
              <span>LONG 46.6753° E</span>
              <span className="rail-divider">/</span>
              <span>CHANNEL 04</span>
            </div>
          </div>
        </div>
      ) : null}

      <main className="site-main">{children}</main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-copy">
            <strong>RG / MAESTRO</strong>
            {copy.footer}
          </div>
          <div className="footer-coordinates">
            <div>FIELD NOTE // 04.2026</div>
            <div>SAFE ZONE SIGNAL: <span style={{ color: "var(--safe-blue-bright)" }}>LOCKED</span></div>
            <div>ALL SYSTEMS NOMINAL</div>
          </div>
        </div>
      </footer>

      {authOpen ? (
        <div className="auth-modal" role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) closeAuth(); }}>
          <form className="auth-box" onSubmit={submitAuth}>
            <div className="auth-header">
              <div>
                <span className="section-kicker">RG / AUTH-01</span>
                <h2>{isArabic ? "وصول اللاعب" : "PLAYER ACCESS"}</h2>
              </div>
              <button className="auth-close" type="button" onClick={closeAuth} aria-label={isArabic ? "إغلاق" : "Close"}><X size={18} /></button>
            </div>
            <p>{isArabic ? "أنشئ ملفك التنافسي أو سجّل الدخول إلى مركز القيادة." : "Create your competitive profile or sign in to command center."}</p>
            <label className="form-label">{isArabic ? "البريد الإلكتروني" : "EMAIL"}<input className="form-input" type="email" required placeholder="player@rgmaestro.gg" /></label>
            <label className="form-label">{isArabic ? "كلمة المرور" : "PASSWORD"}<input className="form-input" type="password" required minLength={4} placeholder="••••••••" /></label>
            <button className="btn btn-primary" type="submit">{isArabic ? "تأكيد الدخول" : "CONFIRM ACCESS"} <ArrowUpRight size={15} /></button>
            <span className="form-note">{isArabic ? "تجربة الواجهة جاهزة للربط بنظام مصادقة حقيقي." : "Interface flow ready to connect to production authentication."}</span>
          </form>
        </div>
      ) : null}
    </div>
  );
}

export { logoUrl, videoUrl };
