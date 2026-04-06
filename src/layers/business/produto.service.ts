/**
 * layers/business/produto.service.ts
 *
 * Camada de Serviço — Inteligência de Negócio do Produto.
 *
 * RESPONSABILIDADES:
 * - Orquestrar chamadas ao repositório
 * - Aplicar regras de negócio (estoque, categorias, limites)
 * - Lançar erros semânticos (BusinessRuleError, NotFoundError)
 * - NÃO saber nada sobre HTTP, formulários ou banco de dados
 *
 * PADRÃO: Injeção de Dependência via construtor (testável e desacoplado)
 */

import type { IProdutoRepository, Produto } from '../data/produto.repository'
import type {
  CriarProdutoInput,
  AtualizarProdutoInput,
  FiltrarProdutosInput,
} from '@/src/shared/dtos/produto.dto'
import {
  NotFoundError,
  BusinessRuleError,
  ValidationError,
} from '@/src/shared/errors/app-error'
import { CATEGORIAS } from '@/src/shared/utils/constants'
import { devLog } from '@/src/shared/errors/error-handler'

// ─── Resultado Paginado ───────────────────────────────────────────────────────

export interface ListagemPaginada {
  produtos: Produto[]
  total: number
  pagina: number
  porPagina: number
}

// ─── Service ──────────────────────────────────────────────────────────────────

export class ProdutoService {
  constructor(private readonly repository: IProdutoRepository) {}

  // ─── Listagem com Busca e Filtro ──────────────────────────────────────────

  listar(filtros?: Partial<FiltrarProdutosInput>): Produto[] {
    devLog('📦 ProdutoService.listar', filtros)
    return this.repository.findAll(filtros)
  }

  // ─── Buscar por ID ────────────────────────────────────────────────────────

  buscarPorId(id: number): Produto {
    devLog('🔍 ProdutoService.buscarPorId', id)
    const produto = this.repository.findById(id)
    if (!produto) {
      throw new NotFoundError('Produto', id)
    }
    return produto
  }

  // ─── Criar Produto ────────────────────────────────────────────────────────

  criar(dados: CriarProdutoInput): number {
    devLog('➕ ProdutoService.criar', dados.nome)

    // Regra de negócio: categoria deve existir na lista oficial
    this.validarCategoria(dados.categoria)

    // Regra de negócio: estoque inicial não pode ser negativo
    if (dados.estoque < 0) {
      throw new BusinessRuleError('Estoque inicial não pode ser negativo.')
    }

    // Regra de negócio: preço não pode ser negativo
    if (dados.preco < 0) {
      throw new BusinessRuleError('O preço do produto não pode ser negativo.')
    }

    const id = this.repository.create(dados)
    devLog('✅ Produto criado com ID:', id)
    return id
  }

  // ─── Atualizar Produto ────────────────────────────────────────────────────

  atualizar(id: number, dados: AtualizarProdutoInput): Produto {
    devLog('✏️  ProdutoService.atualizar', id)

    // Garantir que o produto existe antes de atualizar
    const produtoExistente = this.repository.findById(id)
    if (!produtoExistente) {
      throw new NotFoundError('Produto', id)
    }

    // Regras de negócio
    this.validarCategoria(dados.categoria)

    if (dados.estoque < 0) {
      throw new BusinessRuleError('Estoque não pode ser negativo.')
    }

    if (dados.preco < 0) {
      throw new BusinessRuleError('O preço não pode ser negativo.')
    }

    const success = this.repository.update(id, dados)
    if (!success) {
      throw new BusinessRuleError('Não foi possível atualizar o produto.')
    }

    // Retorna o produto atualizado
    return this.buscarPorId(id)
  }

  // ─── Excluir Produto ──────────────────────────────────────────────────────

  excluir(id: number): void {
    devLog('🗑️  ProdutoService.excluir', id)

    // Garante que existe antes de excluir
    const produto = this.repository.findById(id)
    if (!produto) {
      throw new NotFoundError('Produto', id)
    }

    const success = this.repository.delete(id)
    if (!success) {
      throw new BusinessRuleError('Não foi possível excluir o produto.')
    }

    devLog('✅ Produto excluído:', id)
  }

  // ─── Regras Internas ──────────────────────────────────────────────────────

  private validarCategoria(categoria: string): void {
    if (!CATEGORIAS.includes(categoria as typeof CATEGORIAS[number])) {
      throw new ValidationError(
        `Categoria "${categoria}" inválida.`,
        { categoria: [`Deve ser uma das opções: ${CATEGORIAS.join(', ')}.`] }
      )
    }
  }
}

// ─── Factory: Instância com SQLite (uso real) ─────────────────────────────────

let _service: ProdutoService | null = null

export function getProdutoService(): ProdutoService {
  if (!_service) {
    const { getProdutoRepository } = require('../data/sqlite/produto.sqlite-repository')
    _service = new ProdutoService(getProdutoRepository())
  }
  return _service
}
