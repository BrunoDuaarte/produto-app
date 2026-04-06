/**
 * app/loja/page.tsx
 */

import { getProdutoService } from '@/src/layers/business/produto.service'
import { toProdutoCard }     from '@/src/layers/presentation/view-models/produto.view-model'
import CardLoja              from '@/src/layers/presentation/components/loja/CardLoja'
import { CATEGORIAS }        from '@/src/shared/utils/constants'

export const dynamic = 'force-dynamic'

interface LojaPageProps {
  searchParams: {
    categoria?: string
  }
}

export default function LojaPage({ searchParams }: LojaPageProps) {
  const categoriaAtiva = searchParams.categoria ?? ''
  
  const service  = getProdutoService()
  const produtos = service.listar({ categoria: categoriaAtiva || undefined })
  const viewModels = produtos.map(toProdutoCard)

  return (
    <div className="animate-fade-in max-w-6xl mx-auto">

      {/* ── Banner/Hero da Loja ── */}
      <div className="text-center py-12 md:py-20 mb-8 border-b border-gray-200">
        <h1
          className="text-5xl md:text-6xl font-bold text-[#111111] tracking-tight mb-6"
          style={{ fontFamily: 'Outfit, sans-serif' }}
        >
          Nossa Vitrine
        </h1>
        <p className="text-lg text-[#71717A] max-w-2xl mx-auto leading-relaxed">
          Descubra nossa seleção premium de produtos. Qualidade imbatível e entrega imediata direto do nosso estoque para as suas mãos.
        </p>
      </div>

      {/* ── Filtros (Simplificados para Loja) ── */}
      <div className="flex flex-wrap justify-center gap-3 mb-16">
        <a
          href="/loja"
          className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
            categoriaAtiva === ''
              ? 'bg-black text-white shadow-lg'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          Lançamentos
        </a>
        {CATEGORIAS.map((cat) => (
          <a
            key={cat}
            href={`/loja?categoria=${encodeURIComponent(cat)}`}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
              categoriaAtiva === cat
                ? 'bg-black text-white shadow-lg'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {cat}
          </a>
        ))}
      </div>

      {/* ── Lista Vazia ── */}
      {viewModels.length === 0 && (
        <div className="text-center py-24">
          <div className="text-6xl mb-6 opacity-30 grayscale">🛒</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Nenhum produto encontrado
          </h3>
          <p className="text-gray-500">
            Estamos sem estoque para esta categoria no momento.
          </p>
        </div>
      )}

      {/* ── Grade de Produtos (Estilo Loja) ── */}
      {viewModels.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {viewModels.map((vm, i) => (
            <CardLoja key={vm.id} vm={vm} indice={i} />
          ))}
        </div>
      )}
    </div>
  )
}
