// app/layout.tsx
// Layout raiz — envolve todas as páginas
// Server Component por padrão no Next.js App Router

import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'ProdutoApp — Cadastro de Produtos',
  description: 'Sistema de cadastro de produtos com Next.js, SSR e SQLite',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-[#0a0a0a] text-[#f0f0f0] font-['DM_Sans',sans-serif]">

        {/* ── Navbar ── */}
        <header className="border-b border-[#1e1e1e] sticky top-0 z-50 backdrop-blur-md bg-[#0a0a0a]/80">
          <nav className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-7 h-7 bg-[#e8ff47] rounded-sm flex items-center justify-center">
                <span className="text-[#0a0a0a] text-xs font-bold font-mono">P</span>
              </div>
              <span
                className="text-sm font-bold tracking-widest uppercase text-[#f0f0f0] group-hover:text-[#e8ff47] transition-colors"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                ProdutoApp
              </span>
            </Link>

            {/* Links */}
            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="text-xs text-[#888] hover:text-[#f0f0f0] transition-colors uppercase tracking-widest"
              >
                Produtos
              </Link>
              <Link
                href="/produtos/novo"
                className="flex items-center gap-2 bg-[#e8ff47] text-[#0a0a0a] text-xs font-semibold px-4 py-2 rounded-sm hover:bg-[#c8dc30] transition-colors uppercase tracking-widest"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                <span>+</span> Novo
              </Link>
            </div>
          </nav>
        </header>

        {/* ── Conteúdo ── */}
        <main className="max-w-6xl mx-auto px-6 py-10">
          {children}
        </main>

        {/* ── Footer ── */}
        <footer className="border-t border-[#1e1e1e] mt-20 py-6 text-center">
          <p className="text-xs text-[#444] font-mono tracking-widest">
            PRODUTOAPP · NEXT.JS + SQLITE + SSR · ARQUITETURA DE SOFTWARE
          </p>
        </footer>

      </body>
    </html>
  )
}
