import Link         from 'next/link'
import { notFound } from 'next/navigation'
import { getProdutoService } from '@/src/layers/business/produto.service'
import { toDetalhesProduto } from '@/src/layers/presentation/view-models/produto.view-model'
import BotaoExcluir from '@/src/layers/presentation/components/ui/BotaoExcluir'
import { isAppError } from '@/src/shared/errors/app-error'

interface Props {
  params: { id: string }
}

export const dynamic = 'force-dynamic'

export default function DetalhesProdutoPage({ params }: Props) {
  const id = parseInt(params.id, 10)
  if (isNaN(id)) notFound()

  let vm
  try {
    const service = getProdutoService()
    const produto = service.buscarPorId(id)
    vm = toDetalhesProduto(produto)
  } catch (error) {
    if (isAppError(error) && error.statusCode === 404) notFound()
    throw error
  }

  return (
    <div className="max-w-3xl mx-auto animate-fade-in pb-12">

      {/* Breadcrumb Premium */}
      <nav className="flex items-center gap-2 mb-8 text-[13px] font-medium text-gray-400">
        <Link href="/" className="hover:text-black transition-colors px-2 py-1 -ml-2 rounded-md hover:bg-gray-100">
          Catálogo
        </Link>
        <span>/</span>
        <span className="text-black font-semibold tracking-widest uppercase text-[11px]">{vm.idFormatado}</span>
      </nav>

      {/* Badge Arquitetura */}
      <div className="inline-flex items-center gap-2 bg-gray-100 border border-gray-200 rounded-full px-3 py-1 mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
        <span className="text-[10px] font-semibold tracking-widest uppercase text-gray-500">
          SSR Renderizado (3 Camadas)
        </span>
      </div>

      {/* Card Principal */}
      <div className="bg-white border border-[#E4E4E7] rounded-3xl shadow-premium overflow-hidden">
        
        {/* Header Content */}
        <div className="p-8 md:p-10 border-b border-gray-100 flex flex-col md:flex-row gap-8 items-start">
          
          {/* Thumbnail grande no canto */}
          <div className="w-full md:w-64 h-64 shrink-0 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden">
            {vm.imagemUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={vm.imagemUrl} alt={vm.nome} className="w-full h-full object-cover" />
            ) : (
              <span className="text-6xl opacity-50">📦</span>
            )}
          </div>

          <div className="flex-1 w-full">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-gray-50 text-gray-600 border border-gray-200 text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full">
                    {vm.categoria}
                  </span>
                  <span className="text-gray-400 text-xs font-mono">{vm.idFormatado}</span>
                </div>
                
                <h1
                  className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  {vm.nome}
                </h1>
                
                {vm.descricao && (
                  <p className="text-base text-gray-500 leading-relaxed max-w-2xl">
                    {vm.descricao}
                  </p>
                )}
              </div>
              
              <div className="md:text-right shrink-0 bg-gray-50 px-6 py-5 rounded-2xl border border-gray-100">
                <p className="text-[11px] font-medium text-gray-400 uppercase tracking-widest mb-1.5">Preço Unitário</p>
                <p
                  className="text-3xl md:text-4xl font-bold text-black tracking-tight"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {vm.precoFormatado}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Informações Secundárias */}
        <div className="bg-gray-50/50 p-8 md:p-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            
            {/* Info Box */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-blue-50 text-blue-500 rounded-lg flex items-center justify-center">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                </div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Estoque</p>
              </div>
              <p className="text-xl font-bold text-gray-900 mt-1">
                {vm.estoqueTexto.replace(' unid.', '')}
                <span className="text-sm text-gray-400 font-medium ml-1">un.</span>
              </p>
              <p className={`text-xs font-medium mt-1.5 ${vm.estoqueTexto !== 'Sem estoque' ? "text-emerald-600" : "text-rose-500"}`}>
                {vm.status.label}
              </p>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-purple-50 text-purple-500 rounded-lg flex items-center justify-center">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
                </div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Categoria</p>
              </div>
              <p className="text-base font-semibold text-gray-900 mt-2">{vm.categoria}</p>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm sm:col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-orange-50 text-orange-500 rounded-lg flex items-center justify-center">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Cadastro</p>
              </div>
              <p className="text-base font-semibold text-gray-900 mt-2">{vm.criadoEmFormatado}</p>
            </div>

          </div>
        </div>

        {/* Ações Inferiores */}
        <div className="flex border-t border-gray-100 bg-white">
          <Link
            href="/"
            className="flex-1 text-center text-xs font-semibold text-gray-400 hover:text-black hover:bg-gray-50 py-4 transition-colors border-r border-gray-100"
          >
            ← VOLTAR
          </Link>
          <Link
            href={`/produtos/${vm.id}/editar`}
            className="flex-1 text-center text-xs font-semibold text-gray-400 hover:text-blue-600 hover:bg-blue-50/50 py-4 transition-colors border-r border-gray-100"
          >
            EDITAR PRODUTO
          </Link>
          <div className="flex-1 flex">
            <BotaoExcluir id={vm.id} nome={vm.nome} />
          </div>
        </div>
        
      </div>
    </div>
  )
}
