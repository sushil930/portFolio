import { useMemo, useState } from 'react';
import {
  Badge,
  BottomSheet,
  Button,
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
  title: 'Name',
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
          <Heading level={1}>Repositories</Heading>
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

        <HStack justify="between" align="center" gap={2} wrap="wrap">
          <Text type="supporting" color="secondary" hasTabularNumbers>
            Showing {filteredProjects.length} of {ACTIVE_PROJECTS.length}
          </Text>
          {GITHUB_SYNC_INFO.syncedAt && (
            <span className="ink-console-measured">
              Synced {formatCommitDate(GITHUB_SYNC_INFO.syncedAt)}
            </span>
          )}
        </HStack>
      </VStack>

      {/* Search and Filter Controls */}
      <VStack gap={2}>
        <TextInput
          type="search"
          label="Search repositories"
          isLabelHidden
          value={searchQuery}
          onChange={(value) => setSearchQuery(value)}
          placeholder="Search"
          startIcon={<SearchIcon className="h-4 w-4" />}
          hasClear
          enterKeyHint="search"
          width="100%"
        />

        <HStack justify="between" align="center" gap={2}>
          <HStack gap={1.5} align="center" wrap="wrap">
            <Text type="supporting" color="secondary">
              Sorted by {SORT_LABELS[sortBy]}
            </Text>
            {filterTag !== 'All' && (
              <span className="ink-console-status-chip">{filterTag}</span>
            )}
          </HStack>

          <Button
            label="Filter"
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
        <div className="ink-console-panel">
          <MobileProjectList projects={filteredProjects} />
        </div>
      ) : (
        <section className="ink-console-panel">
          <div className="ink-console-cell">
            <VStack gap={3} align="start">
              <Heading level={2}>No matching repositories</Heading>
              <Text type="supporting" color="secondary">
                No synced builds match the current query or stack filter.
              </Text>
              <Button
                label="Reset filters"
                variant="primary"
                size="md"
                onClick={handleReset}
              />
            </VStack>
          </div>
        </section>
      )}

      {/* Filter & Sort BottomSheet */}
      <BottomSheet
        isOpen={sheetOpen}
        onOpenChange={setSheetOpen}
        label="Filter and sort repositories"
        height="hug"
        padding={4}
      >
        <VStack gap={5}>
          <Heading level={2}>Filter and sort</Heading>

          <VStack gap={2}>
            <Text type="label">Order</Text>
            <SegmentedControl
              label="Sort repositories"
              layout="fill"
              value={sortBy}
              onChange={(val) => setSortBy(val as MobileSortOption)}
            >
              <SegmentedControlItem value="recent" label="Recent" />
              <SegmentedControlItem value="stars" label="Stars" />
              <SegmentedControlItem value="title" label="Name" />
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

          <div className="ink-console-actions-equal">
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
          </div>
        </VStack>
      </BottomSheet>
    </VStack>
  );
}
