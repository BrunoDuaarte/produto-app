'use client'
// components/BotaoExcluir.tsx
// Client Component — precisa do 'use client' pois usa window.confirm() e hooks

import { useTransition } from 'react'
import { deletarProduto } from '@/lib/actions'

interface Props {
  id: number
  nome: string
}

export default function BotaoExcluir({ id, nome }: Props) {
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    if (!window.confirm(`Remover "${nome}"?\n\nEsta ação não pode ser desfeita.`)) return

    startTransition(async () => {
      await deletarProduto(id)
    })
  }

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className="flex-1 text-center text-xs text-[#555] hover:text-red-400 hover:bg-[#0d0d0d] py-2.5 transition-all font-mono tracking-widest uppercase disabled:opacity-40 disabled:cursor-not-allowed"
    >
      {isPending ? '...' : 'Excluir'}
    </button>
  )
}
