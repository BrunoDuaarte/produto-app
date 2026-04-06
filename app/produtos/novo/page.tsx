/**
 * app/produtos/novo/page.tsx
 */

import Link from 'next/link'
import FormularioProduto from '@/src/layers/presentation/components/produto/FormularioProduto'
import { criarProduto }  from '@/lib/actions'

export default function NovoProdutoPage() {
  return (
    <div className="max-w-3xl mx-auto">

      {/* Breadcrumb Premium */}
      <nav className="flex items-center gap-2 mb-10 text-[13px] font-medium text-gray-400">
        <Link href="/" className="hover:text-black transition-colors px-2 py-1 -ml-2 rounded-md hover:bg-gray-100">
          Catálogo
        </Link>
        <span>/</span>
        <span className="text-black font-semibold">Novo Produto</span>
      </nav>

      <FormularioProduto
        action={criarProduto}
        titulo="Adicionar ao Catálogo"
        subtitulo="Preencha as informações do novo produto. O sistema validará automaticamente os dados inseridos."
        labelSubmit="Cadastrar Produto"
        cancelarHref="/"
      />
    </div>
  )
}
