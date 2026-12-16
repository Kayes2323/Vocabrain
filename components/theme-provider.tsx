'use client'

import * as React from 'react'
import {
  ThemeProvider as NextThemesProvider,
  useTheme,
  type ThemeProviderProps,
} from 'next-themes'

/** The browser/PWA bar colour for each resolved theme (matches --background in app/globals.css). */
const BAR_COLOR = { light: '#fafafc', dark: '#080e20' } as const

/**
 * The one theme source for the whole app. next-themes stores the choice ('light' | 'dark', or nothing for "System") under
 * `mino-theme` in localStorage and sets the `dark` class on <html> before first paint, so a student never sees the wrong theme
 * flash. "System" follows the device and reacts when the device changes. Nothing else reads or writes the theme.
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider {...props}>
      <BarColorSync />
      {children}
    </NextThemesProvider>
  )
}

/** Keeps the browser bar colour in step with the theme actually showing (the viewport meta only knows the device setting). */
function BarColorSync() {
  const { resolvedTheme } = useTheme()
  React.useEffect(() => {
    if (resolvedTheme !== 'light' && resolvedTheme !== 'dark') return
    // Change the existing tags' colour in place (they belong to React's head, so they must not be removed), and add one only if none exist.
    const metas = Array.from(document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]'))
    if (metas.length === 0) {
      const meta = document.createElement('meta')
      meta.name = 'theme-color'
      document.head.appendChild(meta)
      metas.push(meta)
    }
    metas.forEach((m) => m.setAttribute('content', BAR_COLOR[resolvedTheme]))
  }, [resolvedTheme])
  return null
}

export type ThemeChoice = 'light' | 'dark' | 'system'

/** The student's choice (`system` when they never picked one), what is showing now, and a setter with a short colour fade. */
export function useThemeChoice(): { choice: ThemeChoice; resolved: 'light' | 'dark'; mounted: boolean; setChoice: (c: ThemeChoice) => void } {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])
  const setChoice = React.useCallback(
    (c: ThemeChoice) => {
      const root = document.documentElement
      root.classList.add('theme-fade')
      setTheme(c)
      window.setTimeout(() => root.classList.remove('theme-fade'), 250)
    },
    [setTheme],
  )
  // Before mount the server cannot know the choice, so report "system" and let the real value arrive after hydration.
  const choice: ThemeChoice = mounted && (theme === 'light' || theme === 'dark') ? theme : 'system'
  return { choice, resolved: resolvedTheme === 'dark' ? 'dark' : 'light', mounted, setChoice }
}
