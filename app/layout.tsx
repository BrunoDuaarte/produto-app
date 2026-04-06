// app/layout.tsx
// Layout raiz — envolve todas as páginas

import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'ProdutoApp — Premium Dashboard',
  description: 'Sistema de cadastro de produtos moderno e elegante',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-['Inter',sans-serif] antialiased">

        {/* ── Navbar Premium ── */}
        <header className="border-b border-[#E4E4E7] sticky top-0 z-50 bg-white/70 backdrop-blur-xl">
          <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-white text-sm font-bold font-mono">P</span>
              </div>
              <span
                className="text-sm font-semibold tracking-wide text-black"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                ProdutoApp
              </span>
            </Link>

            {/* Links */}
            <div className="flex items-center gap-6 text-sm">
              <Link
                href="/loja"
                className="font-medium text-black hover:opacity-70 transition-opacity"
              >
                Vitrine
              </Link>
              <div className="w-px h-4 bg-gray-200"></div>
              <Link
                href="/"
                className="text-[#71717A] hover:text-black transition-colors font-medium"
              >
                Admin
              </Link>
              <Link
                href="/produtos/novo"
                className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full hover:bg-[#27272A] hover:shadow-lg hover:shadow-black/10 transition-all font-medium"
              >
                <span className="text-lg leading-none font-light mb-[2px]">+</span>
                <span>Novo</span>
              </Link>
            </div>
          </nav>
        </header>

        {/* ── Conteúdo ── */}
        <main className="max-w-7xl mx-auto px-6 py-12">
          {children}
        </main>

        {/* ── Footer ── */}
        <footer className="border-t border-[#E4E4E7] mt-32 py-10 bg-white/40">
          <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
            <div className="w-6 h-6 bg-gray-100 rounded-md flex items-center justify-center mb-4">
              <span className="text-gray-400 text-[10px] font-bold font-mono">P</span>
            </div>
            <p className="text-xs text-[#A1A1AA] font-mono tracking-widest text-center">
              DESIGN PREMIUM · SSR ACELERADO
            </p>
          </div>
        </footer>

      </body>
    </html>
  )
}
