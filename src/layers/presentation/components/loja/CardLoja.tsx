import Link from 'next/link'
import type { ProdutoCardVM } from '@/src/layers/presentation/view-models/produto.view-model'

export default function CardLoja({ vm, indice }: { vm: ProdutoCardVM; indice: number }) {
  const stagger = `stagger-${Math.min(indice + 1, 6)}`
  const esgotado = vm.estoqueTexto === 'Sem estoque'

  return (
    <div className={`animate-slide-up ${stagger} group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-black/5 hover:-translate-y-1 transition-all duration-500`}>
      
      {/* Imagem */}
      <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
        {vm.imagemUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={vm.imagemUrl}
            alt={vm.nome}
            className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${esgotado ? 'grayscale opacity-70' : ''}`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl opacity-50 grayscale">
            🛒
          </div>
        )}
        
        {/* Badges Overlay */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {esgotado && (
            <span className="bg-black text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
              Esgotado
            </span>
          )}
        </div>
      </div>

      {/* Conteúdo */}
      <div className="p-6 flex flex-col flex-1">
        <div className="mb-4">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">
            {vm.categoria}
          </span>
          <h2 className="text-xl font-bold text-gray-900 leading-snug line-clamp-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
            {vm.nome}
          </h2>
        </div>

        <div className="flex-1">
          {vm.descricao && (
            <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
              {vm.descricao}
            </p>
          )}
        </div>

        <div className="mt-6 pt-6 border-t border-gray-100 flex items-center justify-between">
          <span className="text-2xl font-bold text-black tracking-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
            {vm.precoFormatado}
          </span>

          <button
            disabled={esgotado}
            style={{ fontFamily: 'Inter, sans-serif' }}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
              esgotado
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-black text-white shadow-lg shadow-black/10 hover:bg-[#27272A] hover:scale-105 active:scale-95'
            }`}
          >
            {esgotado ? 'Indisponível' : 'Comprar'}
          </button>
        </div>
      </div>
    </div>
  )
}
