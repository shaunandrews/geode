import { Card, Stack, Text } from '@wordpress/ui';

const STATS = [
  {
    label: 'Average Mood',
    value: '8.4',
    unit: '/ 10',
    trend: { direction: 'up', text: '+0.3 vs last week' },
  },
  {
    label: 'Weekly Activity',
    value: '23',
    unit: 'activities',
    trend: { direction: 'up', text: '+5 vs last week' },
  },
  {
    label: 'Vet Visits This Month',
    value: '2',
    unit: 'visits',
    trend: { direction: 'flat', text: 'Same as last month' },
  },
];

const MOOD_HISTORY = [
  { day: 'Mon', score: 7.2 },
  { day: 'Tue', score: 7.8 },
  { day: 'Wed', score: 8.1 },
  { day: 'Thu', score: 7.5 },
  { day: 'Fri', score: 8.6 },
  { day: 'Sat', score: 9.0 },
  { day: 'Sun', score: 8.4 },
];

const TREND_COLOR = {
  up:   'var(--wpds-color-fg-status-success)',
  down: 'var(--wpds-color-fg-status-danger)',
  flat: 'var(--wpds-color-fg-content-neutral-weak)',
};

const TREND_GLYPH = {
  up:   '▲',
  down: '▼',
  flat: '–',
};

export default function WellnessDashboard() {
  return (
    <div
      style={ {
        background: 'var(--wpds-color-bg-surface-neutral-weak)',
        minHeight: '100vh',
        padding: 'var(--wpds-dimension-padding-3xl)',
      } }
    >
      <div
        style={ {
          maxWidth: 'var(--wpds-dimension-surface-width-xl)',
          margin: '0 auto',
        } }
      >
        <Stack
          direction="column"
          gap="xs"
          style={ { marginBottom: 'var(--wpds-dimension-gap-2xl)' } }
        >
          <Text variant="heading-xl" render={ <h1 /> }>
            Wellness Dashboard
          </Text>
          <Text
            variant="body-md"
            style={ { color: 'var(--wpds-color-fg-content-neutral-weak)' } }
          >
            This week at a glance.
          </Text>
        </Stack>

        <div
          style={ {
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 'var(--wpds-dimension-gap-lg)',
            marginBottom: 'var(--wpds-dimension-gap-2xl)',
          } }
        >
          { STATS.map( ( stat ) => (
            <Card.Root key={ stat.label }>
              <Card.Content>
                <Stack direction="column" gap="md">
                  <Text
                    variant="body-sm"
                    style={ {
                      color: 'var(--wpds-color-fg-content-neutral-weak)',
                      fontWeight: 'var(--wpds-typography-font-weight-medium)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    } }
                  >
                    { stat.label }
                  </Text>
                  <Stack direction="row" align="baseline" gap="xs">
                    <Text
                      variant="heading-xl"
                      render={ <span /> }
                      style={ {
                        fontWeight: 'var(--wpds-typography-font-weight-strong)',
                      } }
                    >
                      { stat.value }
                    </Text>
                    <Text
                      variant="body-md"
                      style={ {
                        color: 'var(--wpds-color-fg-content-neutral-weak)',
                      } }
                    >
                      { stat.unit }
                    </Text>
                  </Stack>
                  <Text
                    variant="body-sm"
                    style={ { color: TREND_COLOR[ stat.trend.direction ] } }
                  >
                    <span style={ { marginRight: 'var(--wpds-dimension-gap-2xs)' } }>
                      { TREND_GLYPH[ stat.trend.direction ] }
                    </span>
                    { stat.trend.text }
                  </Text>
                </Stack>
              </Card.Content>
            </Card.Root>
          ) ) }
        </div>

        <Card.Root>
          <Card.Header>
            <Card.Title>Mood — last 7 days</Card.Title>
          </Card.Header>
          <Card.Content>
            <MoodChart data={ MOOD_HISTORY } />
          </Card.Content>
        </Card.Root>
      </div>
    </div>
  );
}

function MoodChart( { data } ) {
  const max = 10;
  return (
    <div
      style={ {
        display: 'grid',
        gridTemplateColumns: `repeat(${ data.length }, minmax(0, 1fr))`,
        gap: 'var(--wpds-dimension-gap-md)',
        alignItems: 'end',
        height: '220px',
        paddingTop: 'var(--wpds-dimension-padding-md)',
      } }
    >
      { data.map( ( point ) => {
        const heightPct = ( point.score / max ) * 100;
        return (
          <div
            key={ point.day }
            style={ {
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
              height: '100%',
              gap: 'var(--wpds-dimension-gap-sm)',
            } }
          >
            <Text
              variant="body-sm"
              style={ {
                color: 'var(--wpds-color-fg-content-neutral-weak)',
                fontVariantNumeric: 'tabular-nums',
              } }
            >
              { point.score.toFixed( 1 ) }
            </Text>
            <div
              role="img"
              aria-label={ `${ point.day }: ${ point.score } out of 10` }
              style={ {
                width: '100%',
                height: `${ heightPct }%`,
                background: 'var(--wpds-color-bg-interactive-brand-strong)',
                borderRadius: 'var(--wpds-border-radius-sm)',
                minHeight: 'var(--wpds-dimension-spacing-md)',
              } }
            />
            <Text
              variant="body-sm"
              style={ {
                color: 'var(--wpds-color-fg-content-neutral-weak)',
              } }
            >
              { point.day }
            </Text>
          </div>
        );
      } ) }
    </div>
  );
}
