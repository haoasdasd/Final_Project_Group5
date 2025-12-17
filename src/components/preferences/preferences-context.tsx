/* eslint-disable react-refresh/only-export-components */
import * as React from "react"
import type { SeasonEffect } from "@/components/effects/season-overlay"

export type EffectIntensity = "low" | "medium" | "high"

export type Preferences = {
  seasonEffect: SeasonEffect
  intensity: EffectIntensity
}

export type PreferencesContextValue = {
  prefs: Preferences
  setSeasonEffect: (v: SeasonEffect) => void
  setIntensity: (v: EffectIntensity) => void
}

const STORAGE_KEY = "ui_prefs_v1"

const defaultPrefs: Preferences = {
  seasonEffect: "off",
  intensity: "medium",
}

const PreferencesContext = React.createContext<PreferencesContextValue | null>(null)

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = React.useState<Preferences>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return defaultPrefs
      const parsed = JSON.parse(raw) as Partial<Preferences>
      return { ...defaultPrefs, ...parsed }
    } catch {
      return defaultPrefs
    }
  })

  React.useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
    } catch {
      // ignore
    }
  }, [prefs])

  const setSeasonEffect = React.useCallback((v: SeasonEffect) => {
    setPrefs((p) => ({ ...p, seasonEffect: v }))
  }, [])

  const setIntensity = React.useCallback((v: EffectIntensity) => {
    setPrefs((p) => ({ ...p, intensity: v }))
  }, [])

  const value = React.useMemo(
    () => ({ prefs, setSeasonEffect, setIntensity }),
    [prefs, setSeasonEffect, setIntensity]
  )

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}

export function usePreferences() {
  const ctx = React.useContext(PreferencesContext)
  if (!ctx) throw new Error("usePreferences must be used within PreferencesProvider")
  return ctx
}
