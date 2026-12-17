import { useState } from 'react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { AsciiCanvas } from './AsciiCanvas';
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from './Icons';

interface ContactSectionProps {
  paused: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validateField(
  field: keyof FormErrors,
  value: string
): string | undefined {
  const trimmed = value.trim();
  if (field === 'name') {
    if (!trimmed) return 'Enter your name or organization handle.';
    if (trimmed.length < 2) return 'Name must be at least 2 characters.';
  }
  if (field === 'email') {
    if (!trimmed) return 'Enter a reply email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Enter a valid email format (for example, name@domain.com).';
    }
  }
  if (field === 'message') {
    if (!trimmed) return 'Describe your AI system, role, or inquiry.';
    if (trimmed.length < 12) {
      return 'Add at least 12 characters so I have enough context to reply.';
    }
  }
  return undefined;
}

export function ContactSection({ paused }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleBlur = (field: keyof FormErrors, val: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, val) }));
  };

  const handleChange = (field: keyof FormErrors, val: string) => {
    if (field === 'name') setName(val);
    if (field === 'email') setEmail(val);
    if (field === 'message') setMessage(val);

    // Re-check immediately only if field already displayed an error (clear-on-fix)
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, val) }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {
      name: validateField('name', name),
      email: validateField('email', email),
      message: validateField('message', message),
    };
    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      const firstInvalid = nextErrors.name
        ? 'contact-name'
        : nextErrors.email
        ? 'contact-email'
        : 'contact-message';
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus('sending');
    window.setTimeout(() => {
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
      setTouched({});
    }, 350);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.brand.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 bg-void py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Reaching Hands Bayer Canvas & Direct Channels */}
          <div className="lg:col-span-5 flex flex-col overflow-hidden rounded-[16px] border border-hairline bg-charcoal">
            <div className="relative h-64 sm:h-72 border-b border-hairline bg-void overflow-hidden">
              <AsciiCanvas
                scene="reachingHands"
                mode="bayer"
                paused={paused}
                cellSize={8}
                aspectBias={0.85}
                ariaLabel="Dithered monochrome artwork of hands reaching upward"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8 bg-charcoal">
              <div>
                <p className="text-xs font-medium text-silver">
                  04 · Contact
                </p>
                <h2
                  id="contact-heading"
                  className="mt-2 font-display text-2xl sm:text-[1.75rem] font-medium tracking-[-0.02em] text-ink"
                >
                  Start a conversation
                </h2>
                <p className="mt-2 text-sm text-silver leading-relaxed">
                  Open to principal AI engineering roles, inference architecture
                  advisory, and ambitious multimodal systems work.
                </p>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="unslop-ease flex h-11 w-full items-center justify-between rounded-[8px] border border-hairline bg-void px-3.5 font-mono text-xs text-ink hover:border-hud transition-colors cursor-pointer"
                >
                  <span className="wrap-anywhere">{PORTFOLIO_CONFIG.brand.email}</span>
                  <span className="inline-flex items-center gap-1.5 font-sans text-xs text-silver shrink-0 ml-2">
                    {copiedEmail ? (
                      <>
                        <CheckIcon className="h-4 w-4 text-telemetry" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-4 w-4" />
                        <span>Copy</span>
                      </>
                    )}
                  </span>
                </button>

                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={PORTFOLIO_CONFIG.brand.github}
                    target="_blank"
                    rel="noreferrer"
                    className="unslop-ease inline-flex h-11 items-center justify-center gap-1.5 rounded-[8px] border border-hairline bg-void px-2 text-xs font-medium text-silver hover:border-hud hover:text-ink transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={PORTFOLIO_CONFIG.brand.xHandle}
                    target="_blank"
                    rel="noreferrer"
                    className="unslop-ease inline-flex h-11 items-center justify-center gap-1.5 rounded-[8px] border border-hairline bg-void px-2 text-xs font-medium text-silver hover:border-hud hover:text-ink transition-colors"
                  >
                    <span>X</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={PORTFOLIO_CONFIG.brand.huggingface}
                    target="_blank"
                    rel="noreferrer"
                    className="unslop-ease inline-flex h-11 items-center justify-center gap-1.5 rounded-[8px] border border-hairline bg-void px-2 text-xs font-medium text-silver hover:border-hud hover:text-ink transition-colors"
                  >
                    <span>HF</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 rounded-[16px] border border-hairline bg-charcoal p-5 sm:p-10">
            <div className="mb-6 flex items-center justify-between border-b border-hairline pb-4">
              <span className="text-base font-medium text-ink">
                Send a message
              </span>
              <span className="text-xs text-silver">
                Validates locally
              </span>
            </div>

            {status === 'sent' && (
              <div
                role="status"
                aria-live="polite"
                className="mb-6 rounded-[10px] border border-telemetry/40 bg-void p-4 text-sm text-ink"
              >
                <div className="flex items-center gap-2 font-medium">
                  <CheckIcon className="h-4 w-4 text-telemetry" />
                  <span>Message recorded locally</span>
                </div>
                <p className="mt-1.5 text-sm text-silver">
                  Validation passed and stored in this session. For a direct
                  reply, write to{' '}
                  <a
                    href={`mailto:${PORTFOLIO_CONFIG.brand.email}`}
                    className="underline text-ink hover:text-accent transition-colors"
                  >
                    {PORTFOLIO_CONFIG.brand.email}
                  </a>
                  .
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-ink"
                >
                  Name <span className="text-ash">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  onBlur={(e) => handleBlur('name', e.target.value)}
                  aria-invalid={Boolean(touched.name && errors.name)}
                  aria-describedby={
                    touched.name && errors.name
                      ? 'contact-name-error'
                      : 'contact-name-help'
                  }
                  className="mt-2 block h-11 w-full rounded-[8px] border border-hairline bg-void px-3.5 text-base sm:text-sm text-ink placeholder:text-ash focus:border-accent"
                />
                <p
                  id="contact-name-help"
                  className="mt-1.5 text-xs text-silver"
                >
                  Your name, team, or organization.
                </p>
                {touched.name && errors.name && (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="mt-1.5 text-xs text-danger"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-ink"
                >
                  Email <span className="text-ash">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onBlur={(e) => handleBlur('email', e.target.value)}
                  aria-invalid={Boolean(touched.email && errors.email)}
                  aria-describedby={
                    touched.email && errors.email
                      ? 'contact-email-error'
                      : 'contact-email-help'
                  }
                  className="mt-2 block h-11 w-full rounded-[8px] border border-hairline bg-void px-3.5 text-base sm:text-sm text-ink placeholder:text-ash focus:border-accent"
                />
                <p
                  id="contact-email-help"
                  className="mt-1.5 text-xs text-silver"
                >
                  Used solely to respond to your inquiry.
                </p>
                {touched.email && errors.email && (
                  <p
                    id="contact-email-error"
                    role="alert"
                    className="mt-1.5 text-xs text-danger"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-ink"
                >
                  Project scope <span className="text-ash">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  onBlur={(e) => handleBlur('message', e.target.value)}
                  aria-invalid={Boolean(touched.message && errors.message)}
                  aria-describedby={
                    touched.message && errors.message
                      ? 'contact-message-error'
                      : 'contact-message-help'
                  }
                  className="mt-2 block w-full rounded-[8px] border border-hairline bg-void px-3.5 py-2.5 text-base sm:text-sm text-ink placeholder:text-ash focus:border-accent"
                />
                <p
                  id="contact-message-help"
                  className="mt-1.5 text-xs text-silver"
                >
                  Share system requirements, timeline, or repository links.
                </p>
                {touched.message && errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-danger"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="unslop-ease inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-[8px] bg-ink px-5 text-sm font-medium text-void hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
              >
                <span>
                  {status === 'sending' ? 'Sending...' : 'Send message'}
                </span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6 text-xs text-silver">
          <span>
            {PORTFOLIO_CONFIG.brand.fullName} · {PORTFOLIO_CONFIG.brand.location}
          </span>
          <span className="text-ash">
            React, TypeScript &amp; Canvas 2D
          </span>
          <a
            href="#top"
            className="inline-flex min-h-[40px] items-center px-2 text-silver hover:text-ink transition-colors"
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
