'use server'
/**
 * lib/actions.ts (refatorado)
 *
 * Server Actions — ponto de entrada entre Client Components e a lógica do servidor.
 *
 * RESPONSABILIDADE:
 *   Receber FormData → delegar ao Controller → retornar ActionResult.
 *   NÃO contém lógica de negócio — isso pertence ao Service.
 *
 * O Controller parseia/valida a entrada.
 * O Service aplica as regras de negócio.
 * Aqui apenas orquestramos o fluxo e gerenciamos redirect/revalidation.
 */

import { redirect }       from 'next/navigation'
import { revalidatePath } from 'next/cache'
import {
  controllerCriarProduto,
  controllerAtualizarProduto,
  controllerExcluirProduto,
} from '@/controllers/produto.controller'
import type { ActionResult } from '@/src/shared/errors/error-handler'

// ─── Criar Produto ────────────────────────────────────────────────────────────

/**
 * Compatível com useActionState — recebe prevState + formData.
 * Redireciona ao produto criado em caso de sucesso.
 */
export async function criarProduto(
  _prevState: ActionResult<unknown>,
  formData: FormData
): Promise<ActionResult<unknown>> {
  const result = await controllerCriarProduto(formData)

  if (!result.success) {
    // Retorna os erros para o componente exibir via useActionState
    return result
  }

  // Invalida o cache da listagem e redireciona
  revalidatePath('/')
  redirect(`/produtos/${result.data}`)
}

// ─── Atualizar Produto ────────────────────────────────────────────────────────

export async function atualizarProduto(
  id: number,
  _prevState: ActionResult<unknown>,
  formData: FormData
): Promise<ActionResult<unknown>> {
  const result = await controllerAtualizarProduto(id, formData)

  if (!result.success) {
    return result
  }

  revalidatePath('/')
  revalidatePath(`/produtos/${id}`)
  redirect(`/produtos/${id}`)
}

// ─── Deletar Produto ──────────────────────────────────────────────────────────

/**
 * Chamado diretamente pelo BotaoExcluir (não usa useActionState).
 */
export async function deletarProduto(id: number): Promise<void> {
  const result = await controllerExcluirProduto(id)

  if (!result.success) {
    // Em caso de erro na exclusão, não redireciona — o cliente trata
    throw new Error(result.error)
  }

  revalidatePath('/')
  redirect('/')
}
