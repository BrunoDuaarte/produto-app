// lib/db.ts
// Conexão singleton com SQLite usando better-sqlite3
// better-sqlite3 é SÍNCRONO — ideal para Server Components e Server Actions do Next.js

import Database from 'better-sqlite3'
import path from 'path'
import fs from 'fs'

// Garante que a pasta /database existe
const DB_DIR = path.join(process.cwd(), 'database')
const DB_PATH = path.join(DB_DIR, 'produtos.db')

if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true })
}

// Singleton: uma única instância do banco durante o ciclo de vida da aplicação
let db: Database.Database

function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH)

    // Cria a tabela se não existir (executa apenas uma vez)
    db.exec(`
      CREATE TABLE IF NOT EXISTS produtos (
        id        INTEGER PRIMARY KEY AUTOINCREMENT,
        nome      TEXT    NOT NULL,
        descricao TEXT,
        preco     REAL    NOT NULL,
        categoria TEXT    NOT NULL,
        estoque   INTEGER NOT NULL DEFAULT 0,
        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `)

    console.log('[SERVIDOR] ✅ Banco de dados SQLite conectado em:', DB_PATH)
  }
  return db
}

// ─── Tipos ───────────────────────────────────────────────────────────────────

export interface Produto {
  id: number
  nome: string
  descricao: string | null
  preco: number
  categoria: string
  estoque: number
  criado_em: string
}

export type NovoProduto = Omit<Produto, 'id' | 'criado_em'>

// ─── Funções de acesso ao banco ───────────────────────────────────────────────

/** Retorna todos os produtos ordenados pelo mais recente */
export function getAllProdutos(): Produto[] {
  console.log('[SERVIDOR] 🔍 Buscando todos os produtos no banco...')
  return getDb().prepare('SELECT * FROM produtos ORDER BY criado_em DESC').all() as Produto[]
}

/** Retorna um produto pelo ID */
export function getProdutoById(id: number): Produto | null {
  console.log('[SERVIDOR] 🔍 Buscando produto ID:', id)
  const row = getDb().prepare('SELECT * FROM produtos WHERE id = ?').get(id)
  return (row as Produto) ?? null
}

/** Insere um novo produto e retorna o ID gerado */
export function createProduto(dados: NovoProduto): number {
  console.log('[SERVIDOR] ➕ Criando produto:', dados.nome)
  const stmt = getDb().prepare(`
    INSERT INTO produtos (nome, descricao, preco, categoria, estoque)
    VALUES (@nome, @descricao, @preco, @categoria, @estoque)
  `)
  const result = stmt.run(dados)
  return result.lastInsertRowid as number
}

/** Atualiza os dados de um produto existente */
export function updateProduto(id: number, dados: NovoProduto): boolean {
  console.log('[SERVIDOR] ✏️ Atualizando produto ID:', id)
  const stmt = getDb().prepare(`
    UPDATE produtos
    SET nome = @nome, descricao = @descricao, preco = @preco,
        categoria = @categoria, estoque = @estoque
    WHERE id = @id
  `)
  const result = stmt.run({ ...dados, id })
  return result.changes > 0
}

/** Remove um produto pelo ID */
export function deleteProduto(id: number): boolean {
  console.log('[SERVIDOR] 🗑️ Removendo produto ID:', id)
  const result = getDb().prepare('DELETE FROM produtos WHERE id = ?').run(id)
  return result.changes > 0
}
