/**
 * layers/data/sqlite/database.ts
 *
 * Conexão singleton com SQLite via better-sqlite3.
 * Esta é a ÚNICA classe que sabe que usamos SQLite.
 * O resto da aplicação nunca importa este arquivo diretamente.
 */

import Database from 'better-sqlite3'
import path from 'path'
import fs from 'fs'
import { devLog } from '@/src/shared/errors/error-handler'
import { DatabaseError } from '@/src/shared/errors/app-error'

// ─── Configuração ─────────────────────────────────────────────────────────────

const DB_DIR  = path.join(process.cwd(), 'database')
const DB_PATH = path.join(DB_DIR, 'produtos.db')

// ─── Schema SQL ───────────────────────────────────────────────────────────────

const SCHEMA_SQL = `
  CREATE TABLE IF NOT EXISTS produtos (
    id        INTEGER  PRIMARY KEY AUTOINCREMENT,
    nome      TEXT     NOT NULL,
    descricao TEXT,
    preco     REAL     NOT NULL,
    categoria TEXT     NOT NULL,
    estoque   INTEGER  NOT NULL DEFAULT 0,
    criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE INDEX IF NOT EXISTS idx_produtos_categoria ON produtos(categoria);
  CREATE INDEX IF NOT EXISTS idx_produtos_criado_em ON produtos(criado_em DESC);
`

// ─── Singleton ────────────────────────────────────────────────────────────────

let _db: Database.Database | null = null

export function getDatabase(): Database.Database {
  if (_db) return _db

  try {
    // Garante que o diretório existe
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true })
    }

    _db = new Database(DB_PATH)

    // Otimizações de performance do SQLite
    _db.pragma('journal_mode = WAL')  // Write-Ahead Logging — melhor concorrência
    _db.pragma('foreign_keys = ON')   // Integridade referencial

    // Inicializa o schema
    _db.exec(SCHEMA_SQL)

    // MIGRAÇÃO: Adicionar campo imagem_url se não existir
    const tableInfo = _db.prepare("PRAGMA table_info(produtos)").all() as { name: string }[]
    const hasImagemUrl = tableInfo.some(col => col.name === 'imagem_url')
    if (!hasImagemUrl) {
      _db.exec("ALTER TABLE produtos ADD COLUMN imagem_url TEXT;")
      devLog('🗄️  Database', 'Migração executada: Coluna imagem_url adicionada.')
    }

    devLog('🗄️  Database', `SQLite conectado: ${DB_PATH}`)
    return _db
  } catch (error) {
    throw new DatabaseError(
      'Falha ao conectar com o banco de dados.',
      error
    )
  }
}

/** Fecha a conexão (útil em testes) */
export function closeDatabase(): void {
  if (_db) {
    _db.close()
    _db = null
  }
}
