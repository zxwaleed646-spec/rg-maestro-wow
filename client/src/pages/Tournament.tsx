/* Tactical Broadcast style note: the tournament page reads like an official mission brief, separating stakes, rules, and entry action into ranked channels. */
import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, Check, ClipboardList, Flag, ImagePlus, LoaderCircle, LockKeyhole, Trophy } from "lucide-react";
import { toast } from "sonner";
import { PageIntro, Reveal, Countdown } from "@/components/BroadcastPrimitives";
import { OrbitMark } from "@/components/SafeZoneRing";
import { useLanguage } from "@/contexts/LanguageContext";
import { tournament } from "@/lib/maestro-data";
import { trpc } from "@/lib/trpc";

export default function Tournament() {
  const { isArabic } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState("");
  const [applicationRef, setApplicationRef] = useState("");
  const uploadLogo = trpc.tournaments.uploadLogo.useMutation();
  const submitApplication = trpc.tournaments.submit.useMutation();
  const openTournaments = trpc.tournaments.open.useQuery();
  const activeTournament = openTournaments.data?.[0];
  const activeTournamentId = activeTournament?.id ?? 1;

  const submitRegistration = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const team = String(form.get("team") ?? "").trim();
    const captain = String(form.get("captain") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const nextErrors: Record<string, string> = {};
    if (team.length < 3) nextErrors.team = isArabic ? "اكتب اسم فريق من 3 أحرف على الأقل." : "Enter a team name with at least 3 characters.";
    if (captain.length < 2) nextErrors.captain = isArabic ? "أدخل اسم القائد بشكل صحيح." : "Enter a valid captain name.";
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) nextErrors.email = isArabic ? "أدخل بريدًا إلكترونيًا صالحًا." : "Enter a valid contact email.";
    if (!logoFile) nextErrors.logo = isArabic ? "لوقو الفريق مطلوب لإكمال الطلب." : "A team logo is required to submit.";
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length) {
      toast.error(isArabic ? "راجع الحقول المحددة قبل إرسال الإشارة." : "Review the highlighted fields before sending the signal.");
      return;
    }
    try {
      let logoKey: string | undefined;
      let logoUrl: string | undefined;
      if (logoFile) {
        const dataUrl = await new Promise<string>((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = reject; reader.readAsDataURL(logoFile); });
        const uploaded = await uploadLogo.mutateAsync({ fileName: logoFile.name, contentType: logoFile.type as "image/png" | "image/jpeg" | "image/webp", dataBase64: dataUrl });
        logoKey = uploaded.key;
        logoUrl = uploaded.url;
      }
      const result = await submitApplication.mutateAsync({ tournamentId: activeTournamentId, teamName: team, captainName: captain, captainEmail: email, logoKey, logoUrl });
      setApplicationRef(result.application.referenceCode);
      setSubmitted(true);
      toast.success(isArabic ? "تم إرسال الطلب إلى غرفة القيادة." : "Application sent to command control.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Registration failed";
      setFormError(message.includes("already") ? (isArabic ? "هذا الفريق لديه طلب مسجل لهذه البطولة." : "This team already has an application for this tournament.") : (isArabic ? "تعذر إرسال الطلب. حاول مرة أخرى." : "Could not submit the application. Try again."));
      toast.error(isArabic ? "فشل إرسال الإشارة." : "Signal submission failed.");
    }
  };

  const handleLogoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) { setErrors((current) => ({ ...current, logo: isArabic ? "الصيغ المسموحة PNG أو JPG أو WEBP." : "Use PNG, JPG, or WEBP." })); return; }
    if (file.size > 2_000_000) { setErrors((current) => ({ ...current, logo: isArabic ? "حجم اللوقو يجب أن يكون أقل من 2MB." : "Logo must be smaller than 2MB." })); return; }
    setLogoFile(file);
    setErrors((current) => ({ ...current, logo: "" }));
    const reader = new FileReader();
    reader.onload = () => setLogoPreview(String(reader.result));
    reader.readAsDataURL(file);
  };

  const clearFieldError = (field: string) => {
    setErrors((current) => ({ ...current, [field]: "" }));
    setFormError("");
  };

  return (
    <div className="page-shell">
      <PageIntro eyebrow="BRIEF / WOW-04" title={isArabic ? "البطولة" : "THE"} accent={isArabic ? "الحالية" : "TOURNAMENT"} description={isArabic ? "موسم WOW الرابع هو اختبار سرعة القرار، قراءة الدائرة، والقدرة على تحويل كل تدويرة إلى نقاط." : "Season 04 is a test of fast calls, clean zone reads, and the ability to turn every rotation into points."} metric="20 / 25" metricLabel={isArabic ? "الأماكن المقفلة" : "SLOTS LOCKED"} />
      <main className="container">
        <section className="section">
          <Reveal>
            <div className="feature-panel tournament-feature">
              <div className="feature-content">
                <div>
                  <div className="feature-code">{tournament.code} // {isArabic ? tournament.dateAr : tournament.dateEn}</div>
                  <h2 className="feature-title">{isArabic ? tournament.titleAr : tournament.titleEn}</h2>
                  <p className="feature-copy">{activeTournament?.blurb || (isArabic ? tournament.subtitleAr : tournament.subtitleEn)}</p>
                  <div className="feature-meta"><span className="signal-chip red">{activeTournament?.status === "open" ? (isArabic ? "التسجيل مفتوح" : "REGISTRATION OPEN") : (isArabic ? tournament.statusAr : tournament.statusEn)}</span><span className="signal-chip">{activeTournament ? `${activeTournament.teamCount} / ${activeTournament.maxTeams} TEAMS` : (isArabic ? "25 مكانًا" : "25 SLOTS")}</span><span className="signal-chip">{tournament.prize} PRIZE</span></div>
                  <div className="tournament-data-strip"><span><small>TOURNAMENT</small><strong>{activeTournament?.name || tournament.titleEn}</strong></span><span><small>SPONSOR</small><strong>{activeTournament?.sponsorName || "MAESTRO GAMES"}</strong></span><span><small>CASTER</small><strong>{activeTournament?.casterName || "MAESTRO CAST"}</strong></span></div>
                </div>
                <div><OrbitMark label={isArabic ? "المركز مقفول" : "CENTER LOCKED"} /><div className="tournament-countdown"><span className="live-label">{isArabic ? "حتى أول مباراة" : "TO FIRST MATCH"}</span><Countdown compact /></div></div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section">
          <Reveal>
            <div className="section-grid">
              <div className="section-index"><strong>01</strong><span>{isArabic ? "نطاق المهمة" : "MISSION SCOPE"}</span></div>
              <div className="brief-grid">
                {[
                  { icon: Trophy, value: "$50", label: isArabic ? "إجمالي الجوائز" : "PRIZE POOL", copy: isArabic ? "جائزة نهائي WOW" : "WOW final payout" },
                  { icon: Flag, value: "25", label: isArabic ? "الأماكن" : "TEAM SLOTS", copy: isArabic ? "20 مقفلة / 5 متاحة" : "20 locked / 5 available" },
                  { icon: ClipboardList, value: "04", label: isArabic ? "المراحل" : "STAGES", copy: isArabic ? "مجموعات، نصف، نهائي" : "Groups, semi, final" },
                ].map(({ icon: Icon, value, label, copy }) => <article className="brief-stat" key={label}><Icon size={18} color="var(--safe-blue-bright)" /><strong>{value}</strong><span>{label}</span><p>{copy}</p></article>)}
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section">
          <Reveal>
            <div className="section-grid">
              <div className="section-index"><strong>02</strong><span>{isArabic ? "قواعد الاشتباك" : "RULES OF ENGAGEMENT"}</span></div>
              <div className="rules-layout">
                <div><div className="section-kicker">PROTOCOL / 04.2026</div><h2 className="inner-title">{isArabic ? "العب" : "PLAY"} <em>{isArabic ? "بوضوح" : "CLEAN"}</em></h2><p className="section-lede">{isArabic ? "كل قرار قابل للقراءة: زمن البداية، ترتيب الهبوط، وحالة الفريق تظهر قبل فتح الإشارة." : "Every call is readable: start time, drop order, and team state are visible before the signal opens."}</p></div>
                <div className="rule-list">
                  {[
                    isArabic ? "تسجيل أربعة لاعبين أساسيين ولاعب احتياط واحد." : "Register four starting players and one substitute.",
                    isArabic ? "الالتزام بوقت اللوبي؛ التأخير يخصم من أولوية الهبوط." : "Hold lobby time; late arrival impacts drop priority.",
                    isArabic ? "نتائج المباراة تعتمد على الترتيب والقتلات معًا." : "Match results combine placement and kills.",
                    isArabic ? "قرار الحكم النهائي يثبت في سجل الإرسال." : "The referee call is final in the transmission log.",
                  ].map((rule, index) => <div className="rule-row" key={rule}><span className="rule-number">0{index + 1}</span><span>{rule}</span><Check size={15} color="var(--safe-blue-bright)" /></div>)}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section" id="register">
          <Reveal>
            <div className="section-grid">
              <div className="section-index"><strong>03</strong><span>{isArabic ? "بوابة التسجيل" : "REGISTRATION GATE"}</span></div>
              <div className="registration-panel">
                <div>
                  <div className="section-kicker">ENTRY / SLOT {tournament.filled + 1}-{tournament.total}</div>
                  <h2>{isArabic ? "احجز" : "LOCK"} <em>{isArabic ? "مقعد فريقك" : "YOUR SLOT"}</em></h2>
                  <p>{isArabic ? "أرسل اسم الفريق ولوقوه وبيانات القائد. سيُحفظ الطلب في قاعدة البيانات وتصل إشعاراته إلى غرفة Discord." : "Send the team name, logo, and captain details. The application is stored in the database and announced in Discord control."}</p>
                  <span className="form-note"><LockKeyhole size={12} /> {isArabic ? "الإشعار يرسل من الخادم؛ الرابط السري لا يصل للمتصفح." : "Notifications are server-side; the secret never reaches the browser."}</span>
                </div>
                {submitted ? (
                  <div className="registration-success"><span className="success-icon"><Check size={22} /></span><div><div className="section-kicker">SIGNAL RECEIVED</div><h3>{isArabic ? "تم إرسال الطلب" : "APPLICATION RECEIVED"}</h3><p>{isArabic ? `رقم المتابعة: ${applicationRef}. ستظهر نتيجة القرار في لوحة الحالة.` : `Reference: ${applicationRef}. The decision will appear in the status board.`}</p></div><button className="btn btn-ghost" type="button" onClick={() => { setSubmitted(false); setErrors({}); setFormError(""); setLogoFile(null); setLogoPreview(""); }}>{isArabic ? "طلب جديد" : "NEW REQUEST"}</button></div>
                ) : (
                  <form className="form-grid" onSubmit={submitRegistration}>
                    {formError ? <div className="form-error-banner">{formError}</div> : null}
                    <div className="form-row"><label className="form-label">{isArabic ? "اسم الفريق" : "TEAM NAME"}<input className={`form-input ${errors.team ? "invalid" : ""}`} name="team" required minLength={3} placeholder={isArabic ? "مثال: Wolf Company" : "e.g. Wolf Company"} onChange={() => clearFieldError("team")} />{errors.team ? <span className="field-error">{errors.team}</span> : null}</label><label className="form-label">{isArabic ? "اسم القائد" : "CAPTAIN"}<input className={`form-input ${errors.captain ? "invalid" : ""}`} name="captain" required minLength={2} placeholder={isArabic ? "الاسم داخل اللعبة" : "In-game name"} onChange={() => clearFieldError("captain")} />{errors.captain ? <span className="field-error">{errors.captain}</span> : null}</label></div>
                    <label className="form-label">{isArabic ? "لوقو الفريق" : "TEAM LOGO"}<span className={`logo-upload ${errors.logo ? "invalid" : ""}`}><input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleLogoChange} /><span className="logo-upload-icon">{logoPreview ? <img src={logoPreview} alt="" /> : <ImagePlus size={18} />}</span><span>{logoFile ? logoFile.name : (isArabic ? "ارفع PNG أو JPG أو WEBP — أقل من 2MB" : "Upload PNG, JPG, or WEBP — under 2MB")}</span></span>{errors.logo ? <span className="field-error">{errors.logo}</span> : null}</label>
                    <label className="form-label">{isArabic ? "بريد التواصل" : "CONTACT EMAIL"}<input className={`form-input ${errors.email ? "invalid" : ""}`} type="email" name="email" required placeholder="captain@team.gg" onChange={() => clearFieldError("email")} />{errors.email ? <span className="field-error">{errors.email}</span> : null}</label>
                    <button className="btn btn-primary submit-button" type="submit" disabled={uploadLogo.isPending || submitApplication.isPending}>{uploadLogo.isPending || submitApplication.isPending ? <><LoaderCircle size={15} className="spin" /> {isArabic ? "جارٍ إرسال الإشارة" : "SENDING SIGNAL"}</> : <>{isArabic ? "أقفل مكان الفريق" : "LOCK TEAM SLOT"} <ArrowUpRight size={15} /></>}</button>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </section>
      </main>
    </div>
  );
}
