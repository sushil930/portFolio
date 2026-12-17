import { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  Divider,
  Heading,
  HStack,
  List,
  ListItem,
  StatusDot,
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
    if (!trimmed) return 'Enter your name or organization handle.';
    if (trimmed.length < 2) return 'Name must be at least 2 characters.';
  }
  if (field === 'email') {
    if (!trimmed) return 'Enter a reply email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Enter a valid email address (e.g. name@domain.com).';
    }
  }
  if (field === 'message') {
    if (!trimmed) return 'Describe your AI system, role, or inquiry.';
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
  const [formSent, setFormSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleFieldChange = (field: keyof ContactErrors, val: string) => {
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
      setFormSent(false);
      return;
    }

    setFormSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <VStack gap={5}>
      {/* Header */}
      <VStack gap={2}>
        <HStack gap={2} align="center">
          <StatusDot
            variant="success"
            label={brand.availability}
            isPulsing={false}
          />
          <Text type="supporting" color="secondary">
            {brand.availability} · {brand.location}
          </Text>
        </HStack>

        <Heading level={1}>Start a conversation</Heading>
        <Text type="body" color="secondary">
          Open to principal AI engineering roles, inference architecture
          advisory, and ambitious multimodal systems work.
        </Text>
      </VStack>

      {/* Direct Channels */}
      <Card padding={0}>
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
            label="X / Twitter"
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
      </Card>

      <Divider variant="subtle" />

      {/* Inquiry Form */}
      <Card padding={4}>
        <form onSubmit={handleSubmit} noValidate>
          <VStack gap={4}>
            <VStack gap={0.5}>
              <Heading level={2}>Send a message</Heading>
              <Text type="supporting" color="secondary">
                Validates locally in your browser before sending.
              </Text>
            </VStack>

            {formSent && (
              <Card variant="green" padding={3}>
                <VStack gap={1}>
                  <Text type="label">Message recorded locally</Text>
                  <Text type="supporting" color="secondary">
                    For a direct reply, email{' '}
                    <a
                      href={`mailto:${brand.email}`}
                      style={{ color: 'var(--color-text-primary)', textDecoration: 'underline' }}
                    >
                      {brand.email}
                    </a>
                    .
                  </Text>
                </VStack>
              </Card>
            )}

            <TextInput
              label="Name"
              isRequired
              value={name}
              onChange={(val) => handleFieldChange('name', val)}
              placeholder="Ada Lovelace"
              status={
                errors.name
                  ? { type: 'error', message: errors.name }
                  : undefined
              }
              enterKeyHint="next"
              width="100%"
            />

            <TextInput
              type="email"
              label="Email"
              isRequired
              value={email}
              onChange={(val) => handleFieldChange('email', val)}
              placeholder="ada@analytical.org"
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
              label="Project scope or message"
              isRequired
              rows={4}
              value={message}
              onChange={(val) => handleFieldChange('message', val)}
              placeholder="Share latency goals, runtime constraints, or contract timeline..."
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
              label="Send message"
            />
          </VStack>
        </form>
      </Card>
    </VStack>
  );
}
