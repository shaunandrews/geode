import { Badge, Button, Card, Stack, Text } from '@wordpress/ui';

const ROCKS = [
  { id: 1, name: 'Pebbles', status: 'thriving', lastCheckIn: '2 hours ago' },
  { id: 2, name: 'Boulder Jr.', status: 'needs-attention', lastCheckIn: '2 days ago' },
  { id: 3, name: 'Granite Smith', status: 'thriving', lastCheckIn: '5 hours ago' },
  { id: 4, name: 'Slate', status: 'vet-required', lastCheckIn: '6 days ago' },
  { id: 5, name: 'Marble', status: 'thriving', lastCheckIn: '1 hour ago' },
  { id: 6, name: 'Flint', status: 'needs-attention', lastCheckIn: '3 days ago' },
  { id: 7, name: 'Obsidian', status: 'thriving', lastCheckIn: '12 hours ago' },
  { id: 8, name: 'Quartzy', status: 'vet-required', lastCheckIn: '8 days ago' },
  { id: 9, name: 'Sandy', status: 'thriving', lastCheckIn: '4 hours ago' },
  { id: 10, name: 'Limestone Lou', status: 'needs-attention', lastCheckIn: '1 day ago' },
];

const STATUS_META = {
  thriving:           { label: 'Thriving',        intent: 'stable' },
  'needs-attention':  { label: 'Needs Attention', intent: 'medium' },
  'vet-required':     { label: 'Vet Required',    intent: 'high' },
};

export default function RockRoster() {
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
          direction="row"
          justify="space-between"
          align="center"
          gap="lg"
          style={ { marginBottom: 'var(--wpds-dimension-gap-2xl)' } }
        >
          <Stack direction="column" gap="xs">
            <Text variant="heading-xl" render={ <h1 /> }>
              Rock Roster
            </Text>
            <Text
              variant="body-md"
              style={ { color: 'var(--wpds-color-fg-content-neutral-weak)' } }
            >
              Track every rock's wellness journey.
            </Text>
          </Stack>
          <Button variant="primary" __next40pxDefaultSize>
            Add Rock
          </Button>
        </Stack>

        <Card.Root>
          <Card.Content>
            <table
              style={ {
                width: '100%',
                borderCollapse: 'collapse',
                fontFamily: 'var(--wpds-typography-font-family-body)',
              } }
            >
              <thead>
                <tr>
                  <th style={ headerCellStyle }>Name</th>
                  <th style={ headerCellStyle }>Status</th>
                  <th style={ headerCellStyle }>Last check-in</th>
                  <th style={ { ...headerCellStyle, textAlign: 'right' } }>
                    <span aria-label="Action" />
                  </th>
                </tr>
              </thead>
              <tbody>
                { ROCKS.map( ( rock, idx ) => {
                  const meta = STATUS_META[ rock.status ];
                  const isLast = idx === ROCKS.length - 1;
                  return (
                    <tr key={ rock.id }>
                      <td style={ cellStyle( isLast ) }>
                        <Text variant="body-md" style={ { fontWeight: 'var(--wpds-typography-font-weight-medium)' } }>
                          { rock.name }
                        </Text>
                      </td>
                      <td style={ cellStyle( isLast ) }>
                        <Badge intent={ meta.intent }>{ meta.label }</Badge>
                      </td>
                      <td style={ cellStyle( isLast ) }>
                        <Text
                          variant="body-md"
                          style={ { color: 'var(--wpds-color-fg-content-neutral-weak)' } }
                        >
                          { rock.lastCheckIn }
                        </Text>
                      </td>
                      <td style={ { ...cellStyle( isLast ), textAlign: 'right' } }>
                        <Button variant="secondary" size="compact">
                          Check In
                        </Button>
                      </td>
                    </tr>
                  );
                } ) }
              </tbody>
            </table>
          </Card.Content>
        </Card.Root>
      </div>
    </div>
  );
}

const headerCellStyle = {
  textAlign: 'left',
  padding: 'var(--wpds-dimension-padding-md) var(--wpds-dimension-padding-lg)',
  borderBottom: 'var(--wpds-border-width-sm) solid var(--wpds-color-stroke-surface-neutral)',
  color: 'var(--wpds-color-fg-content-neutral-weak)',
  fontFamily: 'var(--wpds-typography-font-family-body)',
  fontSize: 'var(--wpds-typography-font-size-sm)',
  fontWeight: 'var(--wpds-typography-font-weight-medium)',
  lineHeight: 'var(--wpds-typography-line-height-sm)',
};

const cellStyle = ( isLast ) => ( {
  padding: 'var(--wpds-dimension-padding-lg)',
  borderBottom: isLast
    ? 'none'
    : 'var(--wpds-border-width-sm) solid var(--wpds-color-stroke-surface-neutral-weak)',
  verticalAlign: 'middle',
} );
