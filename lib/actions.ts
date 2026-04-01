'use server'
// lib/actions.ts
// Server Actions — funções que rodam EXCLUSIVAMENTE no servidor
// São chamadas a partir de formulários ou componentes client-side
// O Next.js garante que nunca serão expostas ao navegador

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createProduto, updateProduto, deleteProduto } from './db'

// ─── Criar Produto ────────────────────────────────────────────────────────────
export async function criarProduto(formData: FormData) {
  const nome      = formData.get('nome')      as string
  const descricao = formData.get('descricao') as string
  const preco     = parseFloat(formData.get('preco') as string)
  const categoria = formData.get('categoria') as string
  const estoque   = parseInt(formData.get('estoque') as string, 10)

  // Validação básica no servidor
  if (!nome || isNaN(preco) || !categoria || isNaN(estoque)) {
    throw new Error('Dados inválidos. Verifique os campos obrigatórios.')
  }

  const id = createProduto({ nome, descricao, preco, categoria, estoque })

  // Invalida o cache da listagem para que o SSR mostre o novo produto
  revalidatePath('/')

  // Redireciona para o detalhe do produto recém criado
  redirect(`/produtos/${id}`)
}

// ─── Atualizar Produto ────────────────────────────────────────────────────────
export async function atualizarProduto(id: number, formData: FormData) {
  const nome      = formData.get('nome')      as string
  const descricao = formData.get('descricao') as string
  const preco     = parseFloat(formData.get('preco') as string)
  const categoria = formData.get('categoria') as string
  const estoque   = parseInt(formData.get('estoque') as string, 10)

  updateProduto(id, { nome, descricao, preco, categoria, estoque })

  revalidatePath('/')
  revalidatePath(`/produtos/${id}`)

  redirect(`/produtos/${id}`)
}

// ─── Deletar Produto ──────────────────────────────────────────────────────────
export async function deletarProduto(id: number) {
  deleteProduto(id)
  revalidatePath('/')
  redirect('/')
}
