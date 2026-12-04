"use client";

import { useState, type FormEvent } from "react";

const whatsappNumber = "252612334788";

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = message.trim();
    if (!text) return;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setIsOpen(false);
    setMessage("");
  }

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3">
      {isOpen && (
        <form
          onSubmit={handleSubmit}
          className="w-[min(340px,calc(100vw-3rem))] rounded-2xl border border-[#C77B35]/40 bg-[#17110D] p-4 shadow-[0_20px_70px_#00000090]"
        >
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-[#F1E9DF]">WhatsApp message</p>
              <p className="mt-1 text-xs text-[#B9A794]">Write a message to Ilyas</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close message box"
              className="rounded-md px-2 py-1 text-lg leading-none text-[#B9A794] transition hover:text-[#E6A15C]"
            >
              ×
            </button>
          </div>

          <label htmlFor="whatsapp-message" className="sr-only">
            Your message
          </label>
          <textarea
            id="whatsapp-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Type your message here..."
            rows={4}
            required
            className="w-full resize-none rounded-xl border border-[#C77B35]/25 bg-[#100D0B] p-3 text-sm leading-6 text-[#F1E9DF] outline-none placeholder:text-[#85796D] focus:border-[#C77B35]"
          />

          <button
            type="submit"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C77B35] px-4 py-3 text-sm font-semibold text-[#100D0B] transition hover:bg-[#E6A15C]"
          >
            Continue to WhatsApp
            <span aria-hidden="true">↗</span>
          </button>
        </form>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close WhatsApp message form" : "Write a WhatsApp message"}
        aria-expanded={isOpen}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E6A15C]/60 bg-[#C77B35] text-[#100D0B] shadow-[0_0_30px_#C77B3550] transition hover:-translate-y-1 hover:bg-[#E6A15C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6A15C] sm:h-14 sm:w-14"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 sm:h-7 sm:w-7">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.14 1.6 5.94L.06 24l6.27-1.65a11.9 11.9 0 0 0 5.75 1.46h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.5-8.4ZM12.08 21.8c-1.8 0-3.56-.48-5.1-1.4l-.36-.21-3.72.98.99-3.63-.23-.37a9.84 9.84 0 0 1-1.51-5.24c0-5.48 4.46-9.94 9.94-9.94 2.65 0 5.15 1.03 7.03 2.92a9.87 9.87 0 0 1 2.91 7.02c0 5.48-4.46 9.94-9.95 9.94Zm5.45-7.44c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15s-.78.97-.96 1.17c-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.68-2.08-.18-.3-.02-.46.13-.6.14-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.5h-.58c-.2 0-.53.08-.8.38-.28.3-1.06 1.03-1.06 2.5s1.08 2.9 1.23 3.1c.15.2 2.13 3.25 5.15 4.55.72.31 1.28.5 1.71.64.72.23 1.37.2 1.89.12.58-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.12-.28-.2-.58-.35Z" />
        </svg>
      </button>
    </div>
  );
}
