"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SITE } from "../../config/site";

// Floating WhatsApp chat box. No third-party script: the visitor types a
// message here and Send opens WhatsApp (wa.me) with that text, ready to go.
// The suggested message changes with the page, so the team can see where a
// chat came from. The button fades in after a little scrolling and steps
// aside while the quote form is on screen (unless the box is open).

const MESSAGES: { prefix: string; text: string }[] = [
  { prefix: "/solutions/businesses", text: "Hi SolarHope, I'm interested in solar for my business." },
  { prefix: "/solutions/homes", text: "Hi SolarHope, I'm interested in solar for my home." },
  { prefix: "/solutions/institutions", text: "Hi SolarHope, I'm interested in solar for a school or health facility." },
  { prefix: "/solutions/repairs", text: "Hi SolarHope, I'd like a repair or upgrade for my existing solar system." },
  { prefix: "/solutions/aftercare", text: "Hi SolarHope, I have a question about aftercare for my system." },
];
const DEFAULT_MESSAGE = "Hi SolarHope, I'd like to know more about solar for my property.";

const WhatsAppIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-current ${className}`}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function WhatsAppButton() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [quoteInView, setQuoteInView] = useState(false);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const boxRef = useRef<HTMLTextAreaElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // New page: close the box and watch that page's quote form, if it has one.
  useEffect(() => {
    setOpen(false);
    setQuoteInView(false);
    const quote = document.getElementById("quote");
    if (!quote) return;
    const io = new IntersectionObserver(([e]) => setQuoteInView(e.isIntersecting), {
      threshold: 0.15,
    });
    io.observe(quote);
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    boxRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const suggestion =
    MESSAGES.find((m) => pathname.startsWith(m.prefix))?.text ?? DEFAULT_MESSAGE;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const message = text.trim() || suggestion;
    window.open(
      `${SITE.whatsappUrl}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setText("");
    setOpen(false);
  };

  const visible = open || (scrolled && !quoteInView);

  return (
    <div className="fixed z-40 bottom-5 right-5 sm:bottom-7 sm:right-7 flex flex-col items-end gap-3 pointer-events-none">
      {open && (
        <form
          onSubmit={send}
          id="whatsapp-chat"
          role="dialog"
          aria-label="Message SolarHope on WhatsApp"
          className="pointer-events-auto w-[calc(100vw-2.5rem)] max-w-[340px] rounded-lg bg-white border border-gray-200 shadow-xl shadow-gray-500/30 overflow-hidden animate-[rise_0.3s_ease-out_both] motion-reduce:animate-none"
        >
          <div className="flex items-center gap-3 bg-dark-blue text-white px-4 py-3">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white shrink-0">
              <Image src="/icon-512.png" alt="" width={28} height={28} className="w-7 h-7 object-contain" />
            </span>
            <div className="min-w-0">
              <p className="font-bold leading-tight">SolarHope Africa</p>
              <p className="text-xs text-white/75">We reply on WhatsApp</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="ml-auto w-8 h-8 flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 stroke-current" fill="none" strokeWidth={2} strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="px-4 pt-4 pb-3 space-y-3">
            <p className="inline-block max-w-[85%] rounded-lg rounded-tl-none bg-gray-100 text-gray-800 text-sm px-3 py-2">
              Hi 👋 How can we help? Type your question and we&apos;ll pick it up on WhatsApp.
            </p>
            <label htmlFor="whatsapp-chat-text" className="sr-only">
              Your message
            </label>
            <textarea
              ref={boxRef}
              id="whatsapp-chat-text"
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  e.currentTarget.form?.requestSubmit();
                }
              }}
              placeholder={suggestion}
              className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-yellow"
            />
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-md bg-yellow text-dark-blue font-bold text-sm py-2.5 hover:brightness-95"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Send on WhatsApp
            </button>
            <p className="text-[11px] text-gray-500 text-center">
              Opens WhatsApp with your message. Or call{" "}
              <span className="whitespace-nowrap">{SITE.phoneDisplay}</span>.
            </p>
          </div>
        </form>
      )}

      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close the WhatsApp chat" : "Chat with SolarHope on WhatsApp"}
        aria-expanded={open}
        aria-controls="whatsapp-chat"
        title="Chat with us on WhatsApp"
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
        className={`flex items-center justify-center w-14 h-14 rounded-full bg-yellow text-dark-blue shadow-md shadow-gray-500/40 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-blue motion-reduce:transition-none ${
          visible ? "pointer-events-auto opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <WhatsAppIcon className="w-7 h-7" />
      </button>
    </div>
  );
}
