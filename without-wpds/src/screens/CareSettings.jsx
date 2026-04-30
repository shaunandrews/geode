import { useState } from 'react';

const initialMeals = {
  morning: { label: 'Morning', enabled: true, time: '08:00' },
  afternoon: { label: 'Afternoon', enabled: true, time: '13:00' },
  evening: { label: 'Evening', enabled: false, time: '19:00' },
};

const notificationOptions = [
  'Mood drops below threshold',
  'Missed check-in',
  'Weekly summary',
  'Vet reminders',
];

export default function CareSettings() {
  const [meals, setMeals] = useState(initialMeals);
  const [notifications, setNotifications] = useState({
    'Mood drops below threshold': true,
    'Missed check-in': true,
    'Weekly summary': false,
    'Vet reminders': true,
  });
  const [carePlan, setCarePlan] = useState('Plus');
  const [activityGoal, setActivityGoal] = useState(30);

  const updateMeal = (mealKey, changes) => {
    setMeals((currentMeals) => ({
      ...currentMeals,
      [mealKey]: {
        ...currentMeals[mealKey],
        ...changes,
      },
    }));
  };

  const toggleNotification = (label) => {
    setNotifications((currentNotifications) => ({
      ...currentNotifications,
      [label]: !currentNotifications[label],
    }));
  };

  return (
    <main className="careSettingsScreen">
      <style>{`
        .careSettingsScreen {
          min-height: calc(100vh - 49px);
          background:
            radial-gradient(circle at 8% 0%, rgba(142, 169, 141, 0.3), transparent 28rem),
            radial-gradient(circle at 92% 12%, rgba(193, 133, 104, 0.2), transparent 24rem),
            linear-gradient(135deg, #f7f3e9 0%, #eef4ef 48%, #e8eef2 100%);
          color: #24302a;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          padding: 40px clamp(18px, 4vw, 56px);
        }

        .settingsShell {
          max-width: 920px;
          margin: 0 auto;
        }

        .settingsHeader {
          margin-bottom: 28px;
        }

        .settingsEyebrow {
          margin: 0 0 8px;
          color: #637466;
          font-size: 12px;
          font-weight: 850;
          letter-spacing: 0;
          text-transform: uppercase;
        }

        .settingsTitle {
          margin: 0;
          color: #1f2b24;
          font-size: clamp(34px, 5vw, 54px);
          line-height: 1;
          letter-spacing: 0;
        }

        .settingsForm {
          display: grid;
          gap: 16px;
        }

        .settingsSection {
          border: 1px solid rgba(56, 75, 63, 0.16);
          border-radius: 8px;
          background: rgba(255, 252, 245, 0.84);
          box-shadow: 0 22px 60px rgba(56, 75, 63, 0.1);
          padding: 24px;
        }

        .sectionHeader {
          border-bottom: 1px solid rgba(56, 75, 63, 0.12);
          margin: 0 0 18px;
          padding-bottom: 14px;
        }

        .sectionTitle {
          margin: 0;
          color: #253029;
          font-size: 21px;
          line-height: 1.2;
          letter-spacing: 0;
        }

        .fieldStack {
          display: grid;
          gap: 14px;
        }

        .feedingRow,
        .checkboxRow,
        .planGrid {
          align-items: center;
        }

        .feedingRow {
          display: grid;
          grid-template-columns: minmax(180px, 1fr) minmax(126px, 160px);
          gap: 16px;
          min-height: 48px;
        }

        .toggleLabel,
        .checkboxLabel,
        .fieldLabel {
          color: #2b372f;
          font-size: 15px;
          font-weight: 800;
          letter-spacing: 0;
        }

        .toggleLabel,
        .checkboxLabel {
          align-items: center;
          cursor: pointer;
          display: inline-flex;
          gap: 12px;
        }

        .toggleInput {
          position: absolute;
          opacity: 0;
          pointer-events: none;
        }

        .toggleTrack {
          align-items: center;
          background: #d6ded6;
          border: 1px solid rgba(37, 48, 41, 0.18);
          border-radius: 999px;
          box-sizing: border-box;
          display: inline-flex;
          flex: 0 0 auto;
          height: 30px;
          padding: 3px;
          transition: background 160ms ease, border-color 160ms ease;
          width: 54px;
        }

        .toggleKnob {
          background: #ffffff;
          border-radius: 999px;
          box-shadow: 0 2px 8px rgba(37, 48, 41, 0.22);
          display: block;
          height: 22px;
          transform: translateX(0);
          transition: transform 160ms ease;
          width: 22px;
        }

        .toggleInput:checked + .toggleTrack {
          background: #4f7f78;
          border-color: #4f7f78;
        }

        .toggleInput:checked + .toggleTrack .toggleKnob {
          transform: translateX(24px);
        }

        .toggleInput:focus-visible + .toggleTrack,
        .checkboxInput:focus-visible,
        .textField:focus,
        .saveButton:focus-visible,
        .dangerButton:focus-visible {
          outline: 3px solid rgba(61, 102, 80, 0.32);
          outline-offset: 3px;
        }

        .timeField,
        .textField {
          border: 1px solid rgba(56, 75, 63, 0.24);
          border-radius: 8px;
          box-sizing: border-box;
          color: #24302a;
          font: inherit;
          font-weight: 750;
          min-height: 42px;
          padding: 9px 11px;
          width: 100%;
        }

        .timeField {
          background: #fffdf8;
        }

        .timePlaceholder {
          color: #6a756d;
          font-size: 14px;
          font-weight: 750;
          justify-self: start;
        }

        .checkboxRow {
          display: flex;
          min-height: 34px;
        }

        .checkboxInput {
          accent-color: #4f7f78;
          height: 18px;
          margin: 0;
          width: 18px;
        }

        .planGrid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        .fieldGroup {
          display: grid;
          gap: 8px;
        }

        .textField {
          background: #fffdf8;
        }

        .dangerSection {
          background: #fff7f5;
          border-color: rgba(140, 46, 38, 0.28);
          box-shadow: 0 22px 60px rgba(96, 38, 34, 0.1);
        }

        .dangerSection .sectionHeader {
          border-bottom-color: rgba(140, 46, 38, 0.16);
        }

        .dangerSection .sectionTitle {
          color: #7b2d29;
        }

        .dangerText {
          color: #6e4742;
          font-size: 14px;
          line-height: 1.45;
          margin: 0 0 16px;
          max-width: 620px;
        }

        .dangerButton,
        .saveButton {
          border: 0;
          border-radius: 8px;
          cursor: pointer;
          font: inherit;
          font-weight: 850;
          letter-spacing: 0;
          min-height: 44px;
          transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease;
        }

        .dangerButton {
          background: #9b2f2a;
          box-shadow: 0 12px 28px rgba(155, 47, 42, 0.22);
          color: #fff8f4;
          padding: 12px 16px;
        }

        .dangerButton:hover,
        .saveButton:hover {
          transform: translateY(-1px);
        }

        .dangerButton:hover {
          background: #862722;
        }

        .formActions {
          display: flex;
          justify-content: flex-end;
          padding-top: 4px;
        }

        .saveButton {
          background: #263f32;
          box-shadow: 0 14px 30px rgba(38, 63, 50, 0.22);
          color: #fffaf1;
          padding: 13px 20px;
        }

        .saveButton:hover {
          background: #1f3529;
        }

        @media (max-width: 720px) {
          .careSettingsScreen {
            padding: 28px 14px;
          }

          .settingsSection {
            padding: 20px 16px;
          }

          .feedingRow,
          .planGrid {
            grid-template-columns: 1fr;
          }

          .feedingRow {
            gap: 8px;
          }

          .timeField,
          .timePlaceholder {
            margin-left: 66px;
            width: calc(100% - 66px);
          }

          .formActions {
            justify-content: stretch;
          }

          .saveButton,
          .dangerButton {
            width: 100%;
          }
        }
      `}</style>

      <div className="settingsShell">
        <header className="settingsHeader">
          <p className="settingsEyebrow">Geode Care</p>
          <h1 className="settingsTitle">Care Settings</h1>
        </header>

        <form className="settingsForm" onSubmit={(event) => event.preventDefault()}>
          <section className="settingsSection" aria-labelledby="feedingScheduleTitle">
            <header className="sectionHeader">
              <h2 className="sectionTitle" id="feedingScheduleTitle">Feeding Schedule</h2>
            </header>

            <div className="fieldStack">
              {Object.entries(meals).map(([mealKey, meal]) => (
                <div className="feedingRow" key={mealKey}>
                  <label className="toggleLabel">
                    <input
                      checked={meal.enabled}
                      className="toggleInput"
                      onChange={(event) => updateMeal(mealKey, { enabled: event.target.checked })}
                      type="checkbox"
                    />
                    <span className="toggleTrack" aria-hidden="true">
                      <span className="toggleKnob" />
                    </span>
                    <span>{meal.label}</span>
                  </label>

                  {meal.enabled ? (
                    <input
                      aria-label={`${meal.label} feeding time`}
                      className="timeField"
                      onChange={(event) => updateMeal(mealKey, { time: event.target.value })}
                      type="time"
                      value={meal.time}
                    />
                  ) : (
                    <span className="timePlaceholder">Paused</span>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="settingsSection" aria-labelledby="notificationsTitle">
            <header className="sectionHeader">
              <h2 className="sectionTitle" id="notificationsTitle">Notifications</h2>
            </header>

            <div className="fieldStack">
              {notificationOptions.map((option) => (
                <div className="checkboxRow" key={option}>
                  <label className="checkboxLabel">
                    <input
                      checked={notifications[option]}
                      className="checkboxInput"
                      onChange={() => toggleNotification(option)}
                      type="checkbox"
                    />
                    <span>{option}</span>
                  </label>
                </div>
              ))}
            </div>
          </section>

          <section className="settingsSection" aria-labelledby="defaultCarePlanTitle">
            <header className="sectionHeader">
              <h2 className="sectionTitle" id="defaultCarePlanTitle">Default Care Plan</h2>
            </header>

            <div className="planGrid">
              <label className="fieldGroup">
                <span className="fieldLabel">Care plan</span>
                <select
                  className="textField"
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
                  className="textField"
                  min="0"
                  onChange={(event) => setActivityGoal(event.target.value)}
                  step="5"
                  type="number"
                  value={activityGoal}
                />
              </label>
            </div>
          </section>

          <section className="settingsSection dangerSection" aria-labelledby="dangerZoneTitle">
            <header className="sectionHeader">
              <h2 className="sectionTitle" id="dangerZoneTitle">Danger Zone</h2>
            </header>

            <p className="dangerText">
              This clears every pet rock profile, saved check-in, and historical care record from Geode.
            </p>
            <button className="dangerButton" type="button">Delete all rocks and care history</button>
          </section>

          <div className="formActions">
            <button className="saveButton" type="submit">Save Changes</button>
          </div>
        </form>
      </div>
    </main>
  );
}
