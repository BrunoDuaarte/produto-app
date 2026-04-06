/**
 * shared/utils/formatters.ts
 *
 * Funções utilitárias puras de formatação e UI helpers.
 * Sem dependências externas — testáveis de forma isolada.
 */

import { CATEGORIA_CORES } from './constants'

// ─── Formatação Monetária ─────────────────────────────────────────────────────

export function formatarPreco(preco: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(preco)
}

export function formatarPrecoSimples(preco: number): string {
  return `R$ ${preco.toFixed(2).replace('.', ',')}`
}

// ─── Formatação de Data ───────────────────────────────────────────────────────

export function formatarData(dataString: string): string {
  return new Date(dataString).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

// ─── Helpers de UI para Categoria ────────────────────────────────────────────

export function corCategoria(categoria: string): string {
  return CATEGORIA_CORES[categoria] ?? CATEGORIA_CORES['Outros']
}

// ─── Status de Estoque ───────────────────────────────────────────────────────

export interface StatusEstoque {
  label: string
  cls: string
  nivel: 'esgotado' | 'critico' | 'baixo' | 'ok'
}

export function statusEstoque(estoque: number): StatusEstoque {
  if (estoque === 0) return { label: 'Esgotado', cls: 'text-red-400',    nivel: 'esgotado' }
  if (estoque <= 5)  return { label: 'Crítico',  cls: 'text-amber-400',  nivel: 'critico' }
  if (estoque <= 20) return { label: 'Baixo',    cls: 'text-yellow-400', nivel: 'baixo' }
  return                    { label: 'OK',       cls: 'text-green-400',  nivel: 'ok' }
}

// ─── Formatação de ID ─────────────────────────────────────────────────────────

export function formatarId(id: number): string {
  return `#${String(id).padStart(4, '0')}`
}
