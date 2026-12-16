'use client';

import { useCallback, useEffect, useState } from 'react';
import { afterChoice, afterDismiss, isIOS } from './install';
import { consumeNativeInstallEvent, nativeInstallEvent, onInstallChange, readInstallState, runningStandalone, writeInstallState } from './native';

/**
 * How this device can install MINO right now, from the one shared install state (never a second event listener).
 *  - installed: running as the app, or the browser reported it was installed and offers nothing new
 *  - native: the browser gave us its install prompt (Chromium); `install()` opens it from a tap
 *  - ios: Safari on iPhone or iPad has no install prompt; the person must use Share, then Add to Home Screen
 *  - manual: any other browser: the browser menu has "Install app" or "Add to Home screen"
 *  - unknown: not decided yet (server render, first paint)
 */
export type InstallMode = 'unknown' | 'installed' | 'native' | 'ios' | 'manual';

export function useInstall(): { mode: InstallMode; install: () => Promise<'accepted' | 'dismissed' | 'unavailable'> } {
  const [mode, setMode] = useState<InstallMode>('unknown');
  const [tick, setTick] = useState(0);

  useEffect(() => onInstallChange(() => setTick((n) => n + 1)), []);

  useEffect(() => {
    if (runningStandalone()) return setMode('installed');
    // The browser only fires its install event when the app is not installed, so an event beats a stored "installed" note
    // (the person may have uninstalled since).
    if (nativeInstallEvent()) return setMode('native');
    if (readInstallState().installedAt) return setMode('installed');
    setMode(isIOS(navigator.userAgent, navigator.maxTouchPoints) ? 'ios' : 'manual');
  }, [tick]);

  const install = useCallback(async () => {
    const ev = nativeInstallEvent();
    if (!ev) return 'unavailable' as const;
    try {
      await ev.prompt();
      const { outcome } = await ev.userChoice;
      writeInstallState(afterChoice(readInstallState(), outcome, Date.now()));
      return outcome;
    } catch {
      writeInstallState(afterDismiss(readInstallState(), Date.now()));
      return 'dismissed' as const;
    } finally {
      consumeNativeInstallEvent();
    }
  }, []);

  return { mode, install };
}
