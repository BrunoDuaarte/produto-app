/**
 * controllers/produto.controller.ts
 *
 * Camada de Controle — Mediador entre UI/API e a Camada de Serviço.
 *
 * RESPONSABILIDADES:
 * - Parse e validação da ENTRADA (FormData, URLSearchParams, JSON)
 * - Chamar o Service correto
 * - Tratar erros e formatar respostas padronizadas
 * - NÃO contém regras de negócio (isso é do Service)
 * - NÃO sabe sobre HTML/JSX (isso é da Presentation)
 *
 * Por compatibilidade com Server Actions do Next.js,
 * usamos funções em vez de classes.
 */

import {
  CriarProdutoFormSchema,
  FiltrarProdutosSchema,
  type FiltrarProdutosInput,
  type CriarProdutoInput,
} from '@/src/shared/dtos/produto.dto'
import { ValidationError } from '@/src/shared/errors/app-error'
import { safeAction, type ActionResult } from '@/src/shared/errors/error-handler'
import { getProdutoService } from '@/src/layers/business/produto.service'
import type { Produto } from '@/src/layers/data/produto.repository'

// ─── Parse de FormData ────────────────────────────────────────────────────────

/**
 * Parseia e valida um FormData de criação/edição de produto.
 * Lança ValidationError com fieldErrors se inválido.
 */
export function parseProdutoForm(formData: FormData): CriarProdutoInput {
  const raw = {
    nome:      formData.get('nome'),
    descricao: formData.get('descricao') || undefined,
    preco:     formData.get('preco'),
    categoria: formData.get('categoria'),
    estoque:   formData.get('estoque'),
    imagemUrl: formData.get('imagemUrl') || undefined,
  }

  const result = CriarProdutoFormSchema.safeParse(raw)

  if (!result.success) {
    // Transforma ZodError em fieldErrors estruturado
    const fieldErrors: Record<string, string[]> = {}
    for (const issue of result.error.issues) {
      const field = String(issue.path[0] ?? 'geral')
      fieldErrors[field] = fieldErrors[field] ?? []
      fieldErrors[field].push(issue.message)
    }
    throw new ValidationError('Dados inválidos. Verifique os campos.', fieldErrors)
  }

  return result.data
}

/**
 * Parseia os searchParams da URL para filtros de listagem.
 */
export function parseFiltros(
  searchParams: Record<string, string | undefined>
): Partial<FiltrarProdutosInput> {
  const raw = {
    busca:     searchParams.busca || undefined,
    categoria: searchParams.categoria || undefined,
    pagina:    searchParams.pagina ? Number(searchParams.pagina) : undefined,
  }

  const result = FiltrarProdutosSchema.partial().safeParse(raw)
  if (!result.success) return {}
  return result.data
}

// ─── Ações do Controller ──────────────────────────────────────────────────────

export async function controllerListarProdutos(
  filtros?: Partial<FiltrarProdutosInput>
): Promise<ActionResult<Produto[]>> {
  return safeAction(() => getProdutoService().listar(filtros))
}

export async function controllerBuscarProduto(
  id: number
): Promise<ActionResult<Produto>> {
  return safeAction(() => getProdutoService().buscarPorId(id))
}

export async function controllerCriarProduto(
  formData: FormData
): Promise<ActionResult<number>> {
  return safeAction(() => {
    const dados = parseProdutoForm(formData)
    return getProdutoService().criar(dados)
  })
}

export async function controllerAtualizarProduto(
  id: number,
  formData: FormData
): Promise<ActionResult<Produto>> {
  return safeAction(() => {
    const dados = parseProdutoForm(formData)
    return getProdutoService().atualizar(id, dados)
  })
}

export async function controllerExcluirProduto(
  id: number
): Promise<ActionResult<void>> {
  return safeAction(() => getProdutoService().excluir(id))
}
