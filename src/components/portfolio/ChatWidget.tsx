import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { MessageCircle, X, Send } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };
const URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/portfolio-chat`;
const SUGGESTIONS = ["What did you do at Walgreens?", "Do you have medical device experience?", "Show me your AI work"];
const MARK = "<<<SUGGESTIONS>>>";
function splitReply(c: string) {
  const i = c.indexOf(MARK);
  if (i < 0) { const p = c.lastIndexOf("<<<"); return { text: p >= 0 && MARK.startsWith(c.slice(p)) ? c.slice(0, p) : c, suggestions: [] as string[] }; }
  return { text: c.slice(0, i).trim(), suggestions: c.slice(i + MARK.length).split("\n").map((l) => l.replace(/^[-*\d.\s]+/, "").trim()).filter(Boolean).slice(0, 3) };
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [messages, open]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || loading) return;
    const history: Msg[] = [...messages, { role: "user", content: q }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setLoading(true);
    const setLast = (fn: (s: string) => string) =>
      setMessages((m) => [...m.slice(0, -1), { role: "assistant", content: fn(m[m.length - 1].content) }]);
    try {
      const res = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY },
        body: JSON.stringify({ messages: history.slice(-20).map((m) => ({ role: m.role, content: m.role === "assistant" ? splitReply(m.content).text || "…" : m.content })) }),
      });
      if (!res.ok || !res.body) throw new Error();
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data:")) continue;
          try {
            const ev = JSON.parse(line.slice(5));
            if (ev.type === "response.output_text.delta") setLast((s) => s + ev.delta);
            else if (ev.type === "error" || ev.type === "response.failed") throw new Error();
          } catch (e) { if (e instanceof Error && !(e instanceof SyntaxError)) throw e; }
        }
      }
    } catch {
      setLast((s) => s || "Sorry, I couldn't answer just now. You can reach Sholom at sholomsandalow@gmail.com.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {open && (
        <div role="dialog" aria-label="Portfolio assistant" className="fixed inset-y-0 right-0 z-50 w-full sm:w-[440px] h-dvh flex flex-col bg-background border-l border-border shadow-xl overflow-hidden">
          <div className="flex shrink-0 items-center justify-between px-4 py-3 border-b border-border">
            <div>
              <p className="font-display text-lg leading-tight">Ask me about my work</p>
              <p className="text-xs text-muted-foreground/70">Answers from my resume & case studies</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="p-1 hover:text-primary"><X size={18} /></button>
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-3 text-sm">
            {messages.length === 0 && (
              <div className="space-y-2">
                <p className="text-muted-foreground/80">Hi, I'm Sholom! Ask me about my experience, skills or projects.</p>
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => send(s)} className="block text-left w-full px-3 py-2 rounded-md border border-border hover:border-primary hover:text-primary transition-colors">{s}</button>
                ))}
              </div>
            )}
            {messages.map((m, i) => { const r = splitReply(m.content); const last = i === messages.length - 1; return (
              <div key={i} className={m.role === "user" ? "flex justify-end" : ""}>
                <div className={m.role === "user" ? "bg-primary text-primary-foreground px-3 py-2 rounded-lg max-w-[85%]" : "prose prose-sm max-w-none prose-a:text-primary"}>
                  {m.role === "user" ? m.content : r.text ? (
                    <ReactMarkdown components={{
                      a: ({ href = "", children }) => href.startsWith("/")
                        ? <Link to={href} onClick={() => setOpen(false)}>{children}</Link>
                        : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
                    }}>{r.text}</ReactMarkdown>
                  ) : <span className="text-muted-foreground/60 animate-pulse">Thinking…</span>}
                </div>
                {m.role === "assistant" && last && !loading && r.suggestions.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {r.suggestions.map((s) => (
                      <button key={s} onClick={() => send(s)} className="block text-left w-full px-3 py-2 rounded-md border border-border hover:border-primary hover:text-primary transition-colors">{s}</button>
                    ))}
                  </div>
                )}
              </div>
            ); })}
            <div ref={endRef} />
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex shrink-0 items-end gap-2 p-3 border-t border-border pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={6} maxLength={2000} placeholder="Ask a question…" aria-label="Your question" className="flex-1 min-w-0 min-h-[132px] resize-none px-3 py-2 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-1 focus:ring-ring" />
            <button type="submit" disabled={loading || !input.trim()} aria-label="Send" className="h-10 px-3 rounded-md bg-primary text-primary-foreground disabled:opacity-50"><Send size={16} /></button>
          </form>
        </div>
      )}
      {!open && (
        <button onClick={() => setOpen(true)} aria-label="Open chat" className="fixed bottom-6 right-4 sm:right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:opacity-90 transition-opacity">
          <MessageCircle size={22} />
        </button>
      )}
    </>
  );
}
