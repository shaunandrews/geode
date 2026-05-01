import { useState } from 'react';
import { Button, Card, Stack, Text } from '@wordpress/ui';

const NOTIFICATION_OPTIONS = [
  { id: 'mood-drops',     label: 'Mood drops below threshold' },
  { id: 'missed-checkin', label: 'Missed check-in' },
  { id: 'weekly-summary', label: 'Weekly summary' },
  { id: 'vet-reminders',  label: 'Vet reminders' },
];

const CARE_PLAN_OPTIONS = [
  { value: 'basic',   label: 'Basic' },
  { value: 'plus',    label: 'Plus' },
  { value: 'premium', label: 'Premium' },
];

export default function CareSettings() {
  const [ feeding, setFeeding ] = useState( {
    morning:   { enabled: true,  time: '08:00' },
    afternoon: { enabled: false, time: '13:00' },
    evening:   { enabled: true,  time: '19:00' },
  } );

  const [ notifications, setNotifications ] = useState( {
    'mood-drops':     true,
    'missed-checkin': true,
    'weekly-summary': false,
    'vet-reminders':  true,
  } );

  const [ carePlan, setCarePlan ] = useState( 'plus' );
  const [ activityGoal, setActivityGoal ] = useState( 30 );

  const updateFeeding = ( slot, patch ) =>
    setFeeding( ( prev ) => ( { ...prev, [ slot ]: { ...prev[ slot ], ...patch } } ) );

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
          maxWidth: 'var(--wpds-dimension-surface-width-lg)',
          margin: '0 auto',
        } }
      >
        <Stack
          direction="column"
          gap="xs"
          style={ { marginBottom: 'var(--wpds-dimension-gap-2xl)' } }
        >
          <Text variant="heading-xl" render={ <h1 /> }>
            Care Settings
          </Text>
          <Text
            variant="body-md"
            style={ { color: 'var(--wpds-color-fg-content-neutral-weak)' } }
          >
            Configure how Geode looks after your rocks.
          </Text>
        </Stack>

        <form
          onSubmit={ ( e ) => e.preventDefault() }
          style={ {
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--wpds-dimension-gap-xl)',
          } }
        >
          {/* Feeding Schedule */}
          <Card.Root>
            <Card.Header>
              <Card.Title>Feeding Schedule</Card.Title>
            </Card.Header>
            <Card.Content>
              <Stack direction="column" gap="md">
                { [ 'morning', 'afternoon', 'evening' ].map( ( slot ) => {
                  const slotState = feeding[ slot ];
                  const labelText = slot.charAt( 0 ).toUpperCase() + slot.slice( 1 );
                  return (
                    <div
                      key={ slot }
                      style={ {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 'var(--wpds-dimension-gap-lg)',
                        padding: 'var(--wpds-dimension-padding-md) 0',
                      } }
                    >
                      <label
                        style={ {
                          display: 'flex',
                          alignItems: 'center',
                          gap: 'var(--wpds-dimension-gap-md)',
                          cursor: 'var(--wpds-cursor-control)',
                        } }
                      >
                        <Toggle
                          checked={ slotState.enabled }
                          onChange={ ( enabled ) => updateFeeding( slot, { enabled } ) }
                          ariaLabel={ `${ labelText } feeding` }
                        />
                        <Text
                          variant="body-md"
                          style={ {
                            fontWeight: 'var(--wpds-typography-font-weight-medium)',
                          } }
                        >
                          { labelText }
                        </Text>
                      </label>
                      { slotState.enabled && (
                        <input
                          type="time"
                          value={ slotState.time }
                          onChange={ ( e ) =>
                            updateFeeding( slot, { time: e.target.value } )
                          }
                          style={ inputStyle }
                          aria-label={ `${ labelText } feeding time` }
                        />
                      ) }
                    </div>
                  );
                } ) }
              </Stack>
            </Card.Content>
          </Card.Root>

          {/* Notifications */}
          <Card.Root>
            <Card.Header>
              <Card.Title>Notifications</Card.Title>
            </Card.Header>
            <Card.Content>
              <Stack direction="column" gap="md">
                { NOTIFICATION_OPTIONS.map( ( opt ) => (
                  <label
                    key={ opt.id }
                    style={ {
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--wpds-dimension-gap-md)',
                      cursor: 'var(--wpds-cursor-control)',
                      padding: 'var(--wpds-dimension-padding-xs) 0',
                    } }
                  >
                    <input
                      type="checkbox"
                      checked={ !! notifications[ opt.id ] }
                      onChange={ ( e ) =>
                        setNotifications( ( prev ) => ( {
                          ...prev,
                          [ opt.id ]: e.target.checked,
                        } ) )
                      }
                      style={ checkboxStyle }
                    />
                    <Text variant="body-md">{ opt.label }</Text>
                  </label>
                ) ) }
              </Stack>
            </Card.Content>
          </Card.Root>

          {/* Default Care Plan */}
          <Card.Root>
            <Card.Header>
              <Card.Title>Default Care Plan</Card.Title>
            </Card.Header>
            <Card.Content>
              <Stack direction="column" gap="lg">
                <FieldLabel label="Care plan tier" htmlFor="care-plan">
                  <select
                    id="care-plan"
                    value={ carePlan }
                    onChange={ ( e ) => setCarePlan( e.target.value ) }
                    style={ { ...inputStyle, width: '100%' } }
                  >
                    { CARE_PLAN_OPTIONS.map( ( opt ) => (
                      <option key={ opt.value } value={ opt.value }>
                        { opt.label }
                      </option>
                    ) ) }
                  </select>
                </FieldLabel>

                <FieldLabel
                  label="Daily activity goal (minutes)"
                  htmlFor="activity-goal"
                >
                  <input
                    id="activity-goal"
                    type="number"
                    min="0"
                    step="1"
                    value={ activityGoal }
                    onChange={ ( e ) =>
                      setActivityGoal( Number( e.target.value ) )
                    }
                    style={ { ...inputStyle, width: '100%' } }
                  />
                </FieldLabel>
              </Stack>
            </Card.Content>
          </Card.Root>

          {/* Danger Zone */}
          <Card.Root
            style={ {
              borderColor: 'var(--wpds-color-stroke-surface-error)',
              background: 'var(--wpds-color-bg-surface-error-weak)',
            } }
          >
            <Card.Header>
              <Card.Title
                style={ { color: 'var(--wpds-color-fg-content-error)' } }
              >
                Danger Zone
              </Card.Title>
            </Card.Header>
            <Card.Content>
              <Stack direction="column" gap="md">
                <Text
                  variant="body-md"
                  style={ {
                    color: 'var(--wpds-color-fg-content-neutral)',
                  } }
                >
                  Permanent actions cannot be undone. Proceed with care.
                </Text>
                <Stack direction="row" justify="flex-start">
                  <button
                    type="button"
                    style={ destructiveButtonStyle }
                    onMouseDown={ ( e ) => e.preventDefault() }
                  >
                    Delete all rocks and care history
                  </button>
                </Stack>
              </Stack>
            </Card.Content>
          </Card.Root>

          <Stack direction="row" justify="flex-end" gap="md">
            <Button variant="primary" type="submit" __next40pxDefaultSize>
              Save Changes
            </Button>
          </Stack>
        </form>
      </div>
    </div>
  );
}

function FieldLabel( { label, htmlFor, children } ) {
  return (
    <Stack direction="column" gap="xs">
      <label
        htmlFor={ htmlFor }
        style={ {
          fontFamily: 'var(--wpds-typography-font-family-body)',
          fontSize: 'var(--wpds-typography-font-size-sm)',
          lineHeight: 'var(--wpds-typography-line-height-sm)',
          fontWeight: 'var(--wpds-typography-font-weight-medium)',
          color: 'var(--wpds-color-fg-content-neutral)',
        } }
      >
        { label }
      </label>
      { children }
    </Stack>
  );
}

function Toggle( { checked, onChange, ariaLabel } ) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={ checked }
      aria-label={ ariaLabel }
      onClick={ () => onChange( ! checked ) }
      style={ {
        position: 'relative',
        width: '36px',
        height: '20px',
        flexShrink: 0,
        padding: 0,
        border: 'var(--wpds-border-width-sm) solid transparent',
        borderRadius: '999px',
        background: checked
          ? 'var(--wpds-color-bg-interactive-brand-strong)'
          : 'var(--wpds-color-bg-interactive-neutral-weak)',
        cursor: 'var(--wpds-cursor-control)',
        transition: 'background 120ms ease',
      } }
    >
      <span
        aria-hidden="true"
        style={ {
          position: 'absolute',
          top: '2px',
          left: checked ? '18px' : '2px',
          width: '14px',
          height: '14px',
          borderRadius: '999px',
          background: 'var(--wpds-color-bg-surface-neutral)',
          transition: 'left 120ms ease',
          boxShadow: 'var(--wpds-elevation-xs)',
        } }
      />
    </button>
  );
}

const inputStyle = {
  fontFamily: 'var(--wpds-typography-font-family-body)',
  fontSize: 'var(--wpds-typography-font-size-md)',
  lineHeight: 'var(--wpds-typography-line-height-md)',
  color: 'var(--wpds-color-fg-content-neutral)',
  background: 'var(--wpds-color-bg-surface-neutral)',
  border: 'var(--wpds-border-width-sm) solid var(--wpds-color-stroke-interactive-neutral)',
  borderRadius: 'var(--wpds-border-radius-sm)',
  padding: 'var(--wpds-dimension-padding-sm) var(--wpds-dimension-padding-md)',
  minHeight: '40px',
  boxSizing: 'border-box',
};

const checkboxStyle = {
  width: '16px',
  height: '16px',
  flexShrink: 0,
  cursor: 'var(--wpds-cursor-control)',
  accentColor: 'var(--wpds-color-bg-interactive-brand-strong)',
};

const destructiveButtonStyle = {
  fontFamily: 'var(--wpds-typography-font-family-body)',
  fontSize: 'var(--wpds-typography-font-size-md)',
  lineHeight: 'var(--wpds-typography-line-height-md)',
  fontWeight: 'var(--wpds-typography-font-weight-medium)',
  color: 'var(--wpds-color-bg-surface-neutral)',
  background: 'var(--wpds-color-bg-interactive-error-strong)',
  border: 'var(--wpds-border-width-sm) solid var(--wpds-color-stroke-interactive-error-strong)',
  borderRadius: 'var(--wpds-border-radius-sm)',
  padding: 'var(--wpds-dimension-padding-sm) var(--wpds-dimension-padding-lg)',
  minHeight: '40px',
  cursor: 'var(--wpds-cursor-control)',
};
