import {
  Badge,
  Heading,
  HStack,
  List,
  ListItem,
  Text,
  VStack,
} from '@astryxdesign/core';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

export function MobileStackView() {
  const { capabilities, manifesto, brand } = PORTFOLIO_CONFIG;

  return (
    <VStack gap={6}>
      <VStack gap={2}>
        <Heading level={1}>Systems stack</Heading>
        <Text type="body" color="secondary">
          {brand.tagline}
        </Text>
      </VStack>

      {/* Capabilities Ledger */}
      <section aria-label="Engineering capabilities" className="ink-console-panel">
        {capabilities.map((cap, index) => (
          <div
            key={cap.code}
            className="ink-console-cell"
            style={
              index > 0
                ? { borderTop: '1px solid var(--color-border)' }
                : undefined
            }
          >
            <VStack gap={3}>
              <HStack justify="between" align="center" gap={2} wrap="wrap">
                <HStack gap={2} align="center">
                  <Text type="code" color="secondary" hasTabularNumbers>
                    {cap.code}
                  </Text>
                  <Heading level={2}>{cap.title}</Heading>
                </HStack>
                <span className="ink-console-measured">
                  {cap.latencyTarget}
                </span>
              </HStack>

              <Text type="supporting" color="secondary">
                {cap.description}
              </Text>

              <div className="ink-mobile-pill-row">
                {cap.tools.map((tool) => (
                  <Badge key={tool} variant="neutral" label={tool} />
                ))}
              </div>
            </VStack>
          </div>
        ))}
      </section>

      {/* Engineering Notes */}
      <section
        aria-label="Engineering notes"
        className="ink-console-section-band"
      >
        <VStack gap={4}>
          <VStack gap={1}>
            <Heading level={2}>
              {manifesto.title}
            </Heading>
            <Text type="supporting" color="secondary">
              {manifesto.subtitle}
            </Text>
          </VStack>

          <div className="ink-console-trail">
            {manifesto.paragraphs.map((paragraph, idx) => (
              <Text key={idx} type="body" color="secondary">
                {paragraph}
              </Text>
            ))}
          </div>

          <section aria-label="Production record" className="ink-console-panel">
            <List hasDividers density="balanced" edge="outset">
              {manifesto.stats.map((stat) => (
                <ListItem
                  key={stat.label}
                  label={stat.label}
                  endContent={
                    <Text type="large" weight="medium" hasTabularNumbers>
                      {stat.value}
                    </Text>
                  }
                />
              ))}
            </List>
          </section>
        </VStack>
      </section>
    </VStack>
  );
}
