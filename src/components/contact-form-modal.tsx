"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";

const recipientEmail = "ilyaascabdi2015@gmail.com";

export default function ContactFormModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const subject = `Portfolio message from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setIsOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="mt-10 inline-flex rounded-lg bg-[#C77B35] px-7 py-4 text-sm font-bold text-[#100D0B] transition hover:bg-[#E6A15C]"
      >
        Send Me an Email <span aria-hidden="true" className="ml-2">&#8599;</span>
      </button>

      {isOpen && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#100D0B]/75 p-4 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-form-title"
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#C77B35]/40 bg-[#17110D] p-6 shadow-[0_20px_100px_#000000A0] sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close contact form"
              className="absolute right-4 top-4 rounded-lg px-2 py-1 text-2xl leading-none text-[#B9A794] transition hover:text-[#E6A15C]"
            >
              &times;
            </button>

            <p className="text-xs tracking-[3px] text-[#C77B35]">GET IN TOUCH</p>
            <h2 id="contact-form-title" className="mt-3 text-3xl font-semibold text-[#F1E9DF]">
              Send me a message
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#B9A794]">
              Fill in the form and your email app will open with the message ready to send.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm text-[#D6C2A9]">Your name</label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  required
                  className="w-full rounded-xl border border-[#C77B35]/25 bg-[#100D0B] px-4 py-3 text-sm text-[#F1E9DF] outline-none placeholder:text-[#85796D] focus:border-[#C77B35]"
                  placeholder="Name"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm text-[#D6C2A9]">Your email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-[#C77B35]/25 bg-[#100D0B] px-4 py-3 text-sm text-[#F1E9DF] outline-none placeholder:text-[#85796D] focus:border-[#C77B35]"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm text-[#D6C2A9]">Your message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  className="w-full resize-y rounded-xl border border-[#C77B35]/25 bg-[#100D0B] px-4 py-3 text-sm leading-6 text-[#F1E9DF] outline-none placeholder:text-[#85796D] focus:border-[#C77B35]"
                  placeholder="How can I help?"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#C77B35] px-5 py-3.5 text-sm font-bold text-[#100D0B] transition hover:bg-[#E6A15C]"
              >
                Continue to email
              </button>
            </form>
          </section>
        </div>,
        document.body,
      )}
    </>
  );
}
