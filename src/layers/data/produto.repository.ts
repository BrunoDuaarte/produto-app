/**
 * layers/data/produto.repository.ts
 *
 * Interface do Repositório de Produtos.
 *
 * Princípio de Inversão de Dependência (SOLID):
 * A camada de negócio (Service) depende desta ABSTRAÇÃO,
 * não da implementação concreta (SQLite, PostgreSQL, etc.).
 *
 * Para trocar de banco de dados: basta criar uma nova classe que implemente
 * esta interface e injetá-la no Service — sem tocar em nenhuma regra de negócio.
 */

import type { CriarProdutoInput, AtualizarProdutoInput, FiltrarProdutosInput } from '@/src/shared/dtos/produto.dto'

// ─── Entidade de Domínio ──────────────────────────────────────────────────────

/** Representa um produto como armazenado no banco de dados */
export interface Produto {
  id: number
  nome: string
  descricao: string | null
  preco: number
  categoria: string
  estoque: number
  imagem_url: string | null
  criado_em: string
}

// ─── Contrato do Repositório ──────────────────────────────────────────────────

export interface IProdutoRepository {
  /**
   * Retorna todos os produtos, com suporte a filtros opcionais.
   * @param filtros - Filtros de busca, categoria e paginação
   */
  findAll(filtros?: Partial<FiltrarProdutosInput>): Produto[]

  /**
   * Retorna um produto pelo ID ou null se não encontrado.
   */
  findById(id: number): Produto | null

  /**
   * Cria um novo produto e retorna o ID gerado.
   */
  create(dados: CriarProdutoInput): number

  /**
   * Atualiza um produto existente.
   * @returns true se a atualização foi bem-sucedida, false se o ID não existe
   */
  update(id: number, dados: AtualizarProdutoInput): boolean

  /**
   * Remove um produto pelo ID.
   * @returns true se a remoção foi bem-sucedida, false se o ID não existe
   */
  delete(id: number): boolean
}
