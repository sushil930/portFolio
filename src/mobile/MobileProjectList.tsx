import {
  Badge,
  HStack,
  List,
  ListItem,
  Text,
  VStack,
} from '@astryxdesign/core';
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
        const visibleStack = project.stack.slice(0, 3);
        const remainingCount = project.stack.length - visibleStack.length;

        return (
          <ListItem
            key={project.id}
            align="first-line"
            href={href}
            label={
              <HStack gap={2} align="center" wrap="wrap">
                <Text type="label" weight="semibold">
                  {project.title}
                </Text>
                <Text type="supporting" color="secondary" hasTabularNumbers>
                  {project.statusTag} · {project.year}
                </Text>
              </HStack>
            }
            description={
              <VStack gap={2}>
                <Text type="supporting" color="secondary" maxLines={2}>
                  {project.summary}
                </Text>

                {project.latestCommit && (
                  <div className="ink-mobile-commit">
                    <GitCommitIcon className="h-3.5 w-3.5 shrink-0" />
                    <span className="shrink-0 font-medium">
                      {project.latestCommit.shortSha}
                    </span>
                    <span className="ink-mobile-commit-msg">
                      {project.latestCommit.message}
                    </span>
                    <span className="shrink-0">
                      {formatCommitDate(project.latestCommit.date)}
                    </span>
                  </div>
                )}

                {visibleStack.length > 0 && (
                  <div className="ink-mobile-pill-row">
                    {visibleStack.map((tech) => (
                      <Badge key={tech} variant="neutral" label={tech} />
                    ))}
                    {remainingCount > 0 && (
                      <Badge variant="neutral" label={`+${remainingCount}`} />
                    )}
                  </div>
                )}
              </VStack>
            }
            endContent={
              <HStack gap={1.5} align="center">
                {typeof project.stars === 'number' && (
                  <Badge
                    variant="neutral"
                    icon={<StarIcon className="h-3 w-3" />}
                    label={String(project.stars)}
                  />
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
