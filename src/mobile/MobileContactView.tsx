import { useState } from 'react';
import {
  Badge,
  Button,
  Heading,
  HStack,
  List,
  ListItem,
  Text,
  TextArea,
  TextInput,
  VStack,
} from '@astryxdesign/core';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from '../components/Icons';

interface ContactErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validateContactField(
  field: keyof ContactErrors,
  value: string
): string | undefined {
  const trimmed = value.trim();
  if (field === 'name') {
    if (!trimmed) return 'Enter your name or handle.';
    if (trimmed.length < 2) return 'Name must be at least 2 characters.';
  }
  if (field === 'email') {
    if (!trimmed) return 'Enter a reply email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Enter a valid email address (for example, name@domain.com).';
    }
  }
  if (field === 'message') {
    if (!trimmed) return 'Describe your system, role, or inquiry.';
    if (trimmed.length < 12) {
      return 'Add at least 12 characters of context.';
    }
  }
  return undefined;
}

export function MobileContactView() {
  const { brand } = PORTFOLIO_CONFIG;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [validatedDraft, setValidatedDraft] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleFieldChange = (field: keyof ContactErrors, val: string) => {
    setValidatedDraft(null);
    if (field === 'name') setName(val);
    if (field === 'email') setEmail(val);
    if (field === 'message') setMessage(val);

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateContactField(field, val),
      }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(brand.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: ContactErrors = {
      name: validateContactField('name', name),
      email: validateContactField('email', email),
      message: validateContactField('message', message),
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      setValidatedDraft(null);
      const firstInvalid = nextErrors.name
        ? 'mobile-contact-name'
        : nextErrors.email
        ? 'mobile-contact-email'
        : 'mobile-contact-message';
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setValidatedDraft({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
  };

  const mailtoHref = validatedDraft
    ? `mailto:${brand.email}?subject=${encodeURIComponent(
        `Portfolio inquiry from ${validatedDraft.name}`
      )}&body=${encodeURIComponent(
        `From: ${validatedDraft.name} (${validatedDraft.email})\n\n${validatedDraft.message}`
      )}`
    : `mailto:${brand.email}`;

  return (
    <VStack gap={6}>
      {/* Header */}
      <VStack gap={2}>
        <Heading level={1}>Contact</Heading>
        <Text type="body" color="secondary">
          Open to principal AI engineering roles, inference architecture
          advisory, and systems contracts.
        </Text>
        <HStack justify="between" align="center" gap={2} wrap="wrap">
          <Text type="supporting" color="secondary">
            {brand.location}
          </Text>
          <span className="ink-console-status-chip">
            Selective contracts, Q1 to Q2
          </span>
        </HStack>
      </VStack>

      {/* Direct Channels */}
      <section aria-label="Direct channels" className="ink-console-panel">
        <List hasDividers density="balanced" edge="outset">
          <ListItem
            label="Direct email"
            description={brand.email}
            onClick={handleCopyEmail}
            endContent={
              <Badge
                variant={copiedEmail ? 'success' : 'neutral'}
                icon={
                  copiedEmail ? (
                    <CheckIcon className="h-3 w-3" />
                  ) : (
                    <CopyIcon className="h-3 w-3" />
                  )
                }
                label={copiedEmail ? 'Copied' : 'Copy'}
              />
            }
          />
          <ListItem
            label="GitHub"
            description={brand.github}
            href={brand.github}
            target="_blank"
            rel="noreferrer"
            endContent={<ArrowUpRightIcon className="h-4 w-4" />}
          />
          <ListItem
            label="X"
            description={brand.xHandle}
            href={brand.xHandle}
            target="_blank"
            rel="noreferrer"
            endContent={<ArrowUpRightIcon className="h-4 w-4" />}
          />
          <ListItem
            label="Hugging Face"
            description={brand.huggingface}
            href={brand.huggingface}
            target="_blank"
            rel="noreferrer"
            endContent={<ArrowUpRightIcon className="h-4 w-4" />}
          />
        </List>
      </section>

      {/* Inquiry Form */}
      <section aria-label="Prepare an inquiry" className="ink-console-panel">
        <div className="ink-console-panel-head">
          <Heading level={2}>
            Prepare a note
          </Heading>
          <span className="ink-console-status-chip">Local validation</span>
        </div>

        <div className="ink-console-cell">
          <form onSubmit={handleSubmit} data-endpoint="" noValidate>
            <VStack gap={4}>
              {validatedDraft && (
                <div
                  role="status"
                  aria-live="polite"
                  className="ink-console-notice"
                >
                  <Text type="label">Validation passed</Text>
                  <Text type="supporting" color="secondary">
                    This static site has no form endpoint, so nothing was sent.
                    Open your mail client with the validated draft or write to{' '}
                    <a
                      href={`mailto:${brand.email}`}
                      className="ink-console-link"
                    >
                      {brand.email}
                    </a>
                    .
                  </Text>
                  <Button
                    label="Open email client"
                    variant="secondary"
                    size="md"
                    width="100%"
                    href={mailtoHref}
                    endContent={<ArrowUpRightIcon className="h-4 w-4" />}
                  />
                </div>
              )}

              <TextInput
                id="mobile-contact-name"
                htmlName="name"
                autoComplete="name"
                label="Name"
                isRequired
                value={name}
                onChange={(val) => handleFieldChange('name', val)}
                placeholder="Your name"
                status={
                  errors.name
                    ? { type: 'error', message: errors.name }
                    : undefined
                }
                enterKeyHint="next"
                width="100%"
              />

              <TextInput
                id="mobile-contact-email"
                type="email"
                htmlName="email"
                autoComplete="email"
                label="Email"
                isRequired
                value={email}
                onChange={(val) => handleFieldChange('email', val)}
                placeholder="you@domain.com"
                status={
                  errors.email
                    ? { type: 'error', message: errors.email }
                    : undefined
                }
                enterKeyHint="next"
                inputMode="email"
                width="100%"
              />

              <TextArea
                id="mobile-contact-message"
                htmlName="message"
                label="Project scope or message"
                isRequired
                rows={4}
                value={message}
                onChange={(val) => handleFieldChange('message', val)}
                placeholder="Describe latency targets, hardware setup, or role details"
                status={
                  errors.message
                    ? { type: 'error', message: errors.message }
                    : undefined
                }
                width="100%"
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                width="100%"
                label="Validate inquiry"
              />
            </VStack>
          </form>
        </div>
      </section>
    </VStack>
  );
}
