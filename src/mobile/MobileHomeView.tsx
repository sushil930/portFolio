import { useMemo } from 'react';
import {
  Badge,
  Button,
  Card,
  Divider,
  Heading,
  HStack,
  StatusDot,
  Text,
  VStack,
} from '@astryxdesign/core';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { ACTIVE_PROJECTS } from '../data/projects';
import { ArrowRightIcon } from '../components/Icons';
import { MobileProjectList } from './MobileProjectList';
import { computeProjectSummary, sortProjects } from './projectUtils';

export type MobileTabId = 'home' | 'projects' | 'stack' | 'contact';

interface MobileHomeViewProps {
  onSelectTab: (tab: MobileTabId) => void;
}

export function MobileHomeView({ onSelectTab }: MobileHomeViewProps) {
  const summary = useMemo(
    () => computeProjectSummary(ACTIVE_PROJECTS),
    []
  );
  const recentProjects = useMemo(
    () => sortProjects(ACTIVE_PROJECTS, 'recent').slice(0, 4),
    []
  );

  const previewTools = PORTFOLIO_CONFIG.capabilities
    .flatMap((cap) => cap.tools.slice(0, 2))
    .slice(0, 6);

  return (
    <VStack gap={5}>
      {/* Hero */}
      <VStack gap={3}>
        <HStack gap={2} align="center">
          <StatusDot
            variant="success"
            label={PORTFOLIO_CONFIG.brand.availability}
            isPulsing={false}
          />
          <Text type="supporting" color="secondary">
            {PORTFOLIO_CONFIG.brand.availability} · {PORTFOLIO_CONFIG.brand.location}
          </Text>
        </HStack>

        <Heading level={1} type="display-3">
          {PORTFOLIO_CONFIG.hero.titleLine1} {PORTFOLIO_CONFIG.hero.titleLine2}
        </Heading>

        <Text type="body" color="secondary">
          {PORTFOLIO_CONFIG.hero.description}
        </Text>

        <VStack gap={2}>
          <Button
            label="Browse all projects"
            variant="primary"
            size="lg"
            width="100%"
            href="/projects"
            endContent={<ArrowRightIcon className="h-4 w-4" />}
          />
          <Button
            label="Start a conversation"
            variant="secondary"
            size="lg"
            width="100%"
            onClick={() => onSelectTab('contact')}
          />
        </VStack>
      </VStack>

      {/* Summary Stats */}
      <Card padding={4}>
        <div className="ink-mobile-stats-grid">
          <VStack gap={0.5}>
            <Text type="supporting" color="secondary">
              Repositories
            </Text>
            <Text type="large" weight="semibold" hasTabularNumbers>
              {summary.totalProjects}
            </Text>
          </VStack>

          <VStack gap={0.5}>
            <Text type="supporting" color="secondary">
              {summary.totalStars > 0 ? 'GH stars' : 'Stack tags'}
            </Text>
            <Text type="large" weight="semibold" hasTabularNumbers>
              {summary.totalStars > 0 ? summary.totalStars : summary.uniqueStackCount}
            </Text>
          </VStack>

          <VStack gap={0.5}>
            <Text type="supporting" color="secondary">
              Latest push
            </Text>
            <Text type="large" weight="semibold" hasTabularNumbers>
              {summary.latestPushLabel}
            </Text>
          </VStack>
        </div>
      </Card>

      <Divider variant="subtle" />

      {/* Selected Recent Repositories */}
      <VStack gap={3}>
        <HStack justify="between" align="center" gap={2}>
          <Heading level={2}>Recent work</Heading>
          <Button
            label={`All (${ACTIVE_PROJECTS.length})`}
            variant="ghost"
            size="sm"
            href="/projects"
            endContent={<ArrowRightIcon className="h-3.5 w-3.5" />}
          />
        </HStack>

        <Card padding={0}>
          <MobileProjectList projects={recentProjects} />
        </Card>
      </VStack>

      {/* Capabilities & Engineering Notes Teaser */}
      <Card variant="muted" padding={4}>
        <VStack gap={3}>
          <VStack gap={1}>
            <Text type="supporting" color="secondary">
              Core stack &amp; engineering notes
            </Text>
            <Heading level={3}>Craft close to the hardware</Heading>
            <Text type="supporting" color="secondary">
              {PORTFOLIO_CONFIG.capabilities.length} engineering domains covering inference
              kernels, spatial vision, typed agents, and interfaces.
            </Text>
          </VStack>

          <div className="ink-mobile-pill-row">
            {previewTools.map((tool) => (
              <Badge key={tool} variant="neutral" label={tool} />
            ))}
          </div>

          <Button
            label="Explore stack & notes"
            variant="secondary"
            size="md"
            width="100%"
            onClick={() => onSelectTab('stack')}
            endContent={<ArrowRightIcon className="h-4 w-4" />}
          />
        </VStack>
      </Card>
    </VStack>
  );
}
