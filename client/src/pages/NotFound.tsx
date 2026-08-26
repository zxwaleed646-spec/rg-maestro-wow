/* Tactical Broadcast style note: the 404 state is still an operational console with an immediate route back to the command center. */
import { ArrowLeft, Radio } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

export default function NotFound() {
  const { isArabic } = useLanguage();
  return (
    <div className="page-shell"><section className="page-intro"><div className="container"><div className="section-kicker"><Radio size={12} /> SIGNAL / 404</div><h1>{isArabic ? "الإشارة" : "SIGNAL"} <span>{isArabic ? "مفقودة" : "LOST"}</span></h1><p>{isArabic ? "هذه القناة غير موجودة. ارجع إلى مركز القيادة وتابع الإرسال الصحيح." : "This channel is not indexed. Return to command center and pick the right transmission."}</p><Link href="/" className="btn btn-primary not-found-button"><ArrowLeft size={15} /> {isArabic ? "العودة للرئيسية" : "RETURN TO COMMAND"}</Link></div></section></div>
  );
}
