'use client'

import { useEffect, useState } from 'react'

export function DemoNotice() {
  const [isVisible, setIsVisible] = useState(false)
  const storageKey = 'demoNoticeDismissed'

  useEffect(() => {
    try {
      const dismissed = typeof window !== 'undefined' ? sessionStorage.getItem(storageKey) : 'true'
      setIsVisible(!dismissed)
    } catch {
      setIsVisible(true)
    }
  }, [])

  function dismiss() {
    try {
      sessionStorage.setItem(storageKey, 'true')
    } catch {}
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="w-full bg-amber-100 text-amber-900 dark:bg-amber-200/20 dark:text-amber-200 border-b border-amber-200/50 dark:border-amber-200/30">
      <div className="container mx-auto px-4 py-2 text-sm flex items-center justify-between gap-4">
        <p className="leading-relaxed">
          Este site é <span className="font-semibold">apenas uma demonstração</span>. Algumas funcionalidades estão inativas e os dados são fictícios.
        </p>
        <button
          type="button"
          aria-label="Fechar aviso"
          onClick={dismiss}
          className="shrink-0 inline-flex items-center justify-center rounded-md px-2 py-1 text-xs font-medium text-amber-900/80 hover:text-amber-900 hover:bg-amber-200/60 dark:text-amber-200/80 dark:hover:text-amber-200 dark:hover:bg-amber-200/20 border border-transparent"
        >
          Fechar
        </button>
      </div>
    </div>
  )
}


