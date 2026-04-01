// app/produtos/[id]/editar/page.tsx
// Página de edição — SSR carrega os dados atuais para pré-preencher o formulário

import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProdutoById } from '@/lib/db'
import { atualizarProduto } from '@/lib/actions'

const CATEGORIAS = ['Eletrônicos', 'Roupas', 'Alimentos', 'Móveis', 'Livros', 'Esportes', 'Outros']

interface Props {
  params: { id: string }
}

export const dynamic = 'force-dynamic'

export default function EditarProdutoPage({ params }: Props) {
  const id = parseInt(params.id, 10)
  if (isNaN(id)) notFound()

  console.log('[SERVIDOR] 🖥️  Renderizando edição do produto ID:', id)
  const produto = getProdutoById(id)
  if (!produto) notFound()

  // Cria uma Server Action com o ID vinculado via bind
  const atualizar = atualizarProduto.bind(null, id)

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-8 text-xs font-mono text-[#444]">
        <Link href="/" className="hover:text-[#888] transition-colors">Produtos</Link>
        <span>/</span>
        <Link href={`/produtos/${id}`} className="hover:text-[#888] transition-colors">
          #{String(id).padStart(4, '0')}
        </Link>
        <span>/</span>
        <span className="text-[#888]">Editar</span>
      </div>

      <div className="mb-8">
        <p className="text-xs text-[#e8ff47] font-mono tracking-[0.2em] uppercase mb-2">
          // Edição via Server Action
        </p>
        <h1
          className="text-3xl font-extrabold text-[#f0f0f0]"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Editar Produto
        </h1>
        <p className="text-xs text-[#444] mt-1 font-mono truncate">
          {produto.nome}
        </p>
      </div>

      {/* Formulário pré-preenchido */}
      <form
        action={atualizar}
        className="bg-[#111] border border-[#1e1e1e] rounded-sm overflow-hidden"
      >
        <div className="p-6 space-y-5">

          <div>
            <label className="block text-xs font-mono text-[#888] uppercase tracking-widest mb-2">
              Nome do Produto <span className="text-[#e8ff47]">*</span>
            </label>
            <input
              type="text"
              name="nome"
              required
              defaultValue={produto.nome}
              className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-[#f0f0f0] text-sm px-4 py-3 rounded-sm placeholder-[#333] focus:border-[#e8ff47] transition-colors font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-[#888] uppercase tracking-widest mb-2">
              Descrição
            </label>
            <textarea
              name="descricao"
              rows={3}
              defaultValue={produto.descricao ?? ''}
              className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-[#f0f0f0] text-sm px-4 py-3 rounded-sm placeholder-[#333] focus:border-[#e8ff47] transition-colors resize-none font-mono leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-[#888] uppercase tracking-widest mb-2">
                Preço (R$) <span className="text-[#e8ff47]">*</span>
              </label>
              <input
                type="number"
                name="preco"
                required
                min="0"
                step="0.01"
                defaultValue={produto.preco}
                className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-[#f0f0f0] text-sm px-4 py-3 rounded-sm placeholder-[#333] focus:border-[#e8ff47] transition-colors font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-[#888] uppercase tracking-widest mb-2">
                Estoque (un.) <span className="text-[#e8ff47]">*</span>
              </label>
              <input
                type="number"
                name="estoque"
                required
                min="0"
                defaultValue={produto.estoque}
                className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-[#f0f0f0] text-sm px-4 py-3 rounded-sm placeholder-[#333] focus:border-[#e8ff47] transition-colors font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-[#888] uppercase tracking-widest mb-2">
              Categoria <span className="text-[#e8ff47]">*</span>
            </label>
            <select
              name="categoria"
              required
              defaultValue={produto.categoria}
              className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-[#f0f0f0] text-sm px-4 py-3 rounded-sm focus:border-[#e8ff47] transition-colors font-mono appearance-none cursor-pointer"
            >
              {CATEGORIAS.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

        </div>

        <div className="flex items-center justify-between px-6 py-4 bg-[#0d0d0d] border-t border-[#1a1a1a]">
          <Link
            href={`/produtos/${id}`}
            className="text-xs font-mono text-[#555] hover:text-[#888] transition-colors tracking-widest uppercase"
          >
            ← Cancelar
          </Link>
          <button
            type="submit"
            className="bg-[#e8ff47] text-[#0a0a0a] text-xs font-bold px-6 py-3 rounded-sm hover:bg-[#c8dc30] active:scale-95 transition-all uppercase tracking-widest"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Salvar Alterações
          </button>
        </div>
      </form>

    </div>
  )
}
