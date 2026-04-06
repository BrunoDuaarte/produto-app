'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useTransition } from 'react'
import { CATEGORIAS } from '@/src/shared/utils/constants'

export default function FiltroProdutos({ totalResultados }: { totalResultados?: number }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const buscaAtual = searchParams.get('busca') ?? ''
  const categoriaAtual = searchParams.get('categoria') ?? ''

  const [busca, setBusca] = useState(buscaAtual)

  function aplicarFiltro(novaBusca: string, novaCategoria: string) {
    const params = new URLSearchParams()
    if (novaBusca) params.set('busca', novaBusca)
    if (novaCategoria) params.set('categoria', novaCategoria)

    startTransition(() => {
      router.push(`/?${params.toString()}`)
    })
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    aplicarFiltro(busca, categoriaAtual)
  }

  function handleLimpar() {
    setBusca('')
    aplicarFiltro('', '')
  }

  return (
    <div className="bg-white border border-[#E4E4E7] rounded-2xl p-5 mb-8 shadow-sm">
      <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 lg:items-center">
        
        {/* Input de Busca Moderno */}
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </div>
          <input
            type="text"
            placeholder="Buscar produtos por nome ou ID..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl pl-11 pr-4 py-3 focus:bg-white transition-colors"
          />
        </div>

        <div className="hidden md:block w-px h-10 bg-gray-200 mx-2" />

        {/* Categoria Pills */}
        <div className="flex-1 flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide items-center">
          <button
            type="button"
            onClick={() => aplicarFiltro(busca, '')}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition-all ${
              categoriaAtual === ''
                ? 'bg-black text-white shadow-md shadow-black/10'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            Todas
          </button>
          
          {CATEGORIAS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => aplicarFiltro(busca, cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition-all ${
                categoriaAtual === cat
                  ? 'bg-black text-white shadow-md shadow-black/10'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Botão Limpar / Loading (se tiver filtros aplicados) */}
        {(buscaAtual || categoriaAtual) && (
          <button
            type="button"
            onClick={handleLimpar}
            className="whitespace-nowrap text-xs font-semibold text-gray-500 hover:text-black py-2 px-3 transition-colors"
          >
            {isPending ? 'Atualizando...' : 'Limpar filtros'}
          </button>
        )}
      </form>
    </div>
  )
}
