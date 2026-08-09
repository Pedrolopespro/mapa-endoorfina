import React, { createContext, useContext, useState } from 'react'
import type { AppState } from '../types'
import { initialState } from './initialState'

interface Ctx {
  state: AppState
  /** Aplica um patch parcial ao estado global. Simples de propósito — este
   * é um protótipo de fluxo, não uma arquitetura de produção. */
  patch: (partial: Partial<AppState>) => void
  reset: () => void
}

const AppStateContext = createContext<Ctx | null>(null)

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(initialState)

  const patch = (partial: Partial<AppState>) =>
    setState((prev) => ({ ...prev, ...partial }))

  const reset = () => setState(initialState)

  return (
    <AppStateContext.Provider value={{ state, patch, reset }}>
      {children}
    </AppStateContext.Provider>
  )
}

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState precisa estar dentro de <AppStateProvider>')
  return ctx
}
