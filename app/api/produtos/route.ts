/**
 * app/api/produtos/route.ts
 *
 * REST API: GET /api/produtos  →  lista produtos (com filtros)
 *           POST /api/produtos →  cria produto
 *
 * Todas as respostas seguem o formato padronizado do error-handler.
 */

import { NextRequest, NextResponse } from 'next/server'
import { getProdutoService }    from '@/src/layers/business/produto.service'
import { parseFiltros }         from '@/controllers/produto.controller'
import { handleApiError }       from '@/src/shared/errors/error-handler'
import { CriarProdutoSchema }   from '@/src/shared/dtos/produto.dto'
import { ValidationError }      from '@/src/shared/errors/app-error'

// ─── GET /api/produtos ────────────────────────────────────────────────────────

export async function GET(req: NextRequest) {
  try {
    const search = req.nextUrl.searchParams
    const filtros = parseFiltros({
      busca:     search.get('busca')     ?? undefined,
      categoria: search.get('categoria') ?? undefined,
      pagina:    search.get('pagina')    ?? undefined,
    })

    const produtos = getProdutoService().listar(filtros)

    return NextResponse.json({
      data:  produtos,
      total: produtos.length,
      filtros,
    })
  } catch (error) {
    const err = handleApiError(error)
    return NextResponse.json({ error: err.error, code: err.code }, { status: err.status })
  }
}

// ─── POST /api/produtos ───────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // Valida o body JSON com Zod
    const result = CriarProdutoSchema.safeParse(body)
    if (!result.success) {
      const fieldErrors: Record<string, string[]> = {}
      for (const issue of result.error.issues) {
        const field = String(issue.path[0] ?? 'geral')
        fieldErrors[field] = fieldErrors[field] ?? []
        fieldErrors[field].push(issue.message)
      }
      throw new ValidationError('Dados inválidos.', fieldErrors)
    }

    const id = getProdutoService().criar(result.data)
    const produto = getProdutoService().buscarPorId(id)

    return NextResponse.json({ data: produto }, { status: 201 })
  } catch (error) {
    const err = handleApiError(error)
    return NextResponse.json(
      { error: err.error, code: err.code, fieldErrors: err.fieldErrors },
      { status: err.status }
    )
  }
}
