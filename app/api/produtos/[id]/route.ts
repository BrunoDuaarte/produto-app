/**
 * app/api/produtos/[id]/route.ts
 *
 * REST API:
 *   GET    /api/produtos/:id  →  retorna produto
 *   PUT    /api/produtos/:id  →  atualiza produto
 *   DELETE /api/produtos/:id  →  remove produto
 */

import { NextRequest, NextResponse } from 'next/server'
import { getProdutoService }    from '@/src/layers/business/produto.service'
import { handleApiError }       from '@/src/shared/errors/error-handler'
import { AtualizarProdutoSchema } from '@/src/shared/dtos/produto.dto'
import { ValidationError }      from '@/src/shared/errors/app-error'

interface RouteContext {
  params: { id: string }
}

// ─── GET /api/produtos/:id ────────────────────────────────────────────────────

export async function GET(_req: NextRequest, { params }: RouteContext) {
  try {
    const id = parseInt(params.id, 10)
    if (isNaN(id)) throw new ValidationError('ID inválido.')

    const produto = getProdutoService().buscarPorId(id)
    return NextResponse.json({ data: produto })
  } catch (error) {
    const err = handleApiError(error)
    return NextResponse.json({ error: err.error, code: err.code }, { status: err.status })
  }
}

// ─── PUT /api/produtos/:id ────────────────────────────────────────────────────

export async function PUT(req: NextRequest, { params }: RouteContext) {
  try {
    const id = parseInt(params.id, 10)
    if (isNaN(id)) throw new ValidationError('ID inválido.')

    const body = await req.json()
    const result = AtualizarProdutoSchema.safeParse(body)

    if (!result.success) {
      const fieldErrors: Record<string, string[]> = {}
      for (const issue of result.error.issues) {
        const field = String(issue.path[0] ?? 'geral')
        fieldErrors[field] = fieldErrors[field] ?? []
        fieldErrors[field].push(issue.message)
      }
      throw new ValidationError('Dados inválidos.', fieldErrors)
    }

    const produto = getProdutoService().atualizar(id, result.data)
    return NextResponse.json({ data: produto })
  } catch (error) {
    const err = handleApiError(error)
    return NextResponse.json(
      { error: err.error, code: err.code, fieldErrors: err.fieldErrors },
      { status: err.status }
    )
  }
}

// ─── DELETE /api/produtos/:id ─────────────────────────────────────────────────

export async function DELETE(_req: NextRequest, { params }: RouteContext) {
  try {
    const id = parseInt(params.id, 10)
    if (isNaN(id)) throw new ValidationError('ID inválido.')

    getProdutoService().excluir(id)
    return NextResponse.json({ success: true, message: `Produto ${id} removido.` })
  } catch (error) {
    const err = handleApiError(error)
    return NextResponse.json({ error: err.error, code: err.code }, { status: err.status })
  }
}
