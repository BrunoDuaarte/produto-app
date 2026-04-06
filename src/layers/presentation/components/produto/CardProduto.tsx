import Link from 'next/link'
import type { ProdutoCardVM } from '@/src/layers/presentation/view-models/produto.view-model'
import BotaoExcluir from '../ui/BotaoExcluir'

export default function CardProduto({ vm, indice }: { vm: ProdutoCardVM; indice: number }) {
  const stagger = `stagger-${Math.min(indice + 1, 6)}`

  // Badge da categoria: mais suave no tema limpo
  const badgeClasses = "bg-gray-50 text-gray-600 border border-gray-200"

  // Feedback de status de estoque clean
  const emEstoque = vm.estoqueTexto !== 'Sem estoque'
  const statusColor = emEstoque ? "text-emerald-600" : "text-rose-500"
  const dotColor = emEstoque ? "bg-emerald-500" : "bg-rose-500"

  // Placeholder elegante se não houver imagem
  const ImagemOuPlaceholder = vm.imagemUrl ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={vm.imagemUrl} alt={vm.nome} className="w-full h-48 object-cover border-b border-gray-100" />
  ) : (
    <div className="w-full h-48 bg-gray-50 flex items-center justify-center border-b border-gray-100">
      <span className="text-4xl">📦</span>
    </div>
  )

  return (
    <div
      className={`animate-slide-up ${stagger} group relative bg-white border border-[#E4E4E7] rounded-3xl shadow-sm hover:shadow-premium-hover hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden`}
    >
      {/* Imagem de topo */}
      <Link href={`/produtos/${vm.id}`} className="block relative bg-white">
         <div className="absolute top-4 left-4 z-10">
          <span className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-gray-700 shadow-sm border border-gray-200/50`}>
            {vm.categoria}
          </span>
         </div>
         {ImagemOuPlaceholder}
      </Link>

      <div className="p-6 flex-1 flex flex-col">
        {/* Informações Principais */}
        <div className="flex-1">
          <Link href={`/produtos/${vm.id}`}>
            <h2
              className="text-xl font-bold text-gray-900 mb-2 leading-snug line-clamp-2 hover:text-blue-600 transition-colors"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              {vm.nome}
            </h2>
          </Link>
          
          {vm.descricao && (
            <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-6">
              {vm.descricao}
            </p>
          )}
        </div>

        {/* Rodapé Interno: Preço e Estoque */}
        <div className="flex items-end justify-between">
          <div>
            <span
              className="text-2xl font-bold text-black tracking-tight"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {vm.precoFormatado}
            </span>
          </div>
          
          <div className="text-right flex flex-col items-end">
            <div className="flex items-center gap-1.5 mb-1.5">
              <span className={`w-2 h-2 rounded-full ${dotColor}`} />
              <span className={`text-[11px] font-bold tracking-wide ${statusColor}`}>
                {vm.status.label}
              </span>
            </div>
            <p className="text-xs text-gray-500 font-medium">
              {emEstoque ? vm.estoqueTexto : 'Indisponível'}
            </p>
          </div>
        </div>
      </div>

      {/* Ações Inteligentes Hover (Apenas aparecem suavemente) */}
      <div className="flex border-t border-gray-100 bg-gray-50/50">
        <Link
          href={`/produtos/${vm.id}/editar`}
          className="flex-1 text-center text-xs font-semibold text-gray-600 hover:text-blue-600 hover:bg-blue-50/50 py-4 transition-colors border-r border-gray-100"
        >
          EDITAR
        </Link>
        <BotaoExcluir id={vm.id} nome={vm.nome} />
      </div>
    </div>
  )
}
