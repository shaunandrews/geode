import { useState } from 'react';

const feedingDefaults = {
  Morning: { enabled: true, time: '08:00' },
  Afternoon: { enabled: true, time: '13:00' },
  Evening: { enabled: true, time: '19:00' },
};

const notificationDefaults = {
  moodDrops: true,
  missedCheckIn: true,
  weeklySummary: true,
  vetReminders: false,
};

export default function CareSettings() {
  const [feedingSchedule, setFeedingSchedule] = useState(feedingDefaults);
  const [notifications, setNotifications] = useState(notificationDefaults);
  const [carePlan, setCarePlan] = useState('Plus');
  const [activityGoal, setActivityGoal] = useState(30);

  const updateFeedingEnabled = (label) => {
    setFeedingSchedule((current) => ({
      ...current,
      [label]: {
        ...current[label],
        enabled: !current[label].enabled,
      },
    }));
  };

  const updateFeedingTime = (label, time) => {
    setFeedingSchedule((current) => ({
      ...current,
      [label]: {
        ...current[label],
        time,
      },
    }));
  };

  const updateNotification = (key) => {
    setNotifications((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  return (
    <main className="careSettingsScreen">
      <style>{`
        .careSettingsScreen {
          min-height: calc(100vh - 45px);
          background: #f6f4ef;
          color: #23201c;
          padding: 36px;
          box-sizing: border-box;
        }

        .careSettingsShell {
          max-width: 920px;
          margin: 0 auto;
        }

        .careSettingsHeader {
          margin-bottom: 28px;
        }

        .careSettingsTitle {
          margin: 0;
          font-size: 34px;
          line-height: 1.12;
          font-weight: 760;
          letter-spacing: 0;
        }

        .careSettingsSubtitle {
          margin: 8px 0 0;
          color: #686057;
          font-size: 16px;
          line-height: 1.45;
        }

        .careSettingsForm {
          display: grid;
          gap: 18px;
        }

        .settingsSection {
          border: 1px solid #ddd6c8;
          border-radius: 8px;
          background: #fffdf8;
          box-shadow: 0 18px 46px rgba(58, 48, 35, 0.08);
          padding: 22px;
          box-sizing: border-box;
        }

        .sectionTitle {
          margin: 0;
          color: #211f1a;
          font-size: 20px;
          line-height: 1.25;
          font-weight: 800;
          letter-spacing: 0;
        }

        .sectionDescription {
          margin: 5px 0 0;
          color: #686057;
          font-size: 14px;
          line-height: 1.4;
        }

        .sectionBody {
          display: grid;
          gap: 14px;
          margin-top: 18px;
        }

        .settingRow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          min-height: 46px;
          padding: 12px 0;
          border-top: 1px solid #eee8dc;
          box-sizing: border-box;
        }

        .sectionBody .settingRow:first-child {
          border-top: 0;
          padding-top: 0;
        }

        .rowLabel {
          color: #2a261f;
          font-size: 15px;
          font-weight: 750;
          line-height: 1.35;
        }

        .rowControls {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 14px;
          min-width: 226px;
        }

        .toggleButton {
          position: relative;
          width: 52px;
          height: 30px;
          flex: 0 0 auto;
          border: 1px solid #b8b0a3;
          border-radius: 999px;
          background: #e4ded3;
          cursor: pointer;
          transition: background 140ms ease, border-color 140ms ease, box-shadow 140ms ease;
        }

        .toggleButton::after {
          content: '';
          position: absolute;
          top: 3px;
          left: 3px;
          width: 22px;
          height: 22px;
          border-radius: 999px;
          background: #fffdf8;
          box-shadow: 0 2px 6px rgba(58, 48, 35, 0.24);
          transition: transform 140ms ease;
        }

        .toggleButton.isOn {
          border-color: #4e7666;
          background: #4e7666;
        }

        .toggleButton.isOn::after {
          transform: translateX(22px);
        }

        .timeInput,
        .selectInput,
        .numberInput {
          min-height: 40px;
          border: 1px solid #cfc6b7;
          border-radius: 7px;
          background: #fffdf8;
          color: #23201c;
          font: inherit;
          font-size: 15px;
          box-sizing: border-box;
        }

        .timeInput {
          width: 116px;
          padding: 7px 9px;
        }

        .timeInput.isHidden {
          visibility: hidden;
        }

        .checkboxLabel {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #2a261f;
          font-size: 15px;
          font-weight: 750;
          line-height: 1.35;
          cursor: pointer;
        }

        .checkboxInput {
          width: 19px;
          height: 19px;
          accent-color: #4e7666;
          flex: 0 0 auto;
          cursor: pointer;
        }

        .carePlanGrid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 18px;
        }

        .fieldGroup {
          display: grid;
          gap: 8px;
        }

        .fieldLabel {
          color: #514a42;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.07em;
          line-height: 1.3;
          text-transform: uppercase;
        }

        .selectInput,
        .numberInput {
          width: 100%;
          padding: 9px 10px;
        }

        .dangerSection {
          border-color: #d99c94;
          background: #fff6f3;
          box-shadow: 0 18px 46px rgba(105, 45, 39, 0.08);
        }

        .dangerSection .sectionTitle {
          color: #7a2f2b;
        }

        .dangerSection .sectionDescription {
          color: #744e49;
        }

        .dangerActionRow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          margin-top: 18px;
          padding-top: 18px;
          border-top: 1px solid #efd3cd;
        }

        .dangerNote {
          margin: 0;
          color: #744e49;
          font-size: 14px;
          line-height: 1.45;
        }

        .saveButton,
        .dangerButton {
          border: 0;
          border-radius: 8px;
          font: inherit;
          font-weight: 800;
          cursor: pointer;
          transition: transform 140ms ease, box-shadow 140ms ease, background 140ms ease;
          white-space: nowrap;
        }

        .saveButton {
          justify-self: end;
          background: #263f38;
          color: #fffdf8;
          padding: 12px 18px;
          box-shadow: 0 10px 22px rgba(38, 63, 56, 0.18);
        }

        .dangerButton {
          background: #9f332d;
          color: #fff9f7;
          padding: 11px 15px;
          box-shadow: 0 10px 22px rgba(159, 51, 45, 0.18);
        }

        .saveButton:hover,
        .dangerButton:hover {
          transform: translateY(-1px);
        }

        .saveButton:hover {
          background: #1f352f;
        }

        .dangerButton:hover {
          background: #862923;
        }

        .saveButton:focus-visible,
        .dangerButton:focus-visible,
        .toggleButton:focus-visible,
        .timeInput:focus-visible,
        .selectInput:focus-visible,
        .numberInput:focus-visible,
        .checkboxInput:focus-visible {
          outline: 3px solid #d6a94a;
          outline-offset: 3px;
        }

        @media (max-width: 720px) {
          .careSettingsScreen {
            padding: 24px 16px;
          }

          .careSettingsTitle {
            font-size: 29px;
          }

          .settingsSection {
            padding: 18px;
          }

          .settingRow,
          .dangerActionRow {
            align-items: stretch;
            flex-direction: column;
          }

          .rowControls {
            justify-content: space-between;
            min-width: 0;
            width: 100%;
          }

          .timeInput {
            width: 132px;
          }

          .carePlanGrid {
            grid-template-columns: 1fr;
          }

          .saveButton,
          .dangerButton {
            width: 100%;
          }
        }
      `}</style>

      <div className="careSettingsShell">
        <header className="careSettingsHeader">
          <h1 className="careSettingsTitle">Care Settings</h1>
          <p className="careSettingsSubtitle">Uncover your rock&apos;s inner wellness</p>
        </header>

        <form className="careSettingsForm" onSubmit={(event) => event.preventDefault()}>
          <section className="settingsSection" aria-labelledby="feedingScheduleTitle">
            <h2 className="sectionTitle" id="feedingScheduleTitle">Feeding Schedule</h2>
            <p className="sectionDescription">Choose when your rocks receive their daily mineral moments.</p>

            <div className="sectionBody">
              {Object.entries(feedingSchedule).map(([label, schedule]) => (
                <div className="settingRow" key={label}>
                  <span className="rowLabel">{label}</span>
                  <div className="rowControls">
                    <button
                      aria-label={`${label} feeding ${schedule.enabled ? 'on' : 'off'}`}
                      aria-pressed={schedule.enabled}
                      className={`toggleButton ${schedule.enabled ? 'isOn' : ''}`}
                      onClick={() => updateFeedingEnabled(label)}
                      type="button"
                    />
                    <input
                      aria-label={`${label} feeding time`}
                      className={`timeInput ${schedule.enabled ? '' : 'isHidden'}`}
                      disabled={!schedule.enabled}
                      onChange={(event) => updateFeedingTime(label, event.target.value)}
                      type="time"
                      value={schedule.time}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="settingsSection" aria-labelledby="notificationsTitle">
            <h2 className="sectionTitle" id="notificationsTitle">Notifications</h2>
            <p className="sectionDescription">Pick the care events Geode should bring to your attention.</p>

            <div className="sectionBody">
              <label className="checkboxLabel">
                <input
                  checked={notifications.moodDrops}
                  className="checkboxInput"
                  onChange={() => updateNotification('moodDrops')}
                  type="checkbox"
                />
                Mood drops below threshold
              </label>
              <label className="checkboxLabel">
                <input
                  checked={notifications.missedCheckIn}
                  className="checkboxInput"
                  onChange={() => updateNotification('missedCheckIn')}
                  type="checkbox"
                />
                Missed check-in
              </label>
              <label className="checkboxLabel">
                <input
                  checked={notifications.weeklySummary}
                  className="checkboxInput"
                  onChange={() => updateNotification('weeklySummary')}
                  type="checkbox"
                />
                Weekly summary
              </label>
              <label className="checkboxLabel">
                <input
                  checked={notifications.vetReminders}
                  className="checkboxInput"
                  onChange={() => updateNotification('vetReminders')}
                  type="checkbox"
                />
                Vet reminders
              </label>
            </div>
          </section>

          <section className="settingsSection" aria-labelledby="defaultCarePlanTitle">
            <h2 className="sectionTitle" id="defaultCarePlanTitle">Default Care Plan</h2>
            <p className="sectionDescription">Set the baseline plan for newly enrolled rocks.</p>

            <div className="sectionBody">
              <div className="carePlanGrid">
                <label className="fieldGroup">
                  <span className="fieldLabel">Care plan</span>
                  <select
                    className="selectInput"
                    onChange={(event) => setCarePlan(event.target.value)}
                    value={carePlan}
                  >
                    <option>Basic</option>
                    <option>Plus</option>
                    <option>Premium</option>
                  </select>
                </label>

                <label className="fieldGroup">
                  <span className="fieldLabel">Daily activity goal (minutes)</span>
                  <input
                    className="numberInput"
                    min="0"
                    onChange={(event) => setActivityGoal(event.target.value)}
                    type="number"
                    value={activityGoal}
                  />
                </label>
              </div>
            </div>
          </section>

          <section className="settingsSection dangerSection" aria-labelledby="dangerZoneTitle">
            <h2 className="sectionTitle" id="dangerZoneTitle">Danger Zone</h2>
            <p className="sectionDescription">Permanent changes for rock records and care history.</p>

            <div className="dangerActionRow">
              <p className="dangerNote">This destructive action is visually separated from routine care settings.</p>
              <button className="dangerButton" type="button">Delete all rocks and care history</button>
            </div>
          </section>

          <button className="saveButton" type="submit">Save Changes</button>
        </form>
      </div>
    </main>
  );
}
