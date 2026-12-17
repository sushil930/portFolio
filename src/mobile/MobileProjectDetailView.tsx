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
  Tab,
  TabList,
  Text,
  VStack,
} from '@astryxdesign/core';
import { ACTIVE_PROJECTS, formatCommitDate } from '../data/projects';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitCommitIcon,
  StarIcon,
} from '../components/Icons';

interface MobileProjectDetailViewProps {
  projectId: string;
}

type DetailTab = 'readme' | 'details';

export function MobileProjectDetailView({
  projectId,
}: MobileProjectDetailViewProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('readme');
  const [copiedUrl, setCopiedUrl] = useState(false);

  const projects = ACTIVE_PROJECTS;
  const currentIndex = projects.findIndex((p) => p.id === projectId);
  const project = currentIndex >= 0 ? projects[currentIndex] : undefined;

  if (!project) {
    return (
      <Card padding={5}>
        <VStack gap={3} align="start">
          <Text type="supporting" color="secondary">
            Case study
          </Text>
          <Heading level={1}>Project not found</Heading>
          <Text type="body" color="secondary">
            No synced repository matches &ldquo;{projectId}&rdquo;.
          </Text>
          <HStack gap={2} width="100%">
            <Button
              label="Browse projects"
              variant="primary"
              width="100%"
              icon={<ArrowLeftIcon className="h-4 w-4" />}
              href="/projects"
            />
            <Button label="Home" variant="secondary" width="100%" href="/" />
          </HStack>
        </VStack>
      </Card>
    );
  }

  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(project.repoUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      setCopiedUrl(false);
    }
  };

  const readmeGithubUrl = `${project.repoUrl}/blob/${encodeURIComponent(
    project.defaultBranch || 'main'
  )}/README.md`;

  const hasSecondaryLink =
    Boolean(project.liveUrl) || project.paperUrl !== project.repoUrl;

  return (
    <VStack gap={4}>
      {/* Breadcrumb + Index Counter */}
      <HStack justify="between" align="center" gap={2}>
        <Button
          label="All projects"
          variant="ghost"
          size="sm"
          icon={<ArrowLeftIcon className="h-4 w-4" />}
          href="/projects"
        />
        <Text type="code" color="secondary" hasTabularNumbers>
          {String(currentIndex + 1).padStart(2, '0')} /{' '}
          {String(projects.length).padStart(2, '0')}
        </Text>
      </HStack>

      {/* Project Title & Metadata Header */}
      <VStack gap={2}>
        <HStack gap={2} align="center" wrap="wrap">
          <Badge variant="neutral" label={project.statusTag} />
          <Text type="supporting" color="secondary" hasTabularNumbers>
            {project.year}
          </Text>
          {typeof project.stars === 'number' && (
            <Badge
              variant="neutral"
              icon={<StarIcon className="h-3 w-3" />}
              label={`${project.stars} stars`}
            />
          )}
        </HStack>

        <Heading level={1}>{project.title}</Heading>
        <Text type="code" color="secondary">
          {project.subtitle}
        </Text>

        {project.summary && project.summary !== project.subtitle && (
          <Text type="body" color="secondary">
            {project.summary}
          </Text>
        )}
      </VStack>

      {/* Actions */}
      <VStack gap={2}>
        <Button
          label="Open GitHub repository"
          variant="primary"
          size="lg"
          width="100%"
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          endContent={<ArrowUpRightIcon className="h-4 w-4" />}
        />

        {hasSecondaryLink ? (
          <div className="ink-mobile-metrics-grid">
            <Button
              label={project.liveUrl ? 'Live demo' : 'Benchmarks'}
              variant="secondary"
              width="100%"
              href={project.liveUrl || project.paperUrl}
              target="_blank"
              rel="noreferrer"
              endContent={<ArrowUpRightIcon className="h-4 w-4" />}
            />
            <Button
              label={copiedUrl ? 'Copied' : 'Copy URL'}
              variant="secondary"
              width="100%"
              icon={
                copiedUrl ? (
                  <CheckIcon className="h-4 w-4" />
                ) : (
                  <CopyIcon className="h-4 w-4" />
                )
              }
              onClick={handleCopyUrl}
            />
          </div>
        ) : (
          <Button
            label={copiedUrl ? 'Copied' : 'Copy URL'}
            variant="secondary"
            width="100%"
            icon={
              copiedUrl ? (
                <CheckIcon className="h-4 w-4" />
              ) : (
                <CopyIcon className="h-4 w-4" />
              )
            }
            onClick={handleCopyUrl}
          />
        )}
      </VStack>

      {/* Tabs: README vs Details */}
      <TabList
        role="tablist"
        aria-label="Project details sections"
        layout="fill"
        hasDivider
        value={activeTab}
        onChange={(v) => setActiveTab(v as DetailTab)}
      >
        <Tab value="readme" label="README.md" panelId="mobile-panel-readme" />
        <Tab
          value="details"
          label="Details & commits"
          panelId="mobile-panel-details"
        />
      </TabList>

      {activeTab === 'readme' && (
        <Card id="mobile-panel-readme" role="tabpanel" padding={4}>
          <VStack gap={3}>
            <HStack justify="between" align="center" gap={2}>
              <Text type="code" weight="medium">
                README.md
              </Text>
              <Button
                label="View on GitHub"
                variant="ghost"
                size="sm"
                href={readmeGithubUrl}
                target="_blank"
                rel="noreferrer"
                endContent={<ArrowUpRightIcon className="h-3.5 w-3.5" />}
              />
            </HStack>

            <Divider variant="subtle" />

            <div className="ink-mobile-readme">
              {project.readme ? (
                <MarkdownRenderer
                  markdown={project.readme}
                  repoFullName={project.fileName}
                  defaultBranch={project.defaultBranch}
                />
              ) : (
                <VStack gap={3} align="start">
                  <Text type="label">README.md not synced yet</Text>
                  <Text type="supporting" color="secondary">
                    Run <code className="ink-mobile-code">npm run sync:github</code>{' '}
                    to fetch this repository&apos;s README from GitHub.
                  </Text>
                </VStack>
              )}
            </div>
          </VStack>
        </Card>
      )}

      {activeTab === 'details' && (
        <VStack id="mobile-panel-details" role="tabpanel" gap={4}>
          {/* Key Metrics */}
          <Card padding={4}>
            <VStack gap={3}>
              <Text type="label">Key metrics</Text>
              <div className="ink-mobile-metrics-grid">
                {project.metrics.map((m) => (
                  <VStack key={m.label} gap={0.5}>
                    <Text type="supporting" color="secondary">
                      {m.label}
                    </Text>
                    <Text type="large" weight="semibold" hasTabularNumbers>
                      {m.value}
                    </Text>
                  </VStack>
                ))}
              </div>
            </VStack>
          </Card>

          {/* Latest Commit */}
          {project.latestCommit && (
            <Card padding={4}>
              <VStack gap={3}>
                <HStack justify="between" align="center" gap={2}>
                  <HStack gap={1.5} align="center">
                    <GitCommitIcon className="h-4 w-4" />
                    <Text type="label">Latest commit</Text>
                  </HStack>
                  <Text type="code" color="secondary" hasTabularNumbers>
                    {formatCommitDate(project.latestCommit.date)}
                  </Text>
                </HStack>

                <HStack gap={2} align="center">
                  <Badge
                    variant="info"
                    label={project.latestCommit.shortSha}
                  />
                  <Text type="supporting" color="secondary">
                    by {project.latestCommit.author}
                  </Text>
                </HStack>

                <Text type="body">{project.latestCommit.message}</Text>

                <Button
                  label="Inspect commit on GitHub"
                  variant="secondary"
                  size="md"
                  width="100%"
                  href={project.latestCommit.url}
                  target="_blank"
                  rel="noreferrer"
                  endContent={<ArrowUpRightIcon className="h-4 w-4" />}
                />
              </VStack>
            </Card>
          )}

          {/* Repository Metadata */}
          <Card padding={0}>
            <List hasDividers density="compact" edge="outset">
              <ListItem
                label="Repository"
                description={
                  <Text type="code" color="secondary">
                    {project.fileName}
                  </Text>
                }
              />
              {project.defaultBranch && (
                <ListItem
                  label="Default branch"
                  endContent={
                    <Text type="code" color="secondary">
                      {project.defaultBranch}
                    </Text>
                  }
                />
              )}
              <ListItem
                label="Year"
                endContent={
                  <Text type="code" color="secondary" hasTabularNumbers>
                    {project.year}
                  </Text>
                }
              />
              <ListItem
                label="Role"
                endContent={
                  <Text type="supporting" color="secondary">
                    {project.role}
                  </Text>
                }
              />
            </List>
          </Card>

          {/* Stack Badges */}
          <Card padding={4}>
            <VStack gap={3}>
              <Text type="label">Technology stack</Text>
              <div className="ink-mobile-pill-row">
                {project.stack.map((tech) => (
                  <Badge key={tech} variant="neutral" label={tech} />
                ))}
              </div>
            </VStack>
          </Card>
        </VStack>
      )}

      {/* Adjacent Projects */}
      <div className="ink-mobile-metrics-grid">
        <Button
          label={prevProject.title}
          variant="secondary"
          width="100%"
          icon={<ArrowLeftIcon className="h-4 w-4" />}
          href={`/projects/${encodeURIComponent(prevProject.id)}`}
        />
        <Button
          label={nextProject.title}
          variant="secondary"
          width="100%"
          endContent={<ArrowRightIcon className="h-4 w-4" />}
          href={`/projects/${encodeURIComponent(nextProject.id)}`}
        />
      </div>
    </VStack>
  );
}
