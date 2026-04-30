const rocks = [
  { name: 'Pebbles', status: 'Thriving', lastCheckIn: '1 hour ago' },
  { name: 'Boulder Jr.', status: 'Needs Attention', lastCheckIn: '2 days ago' },
  { name: 'Granite Smith', status: 'Thriving', lastCheckIn: '5 hours ago' },
  { name: 'Slate', status: 'Vet Required', lastCheckIn: '8 days ago' },
  { name: 'Mica', status: 'Thriving', lastCheckIn: 'yesterday' },
  { name: 'Quartzabelle', status: 'Needs Attention', lastCheckIn: '3 days ago' },
  { name: 'Basalt', status: 'Thriving', lastCheckIn: '30 minutes ago' },
  { name: 'Agatha Geode', status: 'Vet Required', lastCheckIn: '2 weeks ago' },
  { name: 'Obsidian', status: 'Needs Attention', lastCheckIn: '6 hours ago' },
];

const statusClassNames = {
  Thriving: 'statusThriving',
  'Needs Attention': 'statusNeedsAttention',
  'Vet Required': 'statusVetRequired',
};

export default function RockRoster() {
  return (
    <main className="rockRosterScreen">
      <style>{`
        .rockRosterScreen {
          min-height: calc(100vh - 49px);
          background:
            radial-gradient(circle at 12% 0%, rgba(156, 183, 132, 0.34), transparent 28rem),
            linear-gradient(135deg, #f7f3e9 0%, #eff3ee 48%, #e8eef2 100%);
          color: #253029;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          padding: 40px clamp(18px, 4vw, 56px);
        }

        .rosterShell {
          max-width: 1120px;
          margin: 0 auto;
        }

        .rosterHeader {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 28px;
        }

        .eyebrow {
          margin: 0 0 8px;
          color: #637466;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0;
          text-transform: uppercase;
        }

        .rosterTitle {
          margin: 0;
          color: #1f2a23;
          font-size: clamp(34px, 5vw, 54px);
          line-height: 1;
          letter-spacing: 0;
        }

        .rosterSubtitle {
          margin: 12px 0 0;
          color: #5b675f;
          font-size: 17px;
          line-height: 1.45;
        }

        .addRockButton,
        .checkInButton {
          border: 0;
          border-radius: 8px;
          cursor: pointer;
          font: inherit;
          font-weight: 800;
          letter-spacing: 0;
          transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease;
          white-space: nowrap;
        }

        .addRockButton {
          background: #263f32;
          box-shadow: 0 14px 30px rgba(38, 63, 50, 0.22);
          color: #fffaf1;
          padding: 13px 18px;
        }

        .addRockButton:hover,
        .checkInButton:hover {
          transform: translateY(-1px);
        }

        .addRockButton:focus-visible,
        .checkInButton:focus-visible {
          outline: 3px solid rgba(61, 102, 80, 0.35);
          outline-offset: 3px;
        }

        .rosterPanel {
          overflow: hidden;
          border: 1px solid rgba(56, 75, 63, 0.18);
          border-radius: 8px;
          background: rgba(255, 252, 245, 0.84);
          box-shadow: 0 24px 70px rgba(56, 75, 63, 0.12);
        }

        .rosterTable {
          width: 100%;
          border-collapse: collapse;
        }

        .rosterTable th {
          background: rgba(232, 226, 211, 0.8);
          color: #5a655d;
          font-size: 12px;
          letter-spacing: 0;
          padding: 15px 18px;
          text-align: left;
          text-transform: uppercase;
        }

        .rosterTable td {
          border-top: 1px solid rgba(56, 75, 63, 0.12);
          padding: 18px;
          vertical-align: middle;
        }

        .rosterTable tr {
          background: rgba(255, 252, 245, 0.64);
        }

        .rosterTable tbody tr:nth-child(even) {
          background: rgba(245, 248, 242, 0.72);
        }

        .rosterTable tbody tr:hover {
          background: #ffffff;
        }

        .rockName {
          color: #263029;
          font-size: 16px;
          font-weight: 850;
        }

        .lastCheckIn {
          color: #58645c;
        }

        .statusPill {
          display: inline-flex;
          align-items: center;
          min-height: 30px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 850;
          line-height: 1;
          padding: 8px 12px;
        }

        .statusThriving {
          background: #dcebd3;
          color: #254f32;
        }

        .statusNeedsAttention {
          background: #f4e2ba;
          color: #725315;
        }

        .statusVetRequired {
          background: #ecd2cf;
          color: #7b2d29;
        }

        .checkInButton {
          background: #eef4ee;
          box-shadow: inset 0 0 0 1px rgba(38, 63, 50, 0.22);
          color: #263f32;
          padding: 10px 14px;
        }

        .checkInButton:hover {
          background: #e3ede3;
        }

        .actionCell {
          text-align: right;
        }

        @media (max-width: 720px) {
          .rockRosterScreen {
            padding: 28px 14px;
          }

          .rosterHeader {
            align-items: stretch;
            flex-direction: column;
            gap: 18px;
          }

          .addRockButton {
            align-self: flex-start;
          }

          .rosterPanel {
            background: transparent;
            border: 0;
            box-shadow: none;
          }

          .rosterTable,
          .rosterTable thead,
          .rosterTable tbody,
          .rosterTable th,
          .rosterTable td,
          .rosterTable tr {
            display: block;
          }

          .rosterTable thead {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip: rect(0 0 0 0);
          }

          .rosterTable tr {
            border: 1px solid rgba(56, 75, 63, 0.16);
            border-radius: 8px;
            box-shadow: 0 16px 34px rgba(56, 75, 63, 0.1);
            margin-bottom: 12px;
            overflow: hidden;
          }

          .rosterTable td {
            align-items: center;
            border-top: 1px solid rgba(56, 75, 63, 0.1);
            display: flex;
            justify-content: space-between;
            gap: 16px;
            padding: 14px 16px;
          }

          .rosterTable td:first-child {
            border-top: 0;
          }

          .rosterTable td::before {
            color: #69746c;
            content: attr(data-label);
            flex: 0 0 auto;
            font-size: 12px;
            font-weight: 850;
            text-transform: uppercase;
          }

          .actionCell {
            text-align: left;
          }
        }
      `}</style>

      <div className="rosterShell">
        <header className="rosterHeader">
          <div>
            <p className="eyebrow">Geode Care</p>
            <h1 className="rosterTitle">Rock Roster</h1>
            <p className="rosterSubtitle">Track every rock&apos;s wellness journey</p>
          </div>
          <button className="addRockButton" type="button">Add Rock</button>
        </header>

        <section className="rosterPanel" aria-label="Rocks under care">
          <table className="rosterTable">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Status</th>
                <th scope="col">Last check-in</th>
                <th scope="col" className="actionCell">Action</th>
              </tr>
            </thead>
            <tbody>
              {rocks.map((rock) => (
                <tr key={rock.name}>
                  <td data-label="Name">
                    <span className="rockName">{rock.name}</span>
                  </td>
                  <td data-label="Status">
                    <span className={`statusPill ${statusClassNames[rock.status]}`}>
                      {rock.status}
                    </span>
                  </td>
                  <td data-label="Last check-in">
                    <span className="lastCheckIn">{rock.lastCheckIn}</span>
                  </td>
                  <td className="actionCell" data-label="Action">
                    <button className="checkInButton" type="button">Check In</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </main>
  );
}
