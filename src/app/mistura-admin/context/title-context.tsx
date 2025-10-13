"use client"
import React, { createContext, useContext, useState } from 'react'

interface TitleContextValue {
  title: string
  setTitle: (title: string) => void
}

const TitleContext = createContext<TitleContextValue | undefined>(undefined)

export function TitleProvider({ children }: { children: React.ReactNode }) {
  const [title, setTitle] = useState<string>('Dashboard')
  return (
    <TitleContext.Provider value={{ title, setTitle }}>
      {children}
    </TitleContext.Provider>
  )
}

export function useTitle() {
  const ctx = useContext(TitleContext)
  if (!ctx) {
    throw new Error('useTitle must be used within a TitleProvider')
  }
  return ctx
}