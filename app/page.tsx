/**
 * app/page.tsx (Premium)
 */

import Link from 'next/link'
import { Suspense }       from 'react'
import { parseFiltros }   from '@/controllers/produto.controller'
import { getProdutoService } from '@/src/layers/business/produto.service'
import { toProdutoCard }  from '@/src/layers/presentation/view-models/produto.view-model'
import CardProduto        from '@/src/layers/presentation/components/produto/CardProduto'
import FiltroProdutos     from '@/src/layers/presentation/components/produto/FiltroProdutos'

export const dynamic = 'force-dynamic'

interface HomePageProps {
  searchParams: {
    busca?:     string
    categoria?: string
    pagina?:    string
  }
}

export default function HomePage({ searchParams }: HomePageProps) {
  const filtros   = parseFiltros(searchParams)
  const service   = getProdutoService()
  const produtos  = service.listar(filtros)
  const viewModels = produtos.map(toProdutoCard)

  return (
    <div className="animate-fade-in">

      {/* ── Cabeçalho Premium ── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6 border-b border-[#E4E4E7] pb-8">
        <div>
          <div className="inline-flex items-center gap-2 bg-gray-100 border border-gray-200 rounded-full px-3 py-1 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
            <span className="text-[10px] font-semibold tracking-widest uppercase text-gray-500">
              Arquitetura de 3 Camadas
            </span>
          </div>
          
          <h1
            className="text-4xl md:text-5xl font-bold text-[#111111] tracking-tight mb-2"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Estoque
          </h1>
          <p className="text-sm text-[#71717A] max-w-md leading-relaxed">
            Gerencie seus produtos, controle quantidades e monitore seu catálogo em tempo real.
            <span className="block mt-1 font-medium text-black">
              {produtos.length} {produtos.length === 1 ? 'resultado' : 'resultados'}
            </span>
          </p>
        </div>

        <Link
          href="/produtos/novo"
          className="group flex flex-none items-center justify-center gap-2 bg-black text-white text-sm font-medium px-6 py-3 rounded-xl hover:bg-[#27272A] hover:shadow-xl hover:shadow-black/10 transition-all active:scale-[0.98]"
        >
          <span className="text-lg leading-none font-light mb-[2px]">+</span>
          Adicionar Item
        </Link>
      </div>

      {/* ── Filtros ── */}
      <Suspense fallback={<div className="h-12 bg-gray-100 rounded-lg animate-pulse mb-8" />}>
        <FiltroProdutos totalResultados={produtos.length} />
      </Suspense>

      {/* ── Lista Vazia ── */}
      {viewModels.length === 0 && (
        <div className="flex flex-col items-center justify-center py-28 bg-white border border-[#E4E4E7] rounded-2xl shadow-sm mt-8">
          <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4 border border-gray-100">
            <span className="text-2xl">📦</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>Nenhum produto</h3>
          <p className="text-sm text-[#71717A] max-w-sm text-center px-4 leading-relaxed">
            {filtros.busca || filtros.categoria
              ? 'Não encontramos nenhum produto combinando com esses filtros.'
              : 'Seu catálogo está vazio. Comece a adicionar produtos para vê-los aqui.'
            }
          </p>
          {!filtros.busca && !filtros.categoria && (
            <Link
              href="/produtos/novo"
              className="mt-6 text-sm font-medium text-black bg-gray-100 hover:bg-gray-200 px-5 py-2.5 rounded-lg transition-colors"
            >
              Criar o primeiro produto
            </Link>
          )}
        </div>
      )}

      {/* ── Grade de Cards Premium ── */}
      {viewModels.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
          {viewModels.map((vm, i) => (
            <CardProduto key={vm.id} vm={vm} indice={i} />
          ))}
        </div>
      )}
    </div>
  )
}
