import { useState } from 'react';
import {
  Badge,
  Button,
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
      <section className="ink-console-panel">
        <div className="ink-console-cell">
          <VStack gap={3} align="start">
            <Heading level={1}>Project not found</Heading>
            <Text type="body" color="secondary">
              No synced repository matches &ldquo;{projectId}&rdquo;.
            </Text>
            <div className="ink-console-actions-equal" style={{ width: '100%' }}>
              <Button
                label="Repositories"
                variant="primary"
                width="100%"
                icon={<ArrowLeftIcon className="h-4 w-4" />}
                href="/projects"
              />
              <Button label="Home" variant="secondary" width="100%" href="/" />
            </div>
          </VStack>
        </div>
      </section>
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
    <VStack gap={5}>
      {/* Breadcrumb + Index Counter */}
      <HStack justify="between" align="center" gap={2}>
        <Button
          label="Repositories"
          variant="ghost"
          size="sm"
          icon={<ArrowLeftIcon className="h-4 w-4" />}
          href="/projects"
        />
        <span className="ink-console-measured">
          {String(currentIndex + 1).padStart(2, '0')} /{' '}
          {String(projects.length).padStart(2, '0')}
        </span>
      </HStack>

      {/* Project Title & Metadata Header */}
      <VStack gap={2}>
        <Heading level={1}>{project.title}</Heading>

        <HStack gap={2} align="center" wrap="wrap">
          <span className="ink-console-status-chip">{project.statusTag}</span>
          <Text type="code" color="secondary">
            {project.fileName}
          </Text>
          <Text type="supporting" color="secondary" hasTabularNumbers>
            {project.year}
          </Text>
          {typeof project.stars === 'number' && project.stars > 0 && (
            <HStack gap={1} align="center">
              <StarIcon className="h-4 w-4 shrink-0" />
              <Text type="supporting" color="secondary" hasTabularNumbers>
                {project.stars} stars
              </Text>
            </HStack>
          )}
        </HStack>

        {project.summary && project.summary !== project.subtitle && (
          <Text type="body" color="secondary">
            {project.summary}
          </Text>
        )}
      </VStack>

      {/* Actions */}
      <VStack gap={2}>
        <Button
          label="Open on GitHub"
          variant="primary"
          size="lg"
          width="100%"
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          endContent={<ArrowUpRightIcon className="h-4 w-4" />}
        />

        {hasSecondaryLink ? (
          <div className="ink-console-actions-equal">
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
              label={copiedUrl ? 'Copied' : 'Copy link'}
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
            label={copiedUrl ? 'Copied' : 'Copy link'}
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

      {/* Tabs: Documentation vs Metrics & Commits */}
      <TabList
        role="tablist"
        aria-label="Repository documentation and commit record"
        layout="fill"
        hasDivider
        value={activeTab}
        onChange={(v) => setActiveTab(v as DetailTab)}
      >
        <Tab
          value="readme"
          label="Documentation"
          panelId="mobile-panel-readme"
        />
        <Tab
          value="details"
          label="Metrics and commits"
          panelId="mobile-panel-details"
        />
      </TabList>

      {activeTab === 'readme' && (
        <section
          id="mobile-panel-readme"
          role="tabpanel"
          className="ink-console-panel"
        >
          <div className="ink-console-panel-head">
            <Text type="code" weight="medium">
              README.md
            </Text>
            <Button
              label="Source"
              variant="ghost"
              size="sm"
              href={readmeGithubUrl}
              target="_blank"
              rel="noreferrer"
              endContent={<ArrowUpRightIcon className="h-3.5 w-3.5" />}
            />
          </div>

          <div className="ink-mobile-readme">
            {project.readme ? (
              <MarkdownRenderer
                markdown={project.readme}
                repoFullName={project.fileName}
                defaultBranch={project.defaultBranch}
              />
            ) : (
              <VStack gap={2} align="start">
                <Text type="label">README.md not synced yet</Text>
                <Text type="supporting" color="secondary">
                  Run <code>npm run sync:github</code> to fetch this
                  repository&apos;s README.
                </Text>
              </VStack>
            )}
          </div>
        </section>
      )}

      {activeTab === 'details' && (
        <VStack id="mobile-panel-details" role="tabpanel" gap={4}>
          {/* Key Metrics Grid */}
          <section className="ink-console-panel">
            <div className="ink-console-panel-head">
              <Text type="label">Key metrics</Text>
            </div>
            <div className="ink-console-grid-2">
              {project.metrics.map((m) => (
                <div key={m.label} className="ink-console-cell">
                  <VStack gap={0.5}>
                    <Text type="supporting" color="secondary">
                      {m.label}
                    </Text>
                    <Text type="large" weight="medium" hasTabularNumbers>
                      {m.value}
                    </Text>
                  </VStack>
                </div>
              ))}
            </div>
          </section>

          {/* Latest Commit */}
          {project.latestCommit && (
            <section className="ink-console-panel">
              <div className="ink-console-panel-head">
                <HStack gap={1.5} align="center">
                  <GitCommitIcon className="h-4 w-4" />
                  <Text type="label">Latest commit</Text>
                </HStack>
                <span className="ink-console-measured">
                  {formatCommitDate(project.latestCommit.date)}
                </span>
              </div>

              <div className="ink-console-cell">
                <VStack gap={3}>
                  <HStack gap={2} align="center">
                    <span className="ink-console-sha">
                      {project.latestCommit.shortSha}
                    </span>
                    <Text type="supporting" color="secondary">
                      {project.latestCommit.author}
                    </Text>
                  </HStack>

                  <Text type="body">{project.latestCommit.message}</Text>

                  <Button
                    label="Inspect commit"
                    variant="secondary"
                    size="md"
                    width="100%"
                    href={project.latestCommit.url}
                    target="_blank"
                    rel="noreferrer"
                    endContent={<ArrowUpRightIcon className="h-4 w-4" />}
                  />
                </VStack>
              </div>
            </section>
          )}

          {/* Repository Metadata */}
          <section className="ink-console-panel">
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
                  label="Branch"
                  endContent={
                    <span className="ink-console-measured">
                      {project.defaultBranch}
                    </span>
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
          </section>

          {/* Stack Badges */}
          <section className="ink-console-panel">
            <div className="ink-console-panel-head">
              <Text type="label">Technology stack</Text>
            </div>
            <div className="ink-console-cell">
              <div className="ink-mobile-pill-row">
                {project.stack.map((tech) => (
                  <Badge key={tech} variant="neutral" label={tech} />
                ))}
              </div>
            </div>
          </section>
        </VStack>
      )}

      {/* Adjacent Repositories Navigation */}
      <nav aria-label="Adjacent repositories" className="ink-console-panel">
        <div className="ink-console-grid-2">
          <div className="ink-console-cell">
            <VStack gap={2}>
              <Button
                label="Previous"
                variant="secondary"
                size="sm"
                width="100%"
                icon={<ArrowLeftIcon className="h-4 w-4" />}
                href={`/projects/${encodeURIComponent(prevProject.id)}`}
              />
              <Text type="supporting" color="secondary" maxLines={2}>
                {prevProject.title}
              </Text>
            </VStack>
          </div>

          <div className="ink-console-cell">
            <VStack gap={2}>
              <Button
                label="Next"
                variant="secondary"
                size="sm"
                width="100%"
                endContent={<ArrowRightIcon className="h-4 w-4" />}
                href={`/projects/${encodeURIComponent(nextProject.id)}`}
              />
              <Text type="supporting" color="secondary" maxLines={2}>
                {nextProject.title}
              </Text>
            </VStack>
          </div>
        </div>
      </nav>
    </VStack>
  );
}
