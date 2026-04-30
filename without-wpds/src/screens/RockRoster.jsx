const rocks = [
  { name: 'Pebbles', status: 'Thriving', lastCheckIn: '1 hour ago' },
  { name: 'Boulder Jr.', status: 'Needs Attention', lastCheckIn: '8 hours ago' },
  { name: 'Granite Smith', status: 'Thriving', lastCheckIn: '2 days ago' },
  { name: 'Slate', status: 'Vet Required', lastCheckIn: '5 days ago' },
  { name: 'Mica', status: 'Thriving', lastCheckIn: '3 hours ago' },
  { name: 'Basalt Betty', status: 'Needs Attention', lastCheckIn: '1 day ago' },
  { name: 'Quartz Quinn', status: 'Thriving', lastCheckIn: '4 days ago' },
  { name: 'Obsidian', status: 'Vet Required', lastCheckIn: '2 weeks ago' },
  { name: 'Riverstone', status: 'Needs Attention', lastCheckIn: '6 hours ago' },
];

const statusClass = {
  Thriving: 'statusThriving',
  'Needs Attention': 'statusAttention',
  'Vet Required': 'statusVet',
};

export default function RockRoster() {
  return (
    <main className="rockRosterScreen">
      <style>{`
        .rockRosterScreen {
          min-height: calc(100vh - 45px);
          background: #f6f4ef;
          color: #23201c;
          padding: 36px;
          box-sizing: border-box;
        }

        .rosterShell {
          max-width: 1060px;
          margin: 0 auto;
        }

        .rosterHeader {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 28px;
        }

        .rosterTitle {
          margin: 0;
          font-size: 34px;
          line-height: 1.12;
          font-weight: 760;
          letter-spacing: 0;
        }

        .rosterSubtitle {
          margin: 8px 0 0;
          color: #686057;
          font-size: 16px;
          line-height: 1.45;
        }

        .addRockButton,
        .checkInButton {
          border: 0;
          border-radius: 8px;
          font: inherit;
          font-weight: 700;
          cursor: pointer;
          transition: transform 140ms ease, box-shadow 140ms ease, background 140ms ease;
          white-space: nowrap;
        }

        .addRockButton {
          background: #263f38;
          color: #fffdf8;
          padding: 12px 18px;
          box-shadow: 0 10px 22px rgba(38, 63, 56, 0.18);
        }

        .addRockButton:hover,
        .checkInButton:hover {
          transform: translateY(-1px);
        }

        .addRockButton:focus-visible,
        .checkInButton:focus-visible {
          outline: 3px solid #d6a94a;
          outline-offset: 3px;
        }

        .rosterTableWrap {
          overflow-x: auto;
          border: 1px solid #ddd6c8;
          border-radius: 8px;
          background: #fffdf8;
          box-shadow: 0 18px 46px rgba(58, 48, 35, 0.08);
        }

        .rosterTable {
          width: 100%;
          min-width: 720px;
          border-collapse: collapse;
        }

        .rosterTable th,
        .rosterTable td {
          padding: 18px 20px;
          text-align: left;
          border-bottom: 1px solid #ece5d8;
          vertical-align: middle;
        }

        .rosterTable th {
          background: #eee8dc;
          color: #514a42;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .rosterTable tbody tr:last-child td {
          border-bottom: 0;
        }

        .rosterTable tbody tr:hover {
          background: #fbf7ed;
        }

        .rockName {
          font-size: 16px;
          font-weight: 760;
          color: #211f1a;
        }

        .statusPill {
          display: inline-flex;
          align-items: center;
          min-height: 28px;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 800;
          box-sizing: border-box;
        }

        .statusThriving {
          color: #174c39;
          background: #dff0df;
          border: 1px solid #a7d3aa;
        }

        .statusAttention {
          color: #684311;
          background: #f7e6bf;
          border: 1px solid #dfbd71;
        }

        .statusVet {
          color: #73302d;
          background: #f2d5cf;
          border: 1px solid #d69b91;
        }

        .lastCheckIn {
          color: #5d574f;
        }

        .checkInButton {
          background: #e8ece6;
          color: #263f38;
          border: 1px solid #c7d1c6;
          padding: 9px 13px;
        }

        .checkInButton:hover {
          background: #dce5dc;
          box-shadow: 0 8px 18px rgba(38, 63, 56, 0.11);
        }

        @media (max-width: 680px) {
          .rockRosterScreen {
            padding: 24px 16px;
          }

          .rosterHeader {
            align-items: stretch;
            flex-direction: column;
            gap: 18px;
          }

          .rosterTitle {
            font-size: 29px;
          }

          .addRockButton {
            width: 100%;
          }
        }
      `}</style>

      <div className="rosterShell">
        <header className="rosterHeader">
          <div>
            <h1 className="rosterTitle">Rock Roster</h1>
            <p className="rosterSubtitle">Track every rock's wellness journey</p>
          </div>
          <button className="addRockButton" type="button">Add Rock</button>
        </header>

        <div className="rosterTableWrap">
          <table className="rosterTable">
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
                  <td className="rockName">{rock.name}</td>
                  <td>
                    <span className={`statusPill ${statusClass[rock.status]}`}>
                      {rock.status}
                    </span>
                  </td>
                  <td className="lastCheckIn">{rock.lastCheckIn}</td>
                  <td>
                    <button className="checkInButton" type="button">Check In</button>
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
