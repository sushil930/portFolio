import { useMemo } from 'react';
import { Button, Heading, HStack, Text, VStack } from '@astryxdesign/core';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { ACTIVE_PROJECTS } from '../data/projects';
import { MobileProjectList } from './MobileProjectList';
import { computeProjectSummary, sortProjects } from './projectUtils';

export type MobileTabId = 'home' | 'projects' | 'stack' | 'contact';

interface MobileHomeViewProps {
  onSelectTab: (tab: MobileTabId) => void;
}

export function MobileHomeView({ onSelectTab }: MobileHomeViewProps) {
  const summary = useMemo(() => computeProjectSummary(ACTIVE_PROJECTS), []);
  const recentProjects = useMemo(
    () => sortProjects(ACTIVE_PROJECTS, 'recent').slice(0, 4),
    []
  );

  return (
    <VStack gap={6}>
      {/* Hero */}
      <VStack gap={3}>
        <Heading level={1} type="display-3">
          {PORTFOLIO_CONFIG.hero.titleLine1} {PORTFOLIO_CONFIG.hero.titleLine2}
        </Heading>

        <Text type="body" color="secondary">
          {PORTFOLIO_CONFIG.hero.description}
        </Text>

        <div className="ink-console-actions">
          <Button
            label="Browse projects"
            variant="primary"
            size="lg"
            width="100%"
            href="/projects"
          />
          <Button
            label="Contact"
            variant="secondary"
            size="lg"
            onClick={() => onSelectTab('contact')}
          />
        </div>
      </VStack>

      {/* Signature Console Repository Ledger */}
      <section aria-label="Repository ledger" className="ink-console-panel">
        <div className="ink-console-panel-head">
          <Text type="label" weight="medium">
            Repository ledger
          </Text>
          <span className="ink-console-measured">{summary.latestPushLabel}</span>
        </div>

        <div className="ink-console-grid-3">
          <div className="ink-console-cell">
            <VStack gap={0.5}>
              <Text type="supporting" color="secondary">
                Repositories
              </Text>
              <Text type="large" weight="medium" hasTabularNumbers>
                {summary.totalProjects}
              </Text>
            </VStack>
          </div>

          <div className="ink-console-cell">
            <VStack gap={0.5}>
              <Text type="supporting" color="secondary">
                GitHub stars
              </Text>
              <Text type="large" weight="medium" hasTabularNumbers>
                {summary.totalStars}
              </Text>
            </VStack>
          </div>

          <div className="ink-console-cell">
            <VStack gap={0.5}>
              <Text type="supporting" color="secondary">
                Technologies
              </Text>
              <Text type="large" weight="medium" hasTabularNumbers>
                {summary.uniqueStackCount}
              </Text>
            </VStack>
          </div>
        </div>

        <MobileProjectList projects={recentProjects} density="spacious" />

        <div className="ink-console-panel-foot">
          <Button
            label={`View all ${ACTIVE_PROJECTS.length} repositories`}
            variant="ghost"
            size="md"
            width="100%"
            href="/projects"
          />
        </div>
      </section>

      {/* Stack & Engineering Notes Band (Hairline Rung) */}
      <section
        aria-label="Capabilities and engineering notes"
        className="ink-console-section-band"
      >
        <VStack gap={3}>
          <Heading level={2}>
            Capabilities and engineering notes
          </Heading>
          <Text type="body" color="secondary">
            {PORTFOLIO_CONFIG.brand.location}. Four systems practice areas from CUDA
            quantization kernels to compiler-constrained coding agents.
          </Text>
          <HStack justify="between" align="center" gap={3} wrap="wrap">
            <Text type="supporting" color="secondary">
              Selective contracts, Q1 to Q2
            </Text>
            <Button
              label="Explore stack"
              variant="secondary"
              size="md"
              onClick={() => onSelectTab('stack')}
            />
          </HStack>
        </VStack>
      </section>
    </VStack>
  );
}
