import { useState, useCallback } from 'react';
import { UNIT_META, TOPIC_META } from '../data/units';

// ── useNavigation ─────────────────────────────
export function useNavigation() {
  const [activeUnit,  setActiveUnit]  = useState(null);
  const [activeTopic, setActiveTopic] = useState(null);

  const selectUnit = useCallback((unitId) => {
    setActiveUnit(unitId);
    setActiveTopic(TOPIC_META[unitId]?.[0]?.id ?? null);
  }, []);

  const selectTopic = useCallback((topicId) => {
    setActiveTopic(topicId);
  }, []);

  const goHome = useCallback(() => {
    setActiveUnit(null);
    setActiveTopic(null);
  }, []);

  const activeUnitMeta  = UNIT_META.find(u => u.id === activeUnit) ?? null;
  const activeTopicMeta = activeUnit
    ? TOPIC_META[activeUnit]?.find(t => t.id === activeTopic) ?? null
    : null;

  return { activeUnit, activeTopic, activeUnitMeta, activeTopicMeta, selectUnit, selectTopic, goHome };
}

// ── useAnimatedStep  ─────────────────────────
// Drives step-by-step animated walkthroughs
export function useAnimatedStep(steps, delayMs = 500) {
  const [current, setCurrent] = useState(-1);
  const [running, setRunning] = useState(false);

  const run = useCallback(async () => {
    setRunning(true);
    setCurrent(-1);
    for (let i = 0; i < steps.length; i++) {
      setCurrent(i);
      await new Promise(r => setTimeout(r, delayMs));
    }
    setRunning(false);
  }, [steps, delayMs]);

  const reset = useCallback(() => {
    setCurrent(-1);
    setRunning(false);
  }, []);

  return { current, running, run, reset };
}

// ── useBinaryInput  ─────────────────────────
export function useBinaryInput(initial = '1010') {
  const [value, setValue] = useState(initial);
  const sanitize = useCallback((v) => setValue(v.replace(/[^01]/g, '')), []);
  const decimal  = value ? parseInt(value, 2) : 0;
  return { value, setValue: sanitize, decimal };
}
