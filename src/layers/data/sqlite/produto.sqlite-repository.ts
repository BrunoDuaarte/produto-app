/**
 * layers/data/sqlite/produto.sqlite-repository.ts
 *
 * Implementação concreta do IProdutoRepository para SQLite.
 *
 * Responsabilidade ÚNICA: queries SQL.
 * Nenhuma regra de negócio aqui — apenas acesso a dados.
 * Suporta busca por nome (LIKE), filtro por categoria e paginação.
 */

import type { IProdutoRepository, Produto } from '../produto.repository'
import type { CriarProdutoInput, AtualizarProdutoInput, FiltrarProdutosInput } from '@/src/shared/dtos/produto.dto'
import { getDatabase } from './database'
import { DatabaseError } from '@/src/shared/errors/app-error'
import { devLog } from '@/src/shared/errors/error-handler'

export class SQLiteProdutoRepository implements IProdutoRepository {

  // ─── Leitura ───────────────────────────────────────────────────────────────

  findAll(filtros?: Partial<FiltrarProdutosInput>): Produto[] {
    try {
      const db = getDatabase()

      // Construção dinâmica de query com filtros opcionais
      const conditions: string[] = []
      const params: Record<string, unknown> = {}

      if (filtros?.busca && filtros.busca.trim()) {
        conditions.push('nome LIKE @busca')
        params.busca = `%${filtros.busca.trim()}%`
      }

      if (filtros?.categoria) {
        conditions.push('categoria = @categoria')
        params.categoria = filtros.categoria
      }

      const WHERE = conditions.length > 0
        ? `WHERE ${conditions.join(' AND ')}`
        : ''

      // Paginação
      const pagina    = filtros?.pagina    ?? 1
      const porPagina = filtros?.porPagina ?? 20
      const offset    = (pagina - 1) * porPagina

      const sql = `
        SELECT * FROM produtos
        ${WHERE}
        ORDER BY criado_em DESC
        LIMIT @limit OFFSET @offset
      `
      params.limit  = porPagina
      params.offset = offset

      devLog('📋 findAll', { filtros, sql: sql.replace(/\s+/g, ' ').trim() })

      return db.prepare(sql).all(params) as Produto[]
    } catch (error) {
      if (error instanceof DatabaseError) throw error
      throw new DatabaseError('Erro ao buscar produtos.', error)
    }
  }

  findById(id: number): Produto | null {
    try {
      devLog('🔍 findById', id)
      const row = getDatabase()
        .prepare('SELECT * FROM produtos WHERE id = ?')
        .get(id)
      return (row as Produto) ?? null
    } catch (error) {
      throw new DatabaseError(`Erro ao buscar produto ID ${id}.`, error)
    }
  }

  // ─── Escrita ───────────────────────────────────────────────────────────────

  create(dados: CriarProdutoInput): number {
    try {
      devLog('➕ create', dados.nome)
      const stmt = getDatabase().prepare(`
        INSERT INTO produtos (nome, descricao, preco, categoria, estoque, imagem_url)
        VALUES (@nome, @descricao, @preco, @categoria, @estoque, @imagem_url)
      `)
      const result = stmt.run({
        nome:      dados.nome,
        descricao: dados.descricao ?? null,
        preco:     dados.preco,
        categoria: dados.categoria,
        estoque:   dados.estoque,
        imagem_url: dados.imagemUrl ?? null,
      })
      return result.lastInsertRowid as number
    } catch (error) {
      throw new DatabaseError('Erro ao criar produto.', error)
    }
  }

  update(id: number, dados: AtualizarProdutoInput): boolean {
    try {
      devLog('✏️  update', id)
      const stmt = getDatabase().prepare(`
        UPDATE produtos
        SET nome = @nome,
            descricao = @descricao,
            preco = @preco,
            categoria = @categoria,
            estoque = @estoque,
            imagem_url = @imagem_url
        WHERE id = @id
      `)
      const result = stmt.run({
        id,
        nome:      dados.nome,
        descricao: dados.descricao ?? null,
        preco:     dados.preco,
        categoria: dados.categoria,
        estoque:   dados.estoque,
        imagem_url: dados.imagemUrl ?? null,
      })
      return result.changes > 0
    } catch (error) {
      throw new DatabaseError(`Erro ao atualizar produto ID ${id}.`, error)
    }
  }

  delete(id: number): boolean {
    try {
      devLog('🗑️  delete', id)
      const result = getDatabase()
        .prepare('DELETE FROM produtos WHERE id = ?')
        .run(id)
      return result.changes > 0
    } catch (error) {
      throw new DatabaseError(`Erro ao excluir produto ID ${id}.`, error)
    }
  }
}

// ─── Instância Singleton do Repositório ──────────────────────────────────────

let _repository: SQLiteProdutoRepository | null = null

export function getProdutoRepository(): IProdutoRepository {
  if (!_repository) {
    _repository = new SQLiteProdutoRepository()
  }
  return _repository
}
