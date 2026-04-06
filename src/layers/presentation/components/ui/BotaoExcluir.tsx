'use client'
import { useTransition } from 'react'
import { deletarProduto } from '@/lib/actions'

interface BotaoExcluirProps {
  id: number
  nome: string
}

export default function BotaoExcluir({ id, nome }: BotaoExcluirProps) {
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    if (!window.confirm(`Tem certeza que deseja remover o produto "${nome}"?\n\nEsta ação não poderá ser desfeita e os dados serão excluídos permanentemente.`)) return

    startTransition(async () => {
      try {
        await deletarProduto(id)
      } catch (err) {
        alert(err instanceof Error ? err.message : 'Erro ao excluir')
      }
    })
  }

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className="flex-1 text-center text-xs font-semibold text-gray-400 hover:text-rose-600 hover:bg-rose-50/50 py-3.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
    >
      {isPending ? 'EXCLUINDO...' : 'EXCLUIR'}
    </button>
  )
}
