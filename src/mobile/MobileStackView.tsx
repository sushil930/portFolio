import {
  Badge,
  Card,
  Divider,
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
    <VStack gap={5}>
      <VStack gap={1.5}>
        <Text type="supporting" color="secondary">
          Architecture &amp; focus
        </Text>
        <Heading level={1}>Capabilities &amp; notes</Heading>
        <Text type="body" color="secondary">
          {brand.tagline}
        </Text>
      </VStack>

      {/* Capability Domains */}
      <VStack gap={3}>
        {capabilities.map((cap) => (
          <Card key={cap.code} padding={4}>
            <VStack gap={3}>
              <HStack justify="between" align="center" gap={2} wrap="wrap">
                <Text type="code" color="secondary" hasTabularNumbers>
                  {cap.code}
                </Text>
                <Badge variant="info" label={cap.latencyTarget} />
              </HStack>

              <VStack gap={1}>
                <Heading level={3}>{cap.title}</Heading>
                <Text type="supporting" color="secondary">
                  {cap.description}
                </Text>
              </VStack>

              <div className="ink-mobile-pill-row">
                {cap.tools.map((tool) => (
                  <Badge key={tool} variant="neutral" label={tool} />
                ))}
              </div>
            </VStack>
          </Card>
        ))}
      </VStack>

      <Divider variant="subtle" />

      {/* Engineering Notes / Manifesto */}
      <VStack gap={3}>
        <VStack gap={1}>
          <Text type="supporting" color="secondary">
            {manifesto.kicker}
          </Text>
          <Heading level={2}>{manifesto.title}</Heading>
          <Text type="supporting" color="secondary">
            {manifesto.subtitle}
          </Text>
        </VStack>

        <Card variant="muted" padding={4}>
          <VStack gap={3}>
            {manifesto.paragraphs.map((paragraph, idx) => (
              <Text key={idx} type="body" color="secondary">
                {paragraph}
              </Text>
            ))}
          </VStack>
        </Card>

        <Card padding={0}>
          <List hasDividers density="balanced" edge="outset">
            {manifesto.stats.map((stat) => (
              <ListItem
                key={stat.label}
                label={stat.label}
                endContent={
                  <Text type="large" weight="semibold" hasTabularNumbers>
                    {stat.value}
                  </Text>
                }
              />
            ))}
          </List>
        </Card>
      </VStack>
    </VStack>
  );
}
