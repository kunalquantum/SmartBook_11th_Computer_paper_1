import { useNavigation }   from './hooks';
import { Sidebar, Topbar } from './components/layout';
import HomeScreen           from './features/HomeScreen';
import UnitPage             from './features/UnitPage';
import './styles/globals.css';
import styles               from './App.module.css';

export default function App() {
  const { activeUnit, activeTopic, activeUnitMeta, activeTopicMeta, selectUnit, selectTopic, goHome } = useNavigation();

  return (
    <div className={styles.app}>
      <Sidebar
        activeUnit={activeUnit}
        activeTopic={activeTopic}
        onUnitSelect={selectUnit}
        onTopicSelect={selectTopic}
        onHome={goHome}
      />
      <div className={styles.main}>
        <Topbar
          activeUnitMeta={activeUnitMeta}
          activeTopicMeta={activeTopicMeta}
          onHome={goHome}
        />
        <main className={styles.content}>
          {activeUnit && activeUnitMeta
            ? <UnitPage unitMeta={activeUnitMeta} activeTopic={activeTopic} onTopicSelect={selectTopic} />
            : <HomeScreen onUnitSelect={selectUnit} />
          }
        </main>
      </div>
    </div>
  );
}
