'use client'
/**
 * app/error.tsx
 *
 * Error boundary global do Next.js App Router.
 * Captura erros inesperados em Server Components e exibe uma UI amigável.
 */

import { useEffect } from 'react'
import Link from 'next/link'

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Em produção, enviaria para um serviço de monitoramento (Sentry, etc.)
    console.error('[ERROR BOUNDARY]', error)
  }, [error])

  return (
    <div className="flex flex-col items-center justify-center py-32 animate-fade-in">
      <p className="text-6xl mb-6">⚠</p>
      <h2
        className="text-2xl font-bold text-[#f0f0f0] mb-2"
        style={{ fontFamily: 'Syne, sans-serif' }}
      >
        Algo deu errado
      </h2>
      <p className="text-sm text-[#555] font-mono mb-8 max-w-md text-center">
        {process.env.NODE_ENV === 'development'
          ? error.message
          : 'Ocorreu um erro inesperado. Tente novamente.'
        }
      </p>

      <div className="flex gap-3">
        <button
          onClick={reset}
          className="text-xs text-[#e8ff47] border border-[#e8ff47]/30 px-5 py-2.5 rounded-sm hover:bg-[#e8ff47]/10 transition-colors font-mono uppercase tracking-widest"
        >
          Tentar novamente
        </button>
        <Link
          href="/"
          className="text-xs text-[#666] border border-[#2a2a2a] px-5 py-2.5 rounded-sm hover:border-[#444] transition-colors font-mono uppercase tracking-widest"
        >
          Ir para listagem
        </Link>
      </div>
    </div>
  )
}
