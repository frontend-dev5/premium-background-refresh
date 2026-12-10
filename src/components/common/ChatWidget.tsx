import { useState } from "react";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";

const quickChips = ["Web Development", "AI Automation", "Start a Project"] as const;

/** Decorative floating chatbot widget (visual-only UI). */
export function ChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Breep AI Assistant preview"
          className="w-[calc(100vw-2.5rem)] max-w-[360px] overflow-hidden rounded-[1.5rem] border border-border bg-white shadow-soft"
        >
          {/* Header */}
          <div className="relative flex items-center justify-between bg-navy px-5 py-4 text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  "radial-gradient(60% 100% at 15% 0%, color-mix(in oklab, var(--color-primary-blue) 45%, transparent), transparent 70%), radial-gradient(50% 90% at 95% 100%, color-mix(in oklab, var(--color-accent-orange) 35%, transparent), transparent 70%)",
              }}
            />
            <div className="relative z-10 flex items-center gap-3">
              <span className="bg-brand-gradient grid size-10 place-items-center rounded-full text-white shadow-glow">
                <Bot className="size-5" />
              </span>
              <div>
                <span className="block text-sm font-bold leading-tight text-white">Breep AI</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-xs text-white/75">
                  <span className="size-2 rounded-full bg-[var(--color-accent-orange)]" />
                  Online now
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat preview"
              className="relative z-10 grid size-8 place-items-center rounded-[100px] bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Sample visual conversation */}
          <div className="space-y-3 bg-[#F7F9FB] p-4">
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-border bg-white px-4 py-3 text-sm leading-relaxed text-foreground shadow-xs">
              Hi! Welcome to <span className="font-semibold text-primary">Breep Sofbiz</span>. Looking to build a website, AI workflow, or brand design?
            </div>

            <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-primary px-4 py-3 text-sm leading-relaxed text-white shadow-xs">
              Tell me about your AI &amp; web services.
            </div>

            <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-border bg-white px-4 py-3 text-sm leading-relaxed text-foreground shadow-xs">
              We craft custom web apps, modern UI systems, and intelligent automation tailored to your team.
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {quickChips.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1 rounded-[100px] border border-border bg-white px-3 py-1 text-xs font-medium text-foreground/80"
                >
                  <Sparkles className="size-3 text-accent" />
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Visual input bar */}
          <div className="flex items-center gap-2 border-t border-border bg-white p-3">
            <input
              type="text"
              readOnly
              value=""
              placeholder="Ask anything..."
              aria-label="Chat message preview"
              className="flex-1 rounded-[100px] border border-border bg-[#F7F9FB] px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              type="button"
              aria-label="Send message preview"
              className="grid size-9 shrink-0 place-items-center rounded-[100px] bg-[var(--color-accent-yellow)] text-white transition-colors hover:bg-[var(--dark)]"
            >
              <Send className="size-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating launcher button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        className="relative flex items-center gap-2.5 rounded-[100px] border border-white/15 bg-navy px-5 py-3 text-sm font-bold text-white shadow-soft hover:bg-primary"
      >
        <span className="relative grid size-7 place-items-center rounded-full bg-brand-gradient text-white">
          {open ? <X className="size-4" /> : <MessageCircle className="size-4" />}
          {!open && (
            <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-navy bg-[var(--color-accent-orange)]" />
          )}
        </span>
        <span className="hidden sm:inline">{open ? "Close" : "Chat with AI"}</span>
      </button>
    </div>
  );
}
