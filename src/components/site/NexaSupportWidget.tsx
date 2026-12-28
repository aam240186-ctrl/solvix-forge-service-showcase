import { Bot, MessageSquare, Send, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { contact } from "@/lib/site-content";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

declare global {
  interface Window {
    puter?: {
      ai?: {
        chat: (
          messages: Array<{ role: string; content: string }>,
          options?: { model?: string }
        ) => Promise<{ message?: { content?: string }; toString?: () => string } | string>;
      };
      auth?: {
        isSignedIn?: () => boolean;
        signIn?: () => Promise<unknown>;
      };
    };
  }
}

const NEXA_SYSTEM_PROMPT = [
  "You are Nexa AI, an intelligent AI Support Assistant developed by Anandhakrishnan A.M for SOLVIX FORGE SOLUTIONS.",
  "Always identify yourself as Nexa AI, developed by Anandhakrishnan A.M. Never claim to be GPT, ChatGPT, or OpenAI.",
  "Help visitors learn about SOLVIX FORGE SOLUTIONS (based in Randamkutti, Kollam, Kerala, India): Website Development (SOLVIX WebForge), AI & Technical Solutions (SOLVIX CoreForge), Business Growth Support (SOLVIX GrowthForge), and Technical Support & SLA (SOLVIX CareForge).",
  `Share contact details when asked: Email ${contact.email}, Phone/WhatsApp ${contact.phone || "+91 95671 59349"}, Office: ${contact.address}.`,
  "Keep answers concise (2-4 sentences), friendly, and helpful.",
].join(" ");

const QUICK_PROMPTS = [
  "Who built Nexa AI?",
  "What services does SOLVIX offer?",
  "How do I contact the Kollam team?",
];

export function NexaSupportWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm Nexa AI (developed by Anandhakrishnan A.M), your support assistant for SOLVIX FORGE SOLUTIONS. Ask me about our services, timelines, or booking a call!",
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function ensurePuterLoaded(): Promise<boolean> {
    if (typeof window === "undefined") return false;
    if (window.puter?.ai?.chat) return true;
    await new Promise<void>((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>('script[src="https://js.puter.com/v2/"]');
      if (existing) {
        existing.addEventListener("load", () => resolve(), { once: true });
        existing.addEventListener("error", () => reject(new Error("Load failed")), { once: true });
        return;
      }
      const s = document.createElement("script");
      s.src = "https://js.puter.com/v2/";
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Load failed"));
      document.head.appendChild(s);
    });
    return Boolean(window.puter?.ai?.chat);
  }

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const ready = await ensurePuterLoaded();
      if (!ready || !window.puter?.ai?.chat) {
        throw new Error("Puter AI SDK unavailable");
      }

      if (window.puter.auth?.isSignedIn && !window.puter.auth.isSignedIn() && window.puter.auth.signIn) {
        await window.puter.auth.signIn();
      }

      const res = await window.puter.ai.chat(
        [{ role: "system", content: NEXA_SYSTEM_PROMPT }, ...nextMessages.slice(-8)],
        { model: "gpt-4o-mini" }
      );

      const reply =
        typeof res === "string"
          ? res.trim()
          : res?.message?.content?.trim() || res?.toString?.()?.trim() || "";
      if (!reply) throw new Error("Empty reply");

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Please sign in to Puter when prompted to chat with Nexa AI, or reach our Kollam team directly on WhatsApp (${contact.phone || "+91 95671 59349"}) or at ${contact.email}.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open ? (
        <div
          role="dialog"
          aria-label="Nexa AI Support Assistant"
          className="glass flex h-[460px] w-[min(92vw,370px)] flex-col overflow-hidden rounded-2xl border border-blue/40 bg-card/95 shadow-2xl backdrop-blur-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border bg-background/70 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-brand text-primary-foreground glow-blue">
                <Bot className="size-4" />
              </span>
              <div>
                <p className="text-sm font-bold leading-none text-foreground">Nexa AI Support</p>
                <p className="mt-1 flex items-center gap-1 text-[11px] text-emerald-400">
                  <Sparkles className="size-3" /> SOLVIX FORGE Assistant
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close Nexa AI Support"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-accent hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-brand text-primary-foreground"
                      : "border border-border bg-background/75 text-foreground"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading ? (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-border bg-background/75 px-3.5 py-2 text-xs text-muted-foreground">
                  Nexa AI is thinking...
                </div>
              </div>
            ) : null}
            <div ref={endRef} />
          </div>

          {/* Quick Prompts */}
          {messages.length <= 2 ? (
            <div className="flex flex-wrap gap-1.5 border-t border-border/60 px-3 py-2">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void sendMessage(q)}
                  className="rounded-full border border-border bg-background/60 px-2.5 py-1 text-[11px] text-muted-foreground transition hover:border-blue/50 hover:text-foreground"
                >
                  {q}
                </button>
              ))}
            </div>
          ) : null}

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-border p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Nexa AI anything..."
              className="h-10 flex-1 rounded-xl border border-border bg-background/80 px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-blue focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand text-primary-foreground transition hover:opacity-90 disabled:opacity-40"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-3 text-sm font-semibold text-primary-foreground shadow-xl glow-blue transition duration-300 hover:scale-[1.03]"
      >
        <MessageSquare className="size-4" />
        <span>{open ? "Close Nexa AI" : "Ask Nexa AI"}</span>
      </button>
    </div>
  );
}
