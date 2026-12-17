import { HStack, List, ListItem, Text, VStack } from '@astryxdesign/core';
import { type ProjectCaseStudy } from '../data/portfolio';
import { formatCommitDate } from '../data/projects';
import { GitCommitIcon, StarIcon } from '../components/Icons';
import { ChevronRightIcon } from './MobileIcons';

interface MobileProjectListProps {
  projects: ProjectCaseStudy[];
  density?: 'compact' | 'balanced' | 'spacious';
}

export function MobileProjectList({
  projects,
  density = 'spacious',
}: MobileProjectListProps) {
  return (
    <List hasDividers density={density} edge="outset">
      {projects.map((project) => {
        const href = `/projects/${encodeURIComponent(project.id)}`;

        return (
          <ListItem
            key={project.id}
            align="first-line"
            href={href}
            label={
              <HStack gap={2} align="center" wrap="wrap">
                <Text type="label" weight="medium">
                  {project.title}
                </Text>
                <span className="ink-console-status-chip">
                  {project.statusTag}
                </span>
              </HStack>
            }
            description={
              <VStack gap={2}>
                <Text type="supporting" color="secondary" maxLines={2}>
                  {project.summary}
                </Text>

                {project.latestCommit && (
                  <div className="ink-console-commit">
                    <GitCommitIcon className="h-4 w-4 shrink-0" />
                    <span className="ink-console-sha shrink-0">
                      {project.latestCommit.shortSha}
                    </span>
                    <span className="ink-console-commit-msg">
                      {project.latestCommit.message}
                    </span>
                    <span className="ink-console-measured shrink-0">
                      {formatCommitDate(project.latestCommit.date)}
                    </span>
                  </div>
                )}
              </VStack>
            }
            endContent={
              <HStack gap={1.5} align="center">
                {typeof project.stars === 'number' && project.stars > 0 ? (
                  <HStack gap={1} align="center">
                    <StarIcon className="h-4 w-4 shrink-0" />
                    <Text type="supporting" color="secondary" hasTabularNumbers>
                      {project.stars}
                    </Text>
                  </HStack>
                ) : (
                  <Text type="supporting" color="secondary" hasTabularNumbers>
                    {project.year}
                  </Text>
                )}
                <ChevronRightIcon className="h-4 w-4" />
              </HStack>
            }
          />
        );
      })}
    </List>
  );
}
