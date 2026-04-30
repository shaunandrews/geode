import { useEffect, useState } from 'react';
import RockRoster from './screens/RockRoster.jsx';
import WellnessDashboard from './screens/WellnessDashboard.jsx';
import CareSettings from './screens/CareSettings.jsx';

const SCREENS = {
  '#roster': { label: 'Rock Roster', component: RockRoster },
  '#dashboard': { label: 'Wellness Dashboard', component: WellnessDashboard },
  '#settings': { label: 'Care Settings', component: CareSettings },
};

export default function App() {
  const [hash, setHash] = useState(window.location.hash || '#roster');

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash || '#roster');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const screen = SCREENS[hash] || SCREENS['#roster'];
  const Screen = screen.component;

  return (
    <div>
      <nav style={{ padding: 12, borderBottom: '1px solid #ddd', display: 'flex', gap: 12 }}>
        {Object.entries(SCREENS).map(([h, s]) => (
          <a key={h} href={h}>{s.label}</a>
        ))}
      </nav>
      <Screen />
    </div>
  );
}
