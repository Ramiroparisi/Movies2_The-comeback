import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useColorScheme } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

export type Theme = 'light' | 'dark'
export type ThemePreference = Theme | 'system'

interface ThemeContextValue {
  theme: Theme // el tema que se ve realmente
  preference: ThemePreference // lo que eligió el usuario
  setPreference: (preference: ThemePreference) => void
  toggleTheme: () => void
}

const STORAGE_KEY = 'theme'

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme tiene que usarse dentro de <ThemeProvider>')
  return context
}

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const systemScheme = useColorScheme()
  const [preference, setPreferenceState] = useState<ThemePreference>('system')

  // Al arrancar, leemos la preferencia guardada
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => {
        if (saved === 'light' || saved === 'dark' || saved === 'system') setPreferenceState(saved)
      })
      .catch(() => {})
  }, [])

  const theme: Theme =
    preference === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : preference

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next)
    AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {})
  }, [])

  // El botón del header elige explícitamente el tema opuesto al que se ve
  const toggleTheme = useCallback(() => {
    setPreference(theme === 'light' ? 'dark' : 'light')
  }, [theme, setPreference])

  const value = useMemo(
    () => ({ theme, preference, setPreference, toggleTheme }),
    [theme, preference, setPreference, toggleTheme]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
