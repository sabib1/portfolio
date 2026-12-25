import { useEffect } from 'react';

// Only animate the thumb color: leave the dialog's entrance/exit animation alone.
export const ScrollbarEffects = () => {
  useEffect(() => {
    const active = new Map();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const forcedColors = window.matchMedia('(forced-colors: active)');

    const startPulse = (target) => {
      if (reducedMotion.matches || forcedColors.matches || !target.animate) return null;
      const pulse = target.animate([
        { '--scrollbar-thumb': '#aebea0' },
        { '--scrollbar-thumb': '#eef0e7' },
        { '--scrollbar-thumb': '#aebea0' },
      ], { duration: 1400, iterations: Infinity, easing: 'ease-in-out' });
      pulse.id = 'scrollbar-thumb-pulse';
      return pulse;
    };

    const stop = (target) => {
      const state = active.get(target);
      if (!state) return;
      window.clearTimeout(state.timer);
      state.pulse?.cancel();
      delete target.dataset.scrollActive;
      active.delete(target);
    };

    const onScroll = (event) => {
      const target = event.target === document ? document.documentElement : event.target;
      if (!(target instanceof HTMLElement)) return;
      if (target !== document.documentElement && !target.matches('.portfolio-modal')) return;

      let state = active.get(target);
      if (!state) {
        target.dataset.scrollActive = 'true';
        state = { pulse: startPulse(target), timer: null };
        active.set(target, state);
      }
      window.clearTimeout(state.timer);
      state.timer = window.setTimeout(() => stop(target), 650);
    };

    const onPreferenceChange = () => {
      active.forEach((state, target) => {
        state.pulse?.cancel();
        state.pulse = startPulse(target);
      });
    };

    // Capturing also receives scroll events from portalled project dialogs.
    document.addEventListener('scroll', onScroll, { passive: true, capture: true });
    reducedMotion.addEventListener('change', onPreferenceChange);
    forcedColors.addEventListener('change', onPreferenceChange);
    return () => {
      document.removeEventListener('scroll', onScroll, true);
      reducedMotion.removeEventListener('change', onPreferenceChange);
      forcedColors.removeEventListener('change', onPreferenceChange);
      [...active.keys()].forEach(stop);
    };
  }, []);
  return null;
};