/**
 * lib/db.ts
 *
 * @deprecated Este arquivo foi substituído pela arquitetura em camadas.
 *
 * Mantido como shim de compatibilidade temporário.
 * Use as novas camadas:
 *   - Dados:    @/src/layers/data/sqlite/produto.sqlite-repository
 *   - Negócio:  @/src/layers/business/produto.service
 *   - Controle: @/controllers/produto.controller
 */

// Re-exporta a entidade Produto da nova localização
export type { Produto } from '@/src/layers/data/produto.repository'

// Re-exporta as funções de DB para compatibilidade
// (Se alguma página ainda importar diretamente daqui, continuará funcionando)
import { getProdutoRepository } from '@/src/layers/data/sqlite/produto.sqlite-repository'

const repo = getProdutoRepository()

export const getAllProdutos  = ()            => repo.findAll()
export const getProdutoById = (id: number)  => repo.findById(id)
export const createProduto  = (d: Parameters<typeof repo.create>[0])                => repo.create(d)
export const updateProduto  = (id: number, d: Parameters<typeof repo.update>[1])    => repo.update(id, d)
export const deleteProduto  = (id: number)  => repo.delete(id)
