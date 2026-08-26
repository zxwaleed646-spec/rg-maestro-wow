/* Tactical Broadcast style note: live chat is treated as a broadcast channel—fast, readable, moderated-looking, and visually anchored to the current match signal. */
import { FormEvent, useEffect, useMemo, useState } from "react";
import { MessageCircle, Radio, Send, Signal, Sparkles, Users, Wifi } from "lucide-react";
import { Link } from "wouter";
import { PageIntro, Reveal } from "@/components/BroadcastPrimitives";
import { useLanguage } from "@/contexts/LanguageContext";
import { teams } from "@/lib/maestro-data";

type Channel = "all" | "tactical" | "community";
type ChatMessage = { id: string; author: string; text: string; channel: Exclude<Channel, "all">; time: string; accent: "red" | "blue" | "orange" };

const seedMessages: ChatMessage[] = [
  { id: "m1", author: "RG_OBSERVER", text: "Signal is clean. WFC holding the east ridge.", channel: "tactical", time: "21:04", accent: "blue" },
  { id: "m2", author: "MAESTRO_CAST", text: "The next rotation decides the whole lobby.", channel: "tactical", time: "21:05", accent: "red" },
  { id: "m3", author: "NOVA_7", text: "That safe zone pull was wild.", channel: "community", time: "21:06", accent: "orange" },
  { id: "m4", author: "ZONEWATCH", text: "R7 has the high ground. Watch the south entry.", channel: "tactical", time: "21:07", accent: "blue" },
];

export default function Live() {
  const { isArabic } = useLanguage();
  const [channel, setChannel] = useState<Channel>("all");
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const stored = window.localStorage.getItem("rg-maestro-live-chat");
      return stored ? [...seedMessages, ...JSON.parse(stored)] : seedMessages;
    } catch { return seedMessages; }
  });
  const [draft, setDraft] = useState("");
  const [reactions, setReactions] = useState<Record<string, number>>({ m1: 12, m2: 8, m3: 15, m4: 6 });
  const [connected, setConnected] = useState(true);

  useEffect(() => {
    const customMessages = messages.filter((message) => !seedMessages.some((seed) => seed.id === message.id));
    window.localStorage.setItem("rg-maestro-live-chat", JSON.stringify(customMessages));
  }, [messages]);

  const visibleMessages = useMemo(() => channel === "all" ? messages : messages.filter((message) => message.channel === channel), [channel, messages]);

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const message: ChatMessage = { id: `local-${Date.now()}`, author: isArabic ? "أنت" : "YOU", text, channel: channel === "community" ? "community" : "tactical", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), accent: "orange" };
    setMessages((current) => [...current, message]);
    setDraft("");
  };

  const reactToMessage = (id: string) => setReactions((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
  const copy = isArabic ? { live: "بث مباشر", title: "الإشارة", accent: "مفتوحة", desc: "تابع المباراة من غرفة البث وشارك قرارك مع المشاهدين في القنوات المباشرة.", stream: "البث الآن", viewers: "مشاهد", status: "متصل", chat: "المحادثة المباشرة", all: "الكل", tactical: "تكتيكي", community: "المجتمع", placeholder: "اكتب رسالتك للإشارة...", send: "إرسال", empty: "لا توجد رسائل في هذه القناة بعد.", follow: "تابع جدول المباراة", now: "مباشر الآن" } : { live: "LIVE SIGNAL", title: "THE SIGNAL", accent: "IS OPEN", desc: "Follow the match from broadcast control and share your call with the live audience in-channel.", stream: "ON AIR NOW", viewers: "VIEWERS", status: "CONNECTED", chat: "LIVE CHAT", all: "ALL", tactical: "TACTICAL", community: "COMMUNITY", placeholder: "Send a message to the signal...", send: "SEND", empty: "No messages in this channel yet.", follow: "FOLLOW MATCH BOARD", now: "LIVE NOW" };

  return (
    <div className="page-shell">
      <PageIntro eyebrow="LIVE / BROADCAST CONTROL" title={isArabic ? "البث" : "LIVE"} accent={isArabic ? "المباشر" : "SIGNAL"} description={copy.desc} metric="M-041" metricLabel={copy.now} />
      <main className="container">
        <section className="section live-section">
          <Reveal>
            <div className="section-grid">
              <div className="section-index"><strong>01</strong><span>{isArabic ? "غرفة البث" : "BROADCAST ROOM"}</span></div>
              <div className="live-console">
                <div className="stream-panel">
                  <div className="stream-image" />
                  <div className="stream-overlay"><div className="stream-top"><span className="live-badge"><i /> {copy.now}</span><span className="mono">M-041 / 21:00</span></div><div className="stream-center"><div className="stream-play"><Signal size={24} /></div><strong>{copy.stream}</strong><span>{isArabic ? "WFC / R7 — إرانغل ليلي" : "WFC / R7 — ERANGEL NIGHT"}</span></div><div className="stream-bottom"><span><Users size={13} /> 1,842 {copy.viewers}</span><span><Wifi size={13} /> {copy.status}</span></div></div>
                  <div className="stream-ticks"><span>CHANNEL 04</span><span>SAFE-ZONE 04</span><span>BITRATE NOMINAL</span></div>
                </div>
                <div className="live-chat-panel">
                  <div className="chat-header"><div><span className="section-kicker"><MessageCircle size={12} /> {copy.chat}</span><strong>{isArabic ? "غرفة القرار" : "DECISION ROOM"}</strong></div><span className="chat-online"><i /> 284</span></div>
                  <div className="chat-tabs" role="tablist">{(["all", "tactical", "community"] as Channel[]).map((item) => <button key={item} type="button" role="tab" aria-selected={channel === item} className={channel === item ? "active" : ""} onClick={() => setChannel(item)}>{copy[item]}</button>)}</div>
                  <div className="chat-messages" aria-live="polite">
                    {visibleMessages.map((message) => <article className={`chat-message ${message.accent}`} key={message.id}><div className="chat-avatar">{message.author.slice(0, 2)}</div><div className="chat-message-content"><div className="chat-meta"><strong>{message.author}</strong><time>{message.time}</time></div><p>{message.text}</p><button className="reaction-button" type="button" onClick={() => reactToMessage(message.id)}><Sparkles size={11} /> {reactions[message.id] ?? 0}</button></div></article>)}
                    {!visibleMessages.length ? <div className="chat-empty">{copy.empty}</div> : null}
                  </div>
                  <form className="chat-composer" onSubmit={sendMessage}><input aria-label={copy.placeholder} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={copy.placeholder} maxLength={180} /><button type="submit" aria-label={copy.send}><Send size={15} /></button></form>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section">
          <Reveal>
            <div className="section-grid"><div className="section-index"><strong>02</strong><span>{isArabic ? "خريطة التغطية" : "COVERAGE MAP"}</span></div><div className="coverage-grid"><div className="coverage-map"><div className="coverage-ring one" /><div className="coverage-ring two" /><div className="coverage-ring three" /><span className="coverage-dot dot-one" /><span className="coverage-dot dot-two" /><span className="coverage-dot dot-three" /><div className="coverage-label">ERANGEL // NIGHT</div></div><div className="coverage-copy"><div className="section-kicker">BROADCAST / ACTIVE FEED</div><h2>{isArabic ? "كل" : "EVERY"} <em>{isArabic ? "قرار على الشاشة" : "CALL ON SCREEN"}</em></h2><p className="section-lede">{isArabic ? "إشارة المحللين، القنوات المجتمعية، ومركز المباراة كلها متصلة داخل غرفة واحدة." : "Analyst signal, community channels, and the match board stay connected inside one room."}</p><div className="coverage-list">{teams.slice(0, 3).map((team) => <div key={team.id}><span>{team.short}</span><i style={{ width: `${team.points / 1.65}%` }} /><strong>{team.points}</strong></div>)}</div><Link href="/matches" className="btn btn-ghost">{copy.follow} <Send size={14} /></Link></div></div></div>
          </Reveal>
        </section>
      </main>
    </div>
  );
}
