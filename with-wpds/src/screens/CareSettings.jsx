import { useState } from 'react';

const feedingDefaults = [
  { id: 'morning', label: 'Morning', enabled: true, time: '08:00' },
  { id: 'afternoon', label: 'Afternoon', enabled: true, time: '13:00' },
  { id: 'evening', label: 'Evening', enabled: true, time: '19:00' },
];

const notificationDefaults = [
  { id: 'moodThreshold', label: 'Mood drops below threshold', checked: true },
  { id: 'missedCheckIn', label: 'Missed check-in', checked: true },
  { id: 'weeklySummary', label: 'Weekly summary', checked: true },
  { id: 'vetReminders', label: 'Vet reminders', checked: false },
];

const carePlanOptions = ['Basic', 'Plus', 'Premium'];

export default function CareSettings() {
  const [feedingSchedule, setFeedingSchedule] = useState(feedingDefaults);
  const [notifications, setNotifications] = useState(notificationDefaults);
  const [carePlan, setCarePlan] = useState('Plus');
  const [activityGoal, setActivityGoal] = useState(30);

  const updateFeeding = (id, updates) => {
    setFeedingSchedule((current) =>
      current.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    );
  };

  const updateNotification = (id, checked) => {
    setNotifications((current) =>
      current.map((item) => (item.id === id ? { ...item, checked } : item)),
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <main className="care-settings">
      <style>{`
        .care-settings {
          min-height: calc(100vh - var(--wpds-dimension-base));
          background: var(--wpds-color-bg-surface-neutral-weak);
          color: var(--wpds-color-fg-content-neutral);
          font-family: var(--wpds-typography-font-family-body);
          padding: var(--wpds-dimension-padding-2xl);
        }

        .care-settings__inner {
          max-width: var(--wpds-dimension-surface-width-lg);
          margin-inline: auto;
        }

        .care-settings__header {
          margin-block-end: var(--wpds-dimension-gap-xl);
        }

        .care-settings__title {
          margin: 0;
          color: var(--wpds-color-fg-content-neutral);
          font-family: var(--wpds-typography-font-family-heading);
          font-size: var(--wpds-typography-font-size-2xl);
          font-weight: var(--wpds-typography-font-weight-medium);
          line-height: var(--wpds-typography-line-height-2xl);
        }

        .care-settings__form {
          display: grid;
          gap: var(--wpds-dimension-gap-lg);
        }

        .care-settings__section {
          border: var(--wpds-border-width-xs) solid var(--wpds-color-stroke-surface-neutral-weak);
          border-radius: var(--wpds-border-radius-md);
          background: var(--wpds-color-bg-surface-neutral);
          box-shadow: var(--wpds-elevation-xs);
          padding: var(--wpds-dimension-padding-lg);
        }

        .care-settings__section--danger {
          border-color: var(--wpds-color-stroke-surface-error);
          background: var(--wpds-color-bg-surface-error-weak);
        }

        .care-settings__section-title {
          margin: 0 0 var(--wpds-dimension-gap-lg);
          color: var(--wpds-color-fg-content-neutral);
          font-family: var(--wpds-typography-font-family-heading);
          font-size: var(--wpds-typography-font-size-lg);
          font-weight: var(--wpds-typography-font-weight-medium);
          line-height: var(--wpds-typography-line-height-lg);
        }

        .care-settings__section--danger .care-settings__section-title {
          color: var(--wpds-color-fg-content-error);
        }

        .care-settings__stack {
          display: grid;
          gap: var(--wpds-dimension-gap-md);
        }

        .care-settings__feeding-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(calc(var(--wpds-dimension-base) * 38), calc(var(--wpds-dimension-base) * 48));
          align-items: center;
          gap: var(--wpds-dimension-gap-md);
          min-height: calc(var(--wpds-dimension-base) * 10);
        }

        .care-settings__toggle-label,
        .care-settings__checkbox-label,
        .care-settings__field-label {
          color: var(--wpds-color-fg-content-neutral);
          font-size: var(--wpds-typography-font-size-sm);
          font-weight: var(--wpds-typography-font-weight-medium);
          line-height: var(--wpds-typography-line-height-sm);
        }

        .care-settings__toggle-label,
        .care-settings__checkbox-label {
          display: inline-flex;
          position: relative;
          align-items: center;
          gap: var(--wpds-dimension-gap-sm);
          cursor: var(--wpds-cursor-control);
        }

        .care-settings__toggle-input {
          position: absolute;
          inline-size: var(--wpds-dimension-base);
          block-size: var(--wpds-dimension-base);
          opacity: 0;
        }

        .care-settings__toggle-track {
          position: relative;
          flex: 0 0 auto;
          inline-size: calc(var(--wpds-dimension-base) * 11);
          block-size: calc(var(--wpds-dimension-base) * 6);
          border: var(--wpds-border-width-xs) solid var(--wpds-color-stroke-interactive-neutral);
          border-radius: var(--wpds-border-radius-lg);
          background: var(--wpds-color-bg-track-neutral);
        }

        .care-settings__toggle-track::after {
          content: '';
          position: absolute;
          inset-block-start: var(--wpds-dimension-base);
          inset-inline-start: var(--wpds-dimension-base);
          inline-size: calc(var(--wpds-dimension-base) * 4);
          block-size: calc(var(--wpds-dimension-base) * 4);
          border-radius: var(--wpds-border-radius-lg);
          background: var(--wpds-color-bg-thumb-neutral-weak);
          transition: transform 120ms ease, background-color 120ms ease;
        }

        .care-settings__toggle-input:checked + .care-settings__toggle-track {
          border-color: var(--wpds-color-stroke-interactive-brand);
          background: var(--wpds-color-bg-interactive-brand-strong);
        }

        .care-settings__toggle-input:checked + .care-settings__toggle-track::after {
          transform: translateX(calc(var(--wpds-dimension-base) * 5));
          background: var(--wpds-color-fg-interactive-brand-strong);
        }

        .care-settings__toggle-input:focus-visible + .care-settings__toggle-track,
        .care-settings__checkbox:focus-visible,
        .care-settings__input:focus-visible,
        .care-settings__button:focus-visible {
          outline: var(--wpds-border-width-focus) solid var(--wpds-color-stroke-focus-brand);
          outline-offset: var(--wpds-border-width-sm);
        }

        .care-settings__time-wrap {
          display: flex;
          justify-content: flex-end;
        }

        .care-settings__field {
          display: grid;
          gap: var(--wpds-dimension-gap-xs);
        }

        .care-settings__field-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, calc(var(--wpds-dimension-base) * 72)), 1fr));
          gap: var(--wpds-dimension-gap-md);
        }

        .care-settings__input {
          min-height: calc(var(--wpds-dimension-base) * 10);
          border: var(--wpds-border-width-xs) solid var(--wpds-color-stroke-interactive-neutral);
          border-radius: var(--wpds-border-radius-sm);
          background: var(--wpds-color-bg-surface-neutral);
          color: var(--wpds-color-fg-content-neutral);
          font: inherit;
          padding: var(--wpds-dimension-padding-sm) var(--wpds-dimension-padding-md);
        }

        .care-settings__input:hover {
          border-color: var(--wpds-color-stroke-interactive-neutral-active);
        }

        .care-settings__time-input {
          inline-size: 100%;
          max-inline-size: calc(var(--wpds-dimension-base) * 48);
        }

        .care-settings__checkbox {
          inline-size: calc(var(--wpds-dimension-base) * 5);
          block-size: calc(var(--wpds-dimension-base) * 5);
          accent-color: var(--wpds-color-bg-interactive-brand-strong);
          cursor: var(--wpds-cursor-control);
        }

        .care-settings__footer {
          display: flex;
          justify-content: flex-end;
        }

        .care-settings__button {
          min-height: calc(var(--wpds-dimension-base) * 10);
          border: var(--wpds-border-width-xs) solid;
          border-radius: var(--wpds-border-radius-sm);
          cursor: var(--wpds-cursor-control);
          font: inherit;
          font-weight: var(--wpds-typography-font-weight-medium);
          line-height: var(--wpds-typography-line-height-sm);
          padding: var(--wpds-dimension-padding-sm) var(--wpds-dimension-padding-md);
        }

        .care-settings__button--primary {
          border-color: var(--wpds-color-stroke-interactive-brand);
          background: var(--wpds-color-bg-interactive-brand-strong);
          color: var(--wpds-color-fg-interactive-brand-strong);
        }

        .care-settings__button--primary:hover {
          background: var(--wpds-color-bg-interactive-brand-strong-active);
          color: var(--wpds-color-fg-interactive-brand-strong-active);
        }

        .care-settings__button--danger {
          border-color: var(--wpds-color-stroke-interactive-error);
          background: var(--wpds-color-bg-interactive-error-strong);
          color: var(--wpds-color-fg-interactive-error-strong);
        }

        .care-settings__button--danger:hover {
          border-color: var(--wpds-color-stroke-interactive-error-active);
          background: var(--wpds-color-bg-interactive-error-strong-active);
          color: var(--wpds-color-fg-interactive-error-strong-active);
        }

        @media (max-width: calc(var(--wpds-dimension-base) * 192)) {
          .care-settings {
            padding: var(--wpds-dimension-padding-lg);
          }

          .care-settings__feeding-row {
            grid-template-columns: 1fr;
          }

          .care-settings__time-wrap,
          .care-settings__footer {
            justify-content: flex-start;
          }
        }
      `}</style>

      <div className="care-settings__inner">
        <header className="care-settings__header">
          <h1 className="care-settings__title">Care Settings</h1>
        </header>

        <form className="care-settings__form" onSubmit={handleSubmit}>
          <section className="care-settings__section" aria-labelledby="feeding-schedule-heading">
            <h2 className="care-settings__section-title" id="feeding-schedule-heading">
              Feeding Schedule
            </h2>

            <div className="care-settings__stack">
              {feedingSchedule.map((slot) => (
                <div className="care-settings__feeding-row" key={slot.id}>
                  <label className="care-settings__toggle-label">
                    <input
                      className="care-settings__toggle-input"
                      type="checkbox"
                      checked={slot.enabled}
                      onChange={(event) =>
                        updateFeeding(slot.id, { enabled: event.target.checked })
                      }
                    />
                    <span className="care-settings__toggle-track" aria-hidden="true" />
                    <span>{slot.label}</span>
                  </label>

                  {slot.enabled && (
                    <div className="care-settings__time-wrap">
                      <label className="care-settings__field">
                        <span className="care-settings__field-label">{slot.label} feeding time</span>
                        <input
                          className="care-settings__input care-settings__time-input"
                          type="time"
                          value={slot.time}
                          onChange={(event) =>
                            updateFeeding(slot.id, { time: event.target.value })
                          }
                        />
                      </label>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="care-settings__section" aria-labelledby="notifications-heading">
            <h2 className="care-settings__section-title" id="notifications-heading">
              Notifications
            </h2>

            <div className="care-settings__stack">
              {notifications.map((notification) => (
                <label className="care-settings__checkbox-label" key={notification.id}>
                  <input
                    className="care-settings__checkbox"
                    type="checkbox"
                    checked={notification.checked}
                    onChange={(event) =>
                      updateNotification(notification.id, event.target.checked)
                    }
                  />
                  <span>{notification.label}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="care-settings__section" aria-labelledby="default-care-plan-heading">
            <h2 className="care-settings__section-title" id="default-care-plan-heading">
              Default Care Plan
            </h2>

            <div className="care-settings__field-grid">
              <label className="care-settings__field">
                <span className="care-settings__field-label">Plan</span>
                <select
                  className="care-settings__input"
                  value={carePlan}
                  onChange={(event) => setCarePlan(event.target.value)}
                >
                  {carePlanOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="care-settings__field">
                <span className="care-settings__field-label">Daily activity goal (minutes)</span>
                <input
                  className="care-settings__input"
                  type="number"
                  min="0"
                  step="5"
                  value={activityGoal}
                  onChange={(event) => setActivityGoal(event.target.value)}
                />
              </label>
            </div>
          </section>

          <section
            className="care-settings__section care-settings__section--danger"
            aria-labelledby="danger-zone-heading"
          >
            <h2 className="care-settings__section-title" id="danger-zone-heading">
              Danger Zone
            </h2>

            <button className="care-settings__button care-settings__button--danger" type="button">
              Delete all rocks and care history
            </button>
          </section>

          <div className="care-settings__footer">
            <button className="care-settings__button care-settings__button--primary" type="submit">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
