"use client";

import React, { useEffect, useRef, useState } from "react";
import { CONTACT_CONFIG, PORTFOLIO_PROFILE } from "@/data/portfolio";
import {
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  PrinterIcon,
} from "./Icons";

type InquiryTopic =
  | "Full-Time Role"
  | "AI / Full-Stack Project"
  | "Technical Inquiry";

const TOPICS: InquiryTopic[] = [
  "Full-Time Role",
  "AI / Full-Stack Project",
  "Technical Inquiry",
];

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<InquiryTopic>("Full-Time Role");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [receipt, setReceipt] = useState<{
    refId: string;
    sender: string;
    email: string;
    topic: InquiryTopic;
    message: string;
  } | null>(null);

  const copyTimerRef = useRef<number | null>(null);
  const receiptHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const messageInputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (receipt) {
      receiptHeadingRef.current?.focus({ preventScroll: true });
    }
  }, [receipt]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2200);
    } catch {
      setCopied(false);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = "Enter your name or organization.";
    }
    const emailTrim = email.trim();
    if (!emailTrim || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      next.email = "Enter a valid return email address.";
    }
    if (message.trim().length < 12) {
      next.message =
        "Include a brief note (at least 12 characters) describing the role or project.";
    }
    return next;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) {
        nameInputRef.current?.focus();
      } else if (nextErrors.email) {
        emailInputRef.current?.focus();
      } else if (nextErrors.message) {
        messageInputRef.current?.focus();
      }
      return;
    }
    const code = Math.abs(
      Array.from(name + email + Date.now().toString()).reduce(
        (acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 9999,
        1042
      )
    )
      .toString()
      .padStart(4, "0");

    setReceipt({
      refId: `SP-2026-${code}`,
      sender: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
    });
  };

  const handleReset = () => {
    setReceipt(null);
    setName("");
    setEmail("");
    setMessage("");
    setErrors({});
    window.requestAnimationFrame(() => {
      nameInputRef.current?.focus();
    });
  };

  const mailtoHref = receipt
    ? `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
        `[${receipt.topic}] Inquiry from ${receipt.sender}`
      )}&body=${encodeURIComponent(
        `${receipt.message}\n\nReturn address: ${receipt.email}\nRef: ${receipt.refId}`
      )}`
    : `mailto:${CONTACT_CONFIG.email}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t-2 border-[#241418] bg-[#5E4A6C] text-[#FBF2DE]"
    >
      <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="contact-heading"
            className="font-display text-[1.9rem] font-bold tracking-[-0.015em] text-[#FBF2DE] sm:text-[2.25rem]"
          >
            Get In Touch
          </h2>
          <p className="font-mono text-[11.5px] font-medium tracking-[0.06em] text-[#FBF2DE] uppercase">
            {CONTACT_CONFIG.location}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="space-y-5 lg:col-span-5">
            <div className="cartoon-panel p-5 text-[#241418]">
              <h3 className="font-display text-[1.25rem] leading-snug font-bold text-[#241418]">
                {CONTACT_CONFIG.availability}
              </h3>

              <div className="mt-4 border-t-2 border-[#241418]/15 pt-4">
                <div className="font-mono text-[11px] font-semibold tracking-[0.07em] text-[#4E3335] uppercase">
                  Direct Email
                </div>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <a
                      href={`mailto:${CONTACT_CONFIG.email}`}
                      className="editorial-link font-mono text-[13.5px] font-semibold text-[#241418]"
                    >
                      {CONTACT_CONFIG.email}
                    </a>
                    <div className="mt-0.5 font-mono text-[10.5px] text-[#4E3335]">
                      {CONTACT_CONFIG.emailNote}
                    </div>
                  </div>
                  <button
                    type="button"
                    data-no-print
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className="parchment-button inline-flex min-w-[92px] items-center justify-center gap-1.5 px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[0.06em] uppercase"
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="cartoon-panel overflow-hidden text-[#241418]">
              <ul className="divide-y-2 divide-[#241418]/15">
                {CONTACT_CONFIG.links.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between px-5 py-3.5 transition-colors duration-150 ease-[var(--ease-editorial)] hover:bg-[#F3E4C6]"
                    >
                      <div>
                        <div className="text-[14.5px] font-semibold text-[#241418]">
                          {item.label}
                        </div>
                        <div className="font-mono text-[11.5px] text-[#4E3335]">
                          {item.handle}
                        </div>
                      </div>
                      <ArrowUpRightIcon className="h-4 w-4 text-[#241418] motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              data-no-print
              onClick={() => window.print()}
              className="parchment-button inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 font-mono text-[11px] font-semibold tracking-[0.07em] uppercase"
            >
              <PrinterIcon className="h-4 w-4" />
              <span>Print / Save Portfolio PDF</span>
            </button>
          </div>

          <div
            data-no-print
            className="cartoon-panel overflow-hidden text-[#241418] lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b-2 border-[#241418] bg-[#CD7F64] px-5 py-3">
              <span className="font-display text-[1.1rem] font-bold text-[#241418]">
                Send a Message
              </span>
              <span className="font-mono text-[11px] font-semibold text-[#241418]">
                {PORTFOLIO_PROFILE.githubHandle}
              </span>
            </div>

            {receipt ? (
              <div
                className="receipt-enter p-6"
                role="status"
                aria-live="polite"
              >
                <div className="inline-block rounded-[6px] border-2 border-[#241418] bg-[#FAA85F] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#241418] uppercase">
                  DISPATCH RECORDED · REF {receipt.refId}
                </div>

                <h3
                  id="dispatch-receipt-heading"
                  ref={receiptHeadingRef}
                  tabIndex={-1}
                  className="mt-4 scroll-mt-24 font-display text-[1.45rem] font-bold text-[#241418] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#241418]"
                >
                  Ready to send to {PORTFOLIO_PROFILE.brandName}.
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#4E3335]">
                  {CONTACT_CONFIG.responseNote}
                </p>

                <dl className="mt-5 grid grid-cols-1 gap-3 rounded-[10px] border-2 border-[#241418] bg-[#F3E4C6] p-4 text-[13px] sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#5E4A6C] uppercase">
                      From
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#241418]">
                      {receipt.sender} ({receipt.email})
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#5E4A6C] uppercase">
                      Subject
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#241418]">
                      {receipt.topic}
                    </dd>
                  </div>
                  <div className="sm:col-span-2 sm:border-t sm:border-[#241418]/20 sm:pt-3">
                    <dt className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#5E4A6C] uppercase">
                      Message
                    </dt>
                    <dd className="mt-1 whitespace-pre-wrap text-[#241418]">
                      {receipt.message}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="gold-button group inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[11px] font-semibold tracking-[0.07em] uppercase"
                  >
                    <span>Open in Mail Client</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:translate-x-0.5" />
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="parchment-button px-4 py-2.5 font-mono text-[11px] font-semibold tracking-[0.07em] uppercase"
                  >
                    Write Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4 p-5 sm:p-6"
              >
                {Object.keys(errors).length > 0 && (
                  <div
                    role="alert"
                    className="rounded-[8px] border-2 border-[#241418] bg-[#CD7F64]/35 px-4 py-3 text-[13px] text-[#241418]"
                  >
                    <span className="font-mono text-[11px] font-bold tracking-[0.06em] uppercase">
                      [ Please Check Fields ]
                    </span>{" "}
                    Resolve the highlighted inputs below before sending.
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="dispatch-name"
                      className="block font-mono text-[11px] font-semibold tracking-[0.07em] text-[#241418] uppercase"
                    >
                      Your Name / Team
                    </label>
                    <input
                      ref={nameInputRef}
                      id="dispatch-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="Alex Rivera, Engineering Lead"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "dispatch-name-error" : undefined}
                      className="mt-1.5 w-full rounded-[8px] border-2 border-[#241418] bg-[#FBF2DE] px-3 py-2 text-[14px] text-[#241418] placeholder:text-[#4E3335]"
                    />
                    {errors.name && (
                      <p
                        id="dispatch-name-error"
                        className="mt-1 font-mono text-[11px] font-medium text-[#241418]"
                      >
                        — {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="dispatch-email"
                      className="block font-mono text-[11px] font-semibold tracking-[0.07em] text-[#241418] uppercase"
                    >
                      Return Email
                    </label>
                    <input
                      ref={emailInputRef}
                      id="dispatch-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="alex@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "dispatch-email-error" : undefined}
                      className="mt-1.5 w-full rounded-[8px] border-2 border-[#241418] bg-[#FBF2DE] px-3 py-2 text-[14px] text-[#241418] placeholder:text-[#4E3335]"
                    />
                    {errors.email && (
                      <p
                        id="dispatch-email-error"
                        className="mt-1 font-mono text-[11px] font-medium text-[#241418]"
                      >
                        — {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <fieldset>
                  <legend className="block font-mono text-[11px] font-semibold tracking-[0.07em] text-[#241418] uppercase">
                    Topic
                  </legend>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {TOPICS.map((item) => {
                      const selected = topic === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          aria-pressed={selected}
                          className={`rounded-[8px] border-2 border-[#241418] px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[0.04em] transition-colors ${
                            selected
                              ? "bg-[#FAA85F] text-[#241418]"
                              : "bg-[#F3E4C6] text-[#241418] hover:bg-[#CD7F64]/30"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="dispatch-message"
                    className="block font-mono text-[11px] font-semibold tracking-[0.07em] text-[#241418] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    ref={messageInputRef}
                    id="dispatch-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Share role scope, project details, or timeline..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "dispatch-message-error" : undefined}
                    className="mt-1.5 w-full resize-y rounded-[8px] border-2 border-[#241418] bg-[#FBF2DE] px-3 py-2 text-[14px] leading-relaxed text-[#241418] placeholder:text-[#4E3335]"
                  />
                  {errors.message && (
                    <p
                      id="dispatch-message-error"
                      className="mt-1 font-mono text-[11px] font-medium text-[#241418]"
                    >
                      — {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 border-t-2 border-[#241418]/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-[44ch] text-[12px] leading-snug text-[#4E3335]">
                    {CONTACT_CONFIG.responseNote}
                  </p>
                  <button
                    type="submit"
                    className="gold-button group inline-flex shrink-0 items-center justify-center gap-2 px-5 py-2.5 font-mono text-[11.5px] font-semibold tracking-[0.08em] uppercase"
                  >
                    <span>Send Message</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:translate-x-0.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <footer className="border-t-2 border-[#241418] bg-[#241418] text-[#FBF2DE]">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-3 px-5 py-4 text-[12px] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <div className="font-mono text-[11px] tracking-[0.06em] text-[#FAA85F] uppercase">
            {PORTFOLIO_PROFILE.brandName} · {PORTFOLIO_PROFILE.roleTitle}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[12px] text-[#FBF2DE]/85">
              {PORTFOLIO_PROFILE.editableProfileNotice}
            </span>
            <a
              href="#hero"
              className="focus-light editorial-link inline-flex shrink-0 items-center gap-1 font-mono text-[11px] tracking-[0.07em] text-[#FBF2DE] uppercase"
            >
              <span>Back to Top</span>
              <ArrowUpIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
