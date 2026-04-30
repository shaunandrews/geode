const rocks = [
  {
    name: 'Pebbles',
    status: 'Thriving',
    lastCheckIn: '1 hour ago',
  },
  {
    name: 'Boulder Jr.',
    status: 'Needs Attention',
    lastCheckIn: '6 hours ago',
  },
  {
    name: 'Granite Smith',
    status: 'Thriving',
    lastCheckIn: '2 days ago',
  },
  {
    name: 'Slate',
    status: 'Vet Required',
    lastCheckIn: '4 days ago',
  },
  {
    name: 'Quartz',
    status: 'Thriving',
    lastCheckIn: '3 hours ago',
  },
  {
    name: 'Mica',
    status: 'Needs Attention',
    lastCheckIn: '1 day ago',
  },
  {
    name: 'Basalt',
    status: 'Thriving',
    lastCheckIn: '5 days ago',
  },
  {
    name: 'Obsidian',
    status: 'Vet Required',
    lastCheckIn: '2 weeks ago',
  },
];

const statusTone = {
  Thriving: 'stable',
  'Needs Attention': 'medium',
  'Vet Required': 'high',
};

export default function RockRoster() {
  return (
    <main className="rock-roster">
      <style>{`
        .rock-roster {
          min-height: calc(100vh - var(--wpds-dimension-base));
          background: var(--wpds-color-bg-surface-neutral-weak);
          color: var(--wpds-color-fg-content-neutral);
          font-family: var(--wpds-typography-font-family-body);
          padding: var(--wpds-dimension-padding-2xl);
        }

        .rock-roster__inner {
          max-width: var(--wpds-dimension-surface-width-xl);
          margin-inline: auto;
        }

        .rock-roster__header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: var(--wpds-dimension-gap-lg);
          margin-block-end: var(--wpds-dimension-gap-xl);
        }

        .rock-roster__title {
          margin: 0;
          color: var(--wpds-color-fg-content-neutral);
          font-family: var(--wpds-typography-font-family-heading);
          font-size: var(--wpds-typography-font-size-2xl);
          font-weight: var(--wpds-typography-font-weight-medium);
          line-height: var(--wpds-typography-line-height-2xl);
        }

        .rock-roster__subtitle {
          margin-block: var(--wpds-dimension-gap-xs) 0;
          color: var(--wpds-color-fg-content-neutral-weak);
          font-size: var(--wpds-typography-font-size-md);
          line-height: var(--wpds-typography-line-height-md);
        }

        .rock-roster__table-wrap {
          overflow-x: auto;
          border: var(--wpds-border-width-xs) solid var(--wpds-color-stroke-surface-neutral-weak);
          border-radius: var(--wpds-border-radius-md);
          background: var(--wpds-color-bg-surface-neutral);
          box-shadow: var(--wpds-elevation-xs);
        }

        .rock-roster__table {
          width: 100%;
          border-collapse: collapse;
          font-size: var(--wpds-typography-font-size-sm);
          line-height: var(--wpds-typography-line-height-sm);
        }

        .rock-roster__table th,
        .rock-roster__table td {
          padding: var(--wpds-dimension-padding-md);
          text-align: start;
          border-block-end: var(--wpds-border-width-xs) solid var(--wpds-color-stroke-surface-neutral-weak);
          white-space: nowrap;
        }

        .rock-roster__table th {
          background: var(--wpds-color-bg-surface-neutral-weak);
          color: var(--wpds-color-fg-content-neutral-weak);
          font-weight: var(--wpds-typography-font-weight-medium);
        }

        .rock-roster__table tr:last-child td {
          border-block-end: 0;
        }

        .rock-roster__name {
          color: var(--wpds-color-fg-content-neutral);
          font-weight: var(--wpds-typography-font-weight-medium);
        }

        .rock-roster__muted {
          color: var(--wpds-color-fg-content-neutral-weak);
        }

        .rock-roster__badge {
          display: inline-flex;
          align-items: center;
          border-radius: var(--wpds-border-radius-sm);
          border: var(--wpds-border-width-xs) solid;
          padding: var(--wpds-dimension-padding-xs) var(--wpds-dimension-padding-sm);
          font-size: var(--wpds-typography-font-size-xs);
          font-weight: var(--wpds-typography-font-weight-medium);
          line-height: var(--wpds-typography-line-height-xs);
        }

        .rock-roster__badge--stable {
          background: var(--wpds-color-bg-surface-success-weak);
          border-color: var(--wpds-color-stroke-surface-success);
          color: var(--wpds-color-fg-content-success);
        }

        .rock-roster__badge--medium {
          background: var(--wpds-color-bg-surface-warning-weak);
          border-color: var(--wpds-color-stroke-surface-warning);
          color: var(--wpds-color-fg-content-warning);
        }

        .rock-roster__badge--high {
          background: var(--wpds-color-bg-surface-error-weak);
          border-color: var(--wpds-color-stroke-surface-error);
          color: var(--wpds-color-fg-content-error);
        }

        .rock-roster__button {
          min-height: calc(var(--wpds-dimension-base) * 10);
          border: var(--wpds-border-width-xs) solid var(--wpds-color-stroke-interactive-neutral);
          border-radius: var(--wpds-border-radius-sm);
          background: var(--wpds-color-bg-interactive-neutral-weak);
          color: var(--wpds-color-fg-interactive-neutral);
          cursor: var(--wpds-cursor-control);
          font: inherit;
          font-weight: var(--wpds-typography-font-weight-medium);
          padding: var(--wpds-dimension-padding-sm) var(--wpds-dimension-padding-md);
        }

        .rock-roster__button:hover {
          background: var(--wpds-color-bg-interactive-neutral-weak-active);
          color: var(--wpds-color-fg-interactive-neutral-active);
        }

        .rock-roster__button:focus-visible {
          outline: var(--wpds-border-width-focus) solid var(--wpds-color-stroke-focus-brand);
          outline-offset: var(--wpds-border-width-sm);
        }

        .rock-roster__button--primary {
          border-color: var(--wpds-color-stroke-interactive-brand);
          background: var(--wpds-color-bg-interactive-brand-strong);
          color: var(--wpds-color-fg-interactive-brand-strong);
        }

        .rock-roster__button--primary:hover {
          background: var(--wpds-color-bg-interactive-brand-strong-active);
          color: var(--wpds-color-fg-interactive-brand-strong-active);
        }
      `}</style>

      <div className="rock-roster__inner">
        <header className="rock-roster__header">
          <div>
            <h1 className="rock-roster__title">Rock Roster</h1>
            <p className="rock-roster__subtitle">
              Track every rock&apos;s wellness journey
            </p>
          </div>
          <button className="rock-roster__button rock-roster__button--primary" type="button">
            Add Rock
          </button>
        </header>

        <div className="rock-roster__table-wrap">
          <table className="rock-roster__table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Status</th>
                <th scope="col">Last check-in</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {rocks.map((rock) => (
                <tr key={rock.name}>
                  <td className="rock-roster__name">{rock.name}</td>
                  <td>
                    <span className={`rock-roster__badge rock-roster__badge--${statusTone[rock.status]}`}>
                      {rock.status}
                    </span>
                  </td>
                  <td className="rock-roster__muted">{rock.lastCheckIn}</td>
                  <td>
                    <button className="rock-roster__button" type="button">
                      Check In
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
