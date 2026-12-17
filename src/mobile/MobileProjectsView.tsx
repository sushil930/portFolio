import { useMemo, useState } from 'react';
import {
  Badge,
  BottomSheet,
  Button,
  Card,
  Heading,
  HStack,
  SegmentedControl,
  SegmentedControlItem,
  Text,
  TextInput,
  VStack,
} from '@astryxdesign/core';
import {
  ACTIVE_PROJECTS,
  GITHUB_SYNC_INFO,
  formatCommitDate,
  getProjectFilters,
} from '../data/projects';
import { ArrowUpRightIcon, SearchIcon } from '../components/Icons';
import { SlidersIcon } from './MobileIcons';
import { MobileProjectList } from './MobileProjectList';
import {
  filterAndSortProjects,
  type MobileSortOption,
} from './projectUtils';

const SORT_LABELS: Record<MobileSortOption, string> = {
  recent: 'Recent',
  stars: 'Stars',
  title: 'A–Z',
};

export function MobileProjectsView() {
  const [filterTag, setFilterTag] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<MobileSortOption>('recent');
  const [sheetOpen, setSheetOpen] = useState<boolean>(false);

  const filters = useMemo(() => getProjectFilters(ACTIVE_PROJECTS), []);
  const filteredProjects = useMemo(
    () =>
      filterAndSortProjects(ACTIVE_PROJECTS, filterTag, searchQuery, sortBy),
    [filterTag, searchQuery, sortBy]
  );

  const activeFilterCount =
    (filterTag !== 'All' ? 1 : 0) + (sortBy !== 'recent' ? 1 : 0);

  const handleReset = () => {
    setFilterTag('All');
    setSearchQuery('');
    setSortBy('recent');
  };

  return (
    <VStack gap={4}>
      {/* Archive Header */}
      <VStack gap={1.5}>
        <HStack justify="between" align="center" gap={2} wrap="wrap">
          <Heading level={1}>Projects</Heading>
          {GITHUB_SYNC_INFO.isSynced && GITHUB_SYNC_INFO.username && (
            <Button
              label={`@${GITHUB_SYNC_INFO.username}`}
              variant="ghost"
              size="sm"
              href={`https://github.com/${encodeURIComponent(
                GITHUB_SYNC_INFO.username
              )}`}
              target="_blank"
              rel="noreferrer"
              endContent={<ArrowUpRightIcon className="h-3.5 w-3.5" />}
            />
          )}
        </HStack>

        <Text type="supporting" color="secondary" hasTabularNumbers>
          Showing {filteredProjects.length} of {ACTIVE_PROJECTS.length}{' '}
          repositories
          {GITHUB_SYNC_INFO.syncedAt
            ? ` · Synced ${formatCommitDate(GITHUB_SYNC_INFO.syncedAt)}`
            : ''}
        </Text>
      </VStack>

      {/* Search & Filter Sheet Trigger */}
      <VStack gap={2}>
        <TextInput
          type="search"
          label="Search repositories"
          isLabelHidden
          value={searchQuery}
          onChange={(value) => setSearchQuery(value)}
          placeholder="Search repos, stack, commits..."
          startIcon={<SearchIcon className="h-4 w-4" />}
          hasClear
          enterKeyHint="search"
          width="100%"
        />

        <HStack justify="between" align="center" gap={2}>
          <Text type="supporting" color="secondary">
            Sort: {SORT_LABELS[sortBy]}
            {filterTag !== 'All' ? ` · ${filterTag}` : ''}
          </Text>

          <Button
            label="Filter & sort"
            variant="secondary"
            size="md"
            icon={<SlidersIcon className="h-4 w-4" />}
            endContent={
              activeFilterCount > 0 ? (
                <Badge variant="info" label={String(activeFilterCount)} />
              ) : undefined
            }
            onClick={() => setSheetOpen(true)}
          />
        </HStack>
      </VStack>

      {/* Project Directory */}
      {filteredProjects.length > 0 ? (
        <Card padding={0}>
          <MobileProjectList projects={filteredProjects} />
        </Card>
      ) : (
        <Card padding={5}>
          <VStack gap={3} align="start">
            <Heading level={3}>No matching projects</Heading>
            <Text type="supporting" color="secondary">
              Clear your search text or active technology filter to view all
              synced repositories.
            </Text>
            <Button
              label="Reset filters"
              variant="primary"
              size="md"
              onClick={handleReset}
            />
          </VStack>
        </Card>
      )}

      {/* Filter & Sort BottomSheet */}
      <BottomSheet
        isOpen={sheetOpen}
        onOpenChange={setSheetOpen}
        label="Filter and sort projects"
        height="hug"
        padding={4}
      >
        <VStack gap={5}>
          <Heading level={3}>Filter &amp; sort</Heading>

          <VStack gap={2}>
            <Text type="label">Sort by</Text>
            <SegmentedControl
              label="Sort repositories"
              layout="fill"
              value={sortBy}
              onChange={(val) => setSortBy(val as MobileSortOption)}
            >
              <SegmentedControlItem value="recent" label="Recent" />
              <SegmentedControlItem value="stars" label="Stars" />
              <SegmentedControlItem value="title" label="A–Z" />
            </SegmentedControl>
          </VStack>

          <VStack gap={2}>
            <Text type="label">Technology</Text>
            <div className="ink-mobile-pill-row">
              {filters.map((tag) => (
                <Button
                  key={tag}
                  label={tag}
                  size="sm"
                  variant={filterTag === tag ? 'primary' : 'secondary'}
                  onClick={() => setFilterTag(tag)}
                />
              ))}
            </div>
          </VStack>

          <HStack gap={2}>
            <Button
              label="Reset"
              variant="secondary"
              width="100%"
              onClick={() => {
                handleReset();
                setSheetOpen(false);
              }}
            />
            <Button
              label={`Show ${filteredProjects.length}`}
              variant="primary"
              width="100%"
              onClick={() => setSheetOpen(false)}
            />
          </HStack>
        </VStack>
      </BottomSheet>
    </VStack>
  );
}
