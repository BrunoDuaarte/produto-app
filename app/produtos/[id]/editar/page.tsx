import Link         from 'next/link'
import { notFound } from 'next/navigation'
import { getProdutoService }  from '@/src/layers/business/produto.service'
import FormularioProduto from '@/src/layers/presentation/components/produto/FormularioProduto'
import { atualizarProduto }   from '@/lib/actions'
import { isAppError }         from '@/src/shared/errors/app-error'
import { formatarId }         from '@/src/shared/utils/formatters'

interface Props {
  params: { id: string }
}

export const dynamic = 'force-dynamic'

export default function EditarProdutoPage({ params }: Props) {
  const id = parseInt(params.id, 10)
  if (isNaN(id)) notFound()

  let produto
  try {
    produto = getProdutoService().buscarPorId(id)
  } catch (error) {
    if (isAppError(error) && error.statusCode === 404) notFound()
    throw error
  }

  const action = atualizarProduto.bind(null, id)

  return (
    <div className="max-w-3xl mx-auto">

      {/* Breadcrumb Premium */}
      <nav className="flex items-center gap-2 mb-10 text-[13px] font-medium text-gray-400">
        <Link href="/" className="hover:text-black transition-colors px-2 py-1 -ml-2 rounded-md hover:bg-gray-100">
          Catálogo
        </Link>
        <span>/</span>
        <Link href={`/produtos/${id}`} className="hover:text-black transition-colors px-2 py-1 rounded-md hover:bg-gray-100">
          {formatarId(id)}
        </Link>
        <span>/</span>
        <span className="text-black font-semibold">Editar</span>
      </nav>

      <FormularioProduto
        action={action}
        produto={{
          nome:      produto.nome,
          descricao: produto.descricao,
          preco:     produto.preco,
          categoria: produto.categoria,
          estoque:   produto.estoque,
          imagemUrl: produto.imagem_url,
        }}
        titulo="Atualizar Produto"
        subtitulo={`Alterando informações do ID: ${formatarId(id)}`}
        labelSubmit="Salvar Alterações"
        cancelarHref={`/produtos/${id}`}
      />
    </div>
  )
}
