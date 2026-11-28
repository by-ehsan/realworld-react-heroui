// src/features/theme/ThemeProvider.tsx
import { useCallback, useEffect, useMemo, useState, type PropsWithChildren } from 'react'
import { localStorageKey } from '../../constant/localStorageKey'
import { readStorage, setStorage } from '../../utility/storage'
import { ThemeContext } from './ThemeContext'
import type { Theme } from './types'

function getInitialTheme(): Theme {
  const storedTheme = readStorage<Theme>(localStorageKey.THEME_KEY)

  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    setStorage(localStorageKey.THEME_KEY, theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }, [])

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
    }),
    [theme, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
