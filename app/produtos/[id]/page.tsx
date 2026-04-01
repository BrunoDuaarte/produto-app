// app/produtos/[id]/page.tsx
// Página de detalhe de um produto — SSR com parâmetro dinâmico
// O ID vem da URL e os dados são buscados no servidor antes do HTML ser enviado

import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProdutoById } from '@/lib/db'
import BotaoExcluir from '@/components/BotaoExcluir'

interface Props {
  params: { id: string }
}

export const dynamic = 'force-dynamic'

export default function DetalhesProdutoPage({ params }: Props) {
  const id = parseInt(params.id, 10)

  // Validação do ID
  if (isNaN(id)) notFound()

  // ⬇️ Busca no servidor antes de renderizar — isso é SSR
  console.log('[SERVIDOR] 🖥️  Renderizando detalhe do produto ID:', id)
  const produto = getProdutoById(id)

  if (!produto) notFound()

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-8 text-xs font-mono text-[#444]">
        <Link href="/" className="hover:text-[#888] transition-colors">Produtos</Link>
        <span>/</span>
        <span className="text-[#888] font-mono">#{String(produto.id).padStart(4, '0')}</span>
      </div>

      {/* Badge SSR */}
      <div className="inline-flex items-center gap-2 border border-[#e8ff47]/20 bg-[#e8ff47]/5 rounded-sm px-3 py-1.5 mb-6">
        <span className="w-1.5 h-1.5 rounded-full bg-[#e8ff47]" />
        <span className="text-xs font-mono text-[#e8ff47]/60 tracking-widest">
          SSR · DADOS DO SERVIDOR
        </span>
      </div>

      {/* Card do Produto */}
      <div className="bg-[#111] border border-[#1e1e1e] rounded-sm overflow-hidden">

        {/* Header do card */}
        <div className="px-6 pt-6 pb-4 border-b border-[#1a1a1a]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-[#333] block mb-1">
                #{String(produto.id).padStart(4, '0')} · {produto.categoria}
              </span>
              <h1
                className="text-3xl font-extrabold text-[#f0f0f0] leading-tight"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                {produto.nome}
              </h1>
            </div>
            <div className="text-right shrink-0">
              <p
                className="text-3xl font-bold text-[#e8ff47]"
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                R$ {produto.preco.toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        {/* Corpo */}
        <div className="p-6 space-y-5">

          {/* Descrição */}
          {produto.descricao && (
            <div>
              <p className="text-xs font-mono text-[#444] uppercase tracking-widest mb-2">Descrição</p>
              <p className="text-sm text-[#999] leading-relaxed">{produto.descricao}</p>
            </div>
          )}

          {/* Metadados */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Categoria', value: produto.categoria },
              { label: 'Estoque',   value: `${produto.estoque} unidades` },
              { label: 'ID',        value: `#${String(produto.id).padStart(4, '0')}` },
              {
                label: 'Cadastrado',
                value: new Date(produto.criado_em).toLocaleDateString('pt-BR', {
                  day: '2-digit', month: 'long', year: 'numeric'
                })
              },
            ].map(({ label, value }) => (
              <div key={label} className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-sm p-3">
                <p className="text-xs font-mono text-[#444] uppercase tracking-widest mb-1">{label}</p>
                <p className="text-sm text-[#ccc] font-mono">{value}</p>
              </div>
            ))}
          </div>

        </div>

        {/* Ações */}
        <div className="flex border-t border-[#1a1a1a]">
          <Link
            href="/"
            className="flex-1 text-center text-xs text-[#555] hover:text-[#888] hover:bg-[#0d0d0d] py-3 transition-all font-mono tracking-widest uppercase border-r border-[#1a1a1a]"
          >
            ← Voltar
          </Link>
          <Link
            href={`/produtos/${produto.id}/editar`}
            className="flex-1 text-center text-xs text-[#555] hover:text-[#e8ff47] hover:bg-[#0d0d0d] py-3 transition-all font-mono tracking-widest uppercase border-r border-[#1a1a1a]"
          >
            Editar
          </Link>
          <BotaoExcluir id={produto.id} nome={produto.nome} />
        </div>
      </div>

    </div>
  )
}
