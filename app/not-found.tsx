// app/not-found.tsx
// Página 404 customizada

import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
      <p
        className="text-8xl font-extrabold text-[#1a1a1a] mb-4 select-none"
        style={{ fontFamily: 'Syne, sans-serif' }}
      >
        404
      </p>
      <p className="text-[#555] font-mono text-sm mb-6">Produto não encontrado no banco de dados.</p>
      <Link
        href="/"
        className="text-xs text-[#e8ff47] border border-[#e8ff47]/30 px-5 py-2.5 rounded-sm hover:bg-[#e8ff47]/10 transition-colors font-mono tracking-widest uppercase"
      >
        ← Voltar para Produtos
      </Link>
    </div>
  )
}
