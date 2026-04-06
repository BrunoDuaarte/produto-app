/**
 * shared/utils/constants.ts
 *
 * Constantes compartilhadas entre todas as camadas.
 * Fonte única da verdade — nunca duplicar esses valores em outros arquivos.
 */

// ─── Categorias de Produto ───────────────────────────────────────────────────

export const CATEGORIAS = [
  'Eletrônicos',
  'Roupas',
  'Alimentos',
  'Móveis',
  'Livros',
  'Esportes',
  'Outros',
] as const

export type Categoria = typeof CATEGORIAS[number]

// ─── Mapa de Cores por Categoria (UI) ────────────────────────────────────────

export const CATEGORIA_CORES: Record<Categoria | string, string> = {
  'Eletrônicos': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'Roupas':      'bg-purple-500/10 text-purple-400 border-purple-500/20',
  'Alimentos':   'bg-green-500/10 text-green-400 border-green-500/20',
  'Móveis':      'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'Livros':      'bg-rose-500/10 text-rose-400 border-rose-500/20',
  'Esportes':    'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  'Outros':      'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
}

// ─── Paginação ────────────────────────────────────────────────────────────────

export const DEFAULT_PAGE_SIZE = 20
export const MAX_PAGE_SIZE = 100
