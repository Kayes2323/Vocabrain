/**
 * Device-local draft autosave for Writing Studio. A draft lives only in this
 * browser (localStorage); it is never sent anywhere and is removed as soon as
 * the answer is handed in. Every read and write is guarded because storage can
 * be blocked (private window, quota).
 */
const PREFIX = 'mino.ws.draft.';

export function readDraft(key: string): string {
  try {
    return window.localStorage.getItem(PREFIX + key) ?? '';
  } catch {
    return '';
  }
}

export function writeDraft(key: string, text: string): void {
  try {
    if (text.trim().length === 0) window.localStorage.removeItem(PREFIX + key);
    else window.localStorage.setItem(PREFIX + key, text);
  } catch {
    /* storage unavailable: the draft just lives in memory */
  }
}

export function clearDraft(key: string): void {
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch {
    /* ignore */
  }
}
