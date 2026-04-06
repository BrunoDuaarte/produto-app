/**
 * shared/dtos/produto.dto.ts
 *
 * Data Transfer Objects com validação Zod v4.
 * São a fronteira entre camadas: nunca passamos entidades de banco
 * diretamente para a apresentação — usamos DTOs tipados.
 */

import { z } from 'zod'
import { CATEGORIAS } from '../utils/constants'

// Helper: cast seguro para a tupla que o z.enum exige no Zod v4
const CATEGORIAS_ENUM = [...CATEGORIAS] as [string, ...string[]]

// ─── Schema Base ─────────────────────────────────────────────────────────────

const ProdutoBaseSchema = z.object({
  nome: z
    .string()
    .min(2, 'Nome deve ter pelo menos 2 caracteres.')
    .max(100, 'Nome deve ter no máximo 100 caracteres.')
    .trim(),

  descricao: z
    .string()
    .max(500, 'Descrição deve ter no máximo 500 caracteres.')
    .trim()
    .nullable()
    .optional(),

  preco: z
    .number({ message: 'Preço inválido.' })
    .min(0, 'Preço não pode ser negativo.'),

  categoria: z.enum(CATEGORIAS_ENUM, {
    message: `Categoria inválida. Use: ${CATEGORIAS.join(', ')}.`,
  }),

  estoque: z
    .number({ message: 'Estoque inválido.' })
    .int('Estoque deve ser um número inteiro.')
    .min(0, 'Estoque não pode ser negativo.'),

  imagemUrl: z
    .string()
    .url('O link da imagem deve ser uma URL válida.')
    .or(z.literal('')) // accepts empty string
    .transform(val => val === '' ? null : val)
    .nullable()
    .optional(),
})

// ─── Schemas de Mutação ───────────────────────────────────────────────────────

/** Schema para criação de produto — todos os campos são obrigatórios */
export const CriarProdutoSchema = ProdutoBaseSchema

/** Schema para atualização — todos os campos obrigatórios (PUT completo) */
export const AtualizarProdutoSchema = ProdutoBaseSchema

/** Schema para filtros de listagem (todos opcionais) */
export const FiltrarProdutosSchema = z.object({
  busca: z.string().trim().optional(),
  categoria: z.enum(CATEGORIAS_ENUM).optional(),
  pagina: z.number().int().min(1).optional().default(1),
  porPagina: z.number().int().min(1).max(100).optional().default(20),
})

// ─── Schemas para parsear FormData (strings de formulário) ────────────────────

/**
 * Parseia dados vindos de um <form> HTML (tudo chega como string).
 * Converte preco e estoque para number antes de validar.
 */
export const CriarProdutoFormSchema = z.object({
  nome: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres.').max(100).trim(),
  descricao: z.string().trim().optional(),
  preco: z.string()
    .transform((v) => parseFloat(v))
    .pipe(z.number({ message: 'Preço inválido.' }).min(0, 'Preço não pode ser negativo.')),
  categoria: z.enum(CATEGORIAS_ENUM, {
    message: 'Selecione uma categoria válida.',
  }),
  estoque: z.string()
    .transform((v) => parseInt(v, 10))
    .pipe(z.number({ message: 'Estoque inválido.' }).int().min(0, 'Estoque não pode ser negativo.')),
  imagemUrl: z.string()
    .url('Link inválido.')
    .or(z.literal(''))
    .transform(val => val === '' ? null : val)
    .optional(),
})

// ─── Schema de Resposta (saída da API) ───────────────────────────────────────

export const ProdutoResponseSchema = z.object({
  id: z.number(),
  nome: z.string(),
  descricao: z.string().nullable(),
  preco: z.number(),
  categoria: z.string(),
  estoque: z.number(),
  imagem_url: z.string().nullable(),
  criado_em: z.string(),
})

// ─── TypeScript Types inferidos dos Schemas ───────────────────────────────────

export type CriarProdutoInput    = z.infer<typeof CriarProdutoSchema>
export type AtualizarProdutoInput = z.infer<typeof AtualizarProdutoSchema>
export type FiltrarProdutosInput  = z.infer<typeof FiltrarProdutosSchema>
export type ProdutoResponseDTO    = z.infer<typeof ProdutoResponseSchema>

// ─── Helper: FormData → DTO validado ─────────────────────────────────────────

/**
 * Extrai e valida um FormData para CriarProdutoInput.
 */
export function parseProdutoFormData(formData: FormData) {
  const raw = {
    nome:      formData.get('nome'),
    descricao: formData.get('descricao') || undefined,
    preco:     formData.get('preco'),
    categoria: formData.get('categoria'),
    estoque:   formData.get('estoque'),
    imagemUrl: formData.get('imagemUrl') || undefined,
  }
  return CriarProdutoFormSchema.safeParse(raw)
}
