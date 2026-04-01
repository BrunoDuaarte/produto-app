// app/page.tsx
//
// ╔══════════════════════════════════════════════════════════════╗
// ║                  SERVER-SIDE RENDERING (SSR)                ║
// ║                                                              ║
// ║  Este é um SERVER COMPONENT — executa APENAS no servidor.   ║
// ║  Quando o navegador pede esta página:                        ║
// ║    1. Next.js roda esta função no servidor Node.js           ║
// ║    2. Consulta o SQLite diretamente (sem fetch/API)          ║
// ║    3. Renderiza o HTML completo com os dados                 ║
// ║    4. Envia o HTML pronto ao navegador                       ║
// ║                                                              ║
// ║  O navegador NUNCA vê este código — apenas o HTML final.     ║
// ╚══════════════════════════════════════════════════════════════╝

import Link from 'next/link'
import { getAllProdutos, Produto } from '@/lib/db'
import { deletarProduto } from '@/lib/actions'
import BotaoExcluir from '@/components/BotaoExcluir'

// Força renderização dinâmica (sem cache) — garante dados sempre frescos
export const dynamic = 'force-dynamic'

// Mapa de cores por categoria
const categoriaCores: Record<string, string> = {
  Eletrônicos:  'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Roupas:       'bg-purple-500/10 text-purple-400 border-purple-500/20',
  Alimentos:    'bg-green-500/10 text-green-400 border-green-500/20',
  Móveis:       'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Livros:       'bg-rose-500/10 text-rose-400 border-rose-500/20',
  Esportes:     'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  Outros:       'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
}

function corCategoria(cat: string) {
  return categoriaCores[cat] ?? categoriaCores['Outros']
}

function statusEstoque(estoque: number) {
  if (estoque === 0)   return { label: 'Esgotado', cls: 'text-red-400' }
  if (estoque <= 5)    return { label: 'Crítico',  cls: 'text-amber-400' }
  if (estoque <= 20)   return { label: 'Baixo',    cls: 'text-yellow-400' }
  return { label: 'OK', cls: 'text-green-400' }
}

// ─── Página Principal (Server Component) ─────────────────────────────────────
export default function HomePage() {
  // ⬇️ Esta linha executa NO SERVIDOR — acesso direto ao SQLite
  console.log('[SERVIDOR] 🖥️  Renderizando página principal com SSR...')
  const produtos = getAllProdutos()
  console.log(`[SERVIDOR] 📦 ${produtos.length} produtos carregados do banco`)

  return (
    <div className="animate-fade-in">

      {/* ── Cabeçalho da Página ── */}
      <div className="flex items-end justify-between mb-10 border-b border-[#1e1e1e] pb-8">
        <div>
          <p className="text-xs text-[#e8ff47] font-mono tracking-[0.2em] uppercase mb-2">
            // Server-Side Rendering ativo
          </p>
          <h1
            className="text-4xl font-extrabold text-[#f0f0f0] leading-none"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Produtos
          </h1>
          <p className="text-sm text-[#555] mt-2 font-mono">
            {produtos.length} {produtos.length === 1 ? 'registro' : 'registros'} no banco
          </p>
        </div>

        <Link
          href="/produtos/novo"
          className="group flex items-center gap-2 border border-[#e8ff47]/30 text-[#e8ff47] text-xs font-semibold px-5 py-3 rounded-sm hover:bg-[#e8ff47] hover:text-[#0a0a0a] transition-all uppercase tracking-widest"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          <span className="text-lg leading-none">+</span>
          Cadastrar
        </Link>
      </div>

      {/* ── Badge SSR ── */}
      <div className="inline-flex items-center gap-2 border border-[#e8ff47]/20 bg-[#e8ff47]/5 rounded-sm px-3 py-1.5 mb-8">
        <span className="w-2 h-2 rounded-full bg-[#e8ff47] animate-pulse" />
        <span className="text-xs font-mono text-[#e8ff47]/70 tracking-widest">
          HTML GERADO NO SERVIDOR · DADOS DO SQLITE · ZERO FETCH NO CLIENTE
        </span>
      </div>

      {/* ── Lista Vazia ── */}
      {produtos.length === 0 && (
        <div className="flex flex-col items-center justify-center py-32 border border-dashed border-[#2a2a2a] rounded-sm">
          <p className="text-6xl mb-4">📦</p>
          <p className="text-[#555] font-mono text-sm">Nenhum produto cadastrado ainda.</p>
          <Link
            href="/produtos/novo"
            className="mt-6 text-xs text-[#e8ff47] border border-[#e8ff47]/30 px-4 py-2 rounded-sm hover:bg-[#e8ff47]/10 transition-colors font-mono"
          >
            Cadastrar o primeiro →
          </Link>
        </div>
      )}

      {/* ── Grade de Produtos ── */}
      {produtos.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {produtos.map((produto: Produto, i: number) => {
            const status = statusEstoque(produto.estoque)
            const stagger = `stagger-${Math.min(i + 1, 8)}`

            return (
              <div
                key={produto.id}
                className={`animate-slide-up ${stagger} group relative bg-[#111] border border-[#1e1e1e] rounded-sm hover:border-[#2a2a2a] hover:bg-[#141414] transition-all`}
              >
                {/* Linha superior colorida */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#e8ff47]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="p-5">
                  {/* ID + Categoria */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#333]">
                      #{String(produto.id).padStart(4, '0')}
                    </span>
                    <span className={`text-xs border px-2 py-0.5 rounded-sm font-mono ${corCategoria(produto.categoria)}`}>
                      {produto.categoria}
                    </span>
                  </div>

                  {/* Nome */}
                  <h2
                    className="text-lg font-bold text-[#f0f0f0] mb-1 leading-tight"
                    style={{ fontFamily: 'Syne, sans-serif' }}
                  >
                    {produto.nome}
                  </h2>

                  {/* Descrição */}
                  {produto.descricao && (
                    <p className="text-xs text-[#555] mb-4 line-clamp-2 leading-relaxed">
                      {produto.descricao}
                    </p>
                  )}

                  {/* Preço + Estoque */}
                  <div className="flex items-end justify-between mt-4 pt-4 border-t border-[#1a1a1a]">
                    <div>
                      <span
                        className="text-2xl font-bold text-[#e8ff47]"
                        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                      >
                        R$ {produto.preco.toFixed(2)}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs font-mono ${status.cls}`}>
                        {status.label}
                      </span>
                      <p className="text-xs text-[#444] font-mono">{produto.estoque} un.</p>
                    </div>
                  </div>
                </div>

                {/* Ações */}
                <div className="flex border-t border-[#1a1a1a]">
                  <Link
                    href={`/produtos/${produto.id}`}
                    className="flex-1 text-center text-xs text-[#666] hover:text-[#f0f0f0] hover:bg-[#161616] py-2.5 transition-all font-mono tracking-widest uppercase border-r border-[#1a1a1a]"
                  >
                    Ver
                  </Link>
                  <Link
                    href={`/produtos/${produto.id}/editar`}
                    className="flex-1 text-center text-xs text-[#666] hover:text-[#e8ff47] hover:bg-[#161616] py-2.5 transition-all font-mono tracking-widest uppercase border-r border-[#1a1a1a]"
                  >
                    Editar
                  </Link>
                  <BotaoExcluir id={produto.id} nome={produto.nome} />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
