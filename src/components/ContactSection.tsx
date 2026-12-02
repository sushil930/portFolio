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
  | "Staff / Senior Role"
  | "Architecture Advisory"
  | "Technical Inquiry";

const TOPICS: InquiryTopic[] = [
  "Staff / Senior Role",
  "Architecture Advisory",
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
  const [topic, setTopic] = useState<InquiryTopic>("Staff / Senior Role");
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

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (receipt) {
      receiptHeadingRef.current?.focus();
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
        "Include a brief note (at least 12 characters) describing the role or inquiry.";
    }
    return next;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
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
      refId: `DK-2026-${code}`,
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
      className="mx-auto max-w-[1360px] px-5 pb-14 sm:px-8 lg:px-12 lg:pb-16"
    >
      <div className="border-t-2 border-[#0D0D0D] pt-4">
        <div className="ink-embedded mb-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="contact-heading"
            className="text-[1.125rem] font-semibold tracking-[0.04em] text-[#0D0D0D] uppercase"
          >
            06 — CONTACT &amp; DISPATCH
          </h2>
          <p className="font-mono text-[11px] tracking-[0.06em] text-[#363634] uppercase">
            {CONTACT_CONFIG.location}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[#0D0D0D] bg-[#0D0D0D]/[0.045] p-5">
              <h3 className="ink-embedded font-display text-[1.28rem] leading-snug font-semibold text-[#0D0D0D]">
                {CONTACT_CONFIG.availability}
              </h3>

              <div className="mt-4 border-t border-[#0D0D0D]/25 pt-4">
                <div className="ink-embedded font-mono text-[11px] tracking-[0.08em] text-[#363634] uppercase">
                  DIRECT ELECTRONIC POST
                </div>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="ink-embedded editorial-link font-mono text-[13.5px] font-medium text-[#0D0D0D]"
                  >
                    {CONTACT_CONFIG.email}
                  </a>
                  <button
                    type="button"
                    data-no-print
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className="paper-button inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] tracking-[0.07em] uppercase"
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="ink-embedded border-y border-[#0D0D0D]">
              <ul className="divide-y divide-[#0D0D0D]/25">
                {CONTACT_CONFIG.links.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group -mx-2 flex items-center justify-between px-2 py-3 transition-colors duration-150 hover:bg-[#0D0D0D]/[0.05]"
                    >
                      <div>
                        <div className="text-[14px] font-medium text-[#0D0D0D]">
                          {item.label}
                        </div>
                        <div className="font-mono text-[11.5px] text-[#363634]">
                          {item.handle}
                        </div>
                      </div>
                      <ArrowUpRightIcon className="h-4 w-4 text-[#0D0D0D] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              data-no-print
              onClick={() => window.print()}
              className="paper-button inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.08em] uppercase"
            >
              <PrinterIcon className="h-4 w-4" />
              <span>Print / Save Broadsheet Resume PDF</span>
            </button>
          </div>

          <div
            data-no-print
            className="border border-[#0D0D0D] bg-transparent lg:col-span-7"
          >
            <div className="ink-embedded flex items-center justify-between border-b border-[#0D0D0D] bg-[#0D0D0D]/[0.075] px-5 py-2.5">
              <span className="text-[11px] font-semibold tracking-[0.1em] text-[#0D0D0D] uppercase">
                TELEGRAPH INQUIRY DISPATCH
              </span>
              <span className="font-mono text-[11px] text-[#363634]">
                NO. 04-C
              </span>
            </div>

            {receipt ? (
              <div
                className="receipt-enter p-6"
                role="status"
                aria-live="polite"
              >
                <div className="inline-block border-2 border-[#0D0D0D] bg-[#0D0D0D] px-3 py-1 font-mono text-[11px] font-medium tracking-[0.1em] text-[#E6E6E6] uppercase">
                  DISPATCH RECORDED · REF {receipt.refId}
                </div>

                <h3
                  id="dispatch-receipt-heading"
                  ref={receiptHeadingRef}
                  tabIndex={-1}
                  className="ink-embedded mt-4 font-display text-[1.45rem] font-semibold text-[#0D0D0D] focus:outline-none"
                >
                  Ready to transmit to {PORTFOLIO_PROFILE.developerName}.
                </h3>
                <p className="ink-embedded mt-2 text-[14px] leading-relaxed text-[#1B1B1A]">
                  {CONTACT_CONFIG.responseNote}
                </p>

                <dl className="ink-embedded mt-5 grid grid-cols-1 gap-3 border border-[#0D0D0D] bg-[#0D0D0D]/[0.045] p-4 text-[13px] sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[11px] tracking-[0.08em] text-[#363634] uppercase">
                      From
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#0D0D0D]">
                      {receipt.sender} ({receipt.email})
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] tracking-[0.08em] text-[#363634] uppercase">
                      Classification
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#0D0D0D]">
                      {receipt.topic}
                    </dd>
                  </div>
                  <div className="sm:col-span-2 sm:border-t sm:border-[#0D0D0D]/25 sm:pt-3">
                    <dt className="font-mono text-[11px] tracking-[0.08em] text-[#363634] uppercase">
                      Message Body
                    </dt>
                    <dd className="mt-1 whitespace-pre-wrap text-[#0D0D0D]">
                      {receipt.message}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="ink-button inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[11px] font-semibold tracking-[0.08em] uppercase"
                  >
                    <span>Open in Mail Client</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="paper-button px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.08em] uppercase"
                  >
                    Compose New Dispatch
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
                    className="ink-embedded border-2 border-[#0D0D0D] bg-[#0D0D0D]/[0.075] px-4 py-3 text-[13px] text-[#0D0D0D]"
                  >
                    <span className="font-mono text-[11px] font-semibold tracking-[0.08em] uppercase">
                      [ CORRECTION REQUIRED ]
                    </span>{" "}
                    Please resolve the highlighted fields below before sending.
                  </div>
                )}

                <div className="ink-embedded grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="dispatch-name"
                      className="block font-mono text-[11px] font-medium tracking-[0.08em] text-[#0D0D0D] uppercase"
                    >
                      Sender Name / Team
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
                      placeholder="Alex Rivera, VP Engineering"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 w-full border border-[#0D0D0D] bg-[#0D0D0D]/[0.025] px-3 py-2 text-[14px] text-[#0D0D0D] placeholder:text-[#363634]"
                    />
                    {errors.name && (
                      <p className="mt-1 font-mono text-[11px] text-[#0D0D0D]">
                        — {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="dispatch-email"
                      className="block font-mono text-[11px] font-medium tracking-[0.08em] text-[#0D0D0D] uppercase"
                    >
                      Return Email
                    </label>
                    <input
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
                      placeholder="alex@company.example"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 w-full border border-[#0D0D0D] bg-[#0D0D0D]/[0.025] px-3 py-2 text-[14px] text-[#0D0D0D] placeholder:text-[#363634]"
                    />
                    {errors.email && (
                      <p className="mt-1 font-mono text-[11px] text-[#0D0D0D]">
                        — {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <fieldset>
                  <legend className="ink-embedded block font-mono text-[11px] font-medium tracking-[0.08em] text-[#0D0D0D] uppercase">
                    Inquiry Subject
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
                          className={`border border-[#0D0D0D] px-3 py-1.5 font-mono text-[11px] tracking-[0.05em] transition-colors ${
                            selected
                              ? "bg-[#0D0D0D] text-[#E6E6E6]"
                              : "ink-embedded bg-transparent text-[#0D0D0D] hover:bg-[#0D0D0D]/[0.075]"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="ink-embedded">
                  <label
                    htmlFor="dispatch-message"
                    className="block font-mono text-[11px] font-medium tracking-[0.08em] text-[#0D0D0D] uppercase"
                  >
                    Brief / Role Specification
                  </label>
                  <textarea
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
                    placeholder="Share role scope, AI systems stack, or timeline..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 w-full resize-y border border-[#0D0D0D] bg-[#0D0D0D]/[0.025] px-3 py-2 text-[14px] leading-relaxed text-[#0D0D0D] placeholder:text-[#363634]"
                  />
                  {errors.message && (
                    <p className="mt-1 font-mono text-[11px] text-[#0D0D0D]">
                      — {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 border-t border-[#0D0D0D]/25 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="ink-embedded max-w-[44ch] text-[12px] leading-snug text-[#363634]">
                    {CONTACT_CONFIG.responseNote}
                  </p>
                  <button
                    type="submit"
                    className="ink-button inline-flex shrink-0 items-center justify-center gap-2 px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase"
                  >
                    <span>Transmit Dispatch</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <footer className="ink-embedded mt-12 border-t-2 border-b border-[#0D0D0D] py-4">
        <div className="flex flex-col gap-3 text-[12px] text-[#1B1B1A] sm:flex-row sm:items-center sm:justify-between">
          <div className="font-mono text-[11px] tracking-[0.06em] text-[#0D0D0D] uppercase">
            {PORTFOLIO_PROFILE.mastheadBrand} / {PORTFOLIO_PROFILE.mastheadPublication} · PRINTED IN BLACK INK ONLY
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[12px] text-[#363634]">
              {PORTFOLIO_PROFILE.sampleNotice}
            </span>
            <a
              href="#hero"
              className="editorial-link inline-flex shrink-0 items-center gap-1 font-mono text-[11px] tracking-[0.08em] text-[#0D0D0D] uppercase"
            >
              <span>Back to Masthead</span>
              <ArrowUpIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
