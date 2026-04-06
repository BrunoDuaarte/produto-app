/**
 * layers/presentation/view-models/produto.view-model.ts
 *
 * View Models — transformam entidades de domínio em dados prontos para a UI.
 * Separa a lógica de apresentação da lógica de negócio.
 */

import type { Produto } from '@/src/layers/data/produto.repository'
import {
  corCategoria,
  statusEstoque,
  formatarPrecoSimples,
  formatarData,
  formatarId,
  type StatusEstoque,
} from '@/src/shared/utils/formatters'

// ─── View Model para Card (lista) ─────────────────────────────────────────────

export interface ProdutoCardVM {
  id: number
  idFormatado: string
  nome: string
  descricao: string | null
  imagemUrl: string | null
  precoFormatado: string
  categoria: string
  categoriaClasse: string
  status: StatusEstoque
  estoqueTexto: string
}

export function toProdutoCard(produto: Produto): ProdutoCardVM {
  const status = statusEstoque(produto.estoque)
  return {
    id:              produto.id,
    idFormatado:     formatarId(produto.id),
    nome:            produto.nome,
    descricao:       produto.descricao,
    imagemUrl:       produto.imagem_url,
    precoFormatado:  formatarPrecoSimples(produto.preco),
    categoria:       produto.categoria,
    categoriaClasse: corCategoria(produto.categoria),
    status,
    estoqueTexto:    `${produto.estoque} un.`,
  }
}

// ─── View Model para Detalhes ─────────────────────────────────────────────────

export interface DetalhesProdutoVM extends ProdutoCardVM {
  precoRaw: number
  estoqueRaw: number
  criadoEm: string
  criadoEmFormatado: string
}

export function toDetalhesProduto(produto: Produto): DetalhesProdutoVM {
  return {
    ...toProdutoCard(produto),
    precoRaw:         produto.preco,
    estoqueRaw:       produto.estoque,
    criadoEm:         produto.criado_em,
    criadoEmFormatado: formatarData(produto.criado_em),
  }
}
