// app/api/produtos/route.ts
// API Route Handler — endpoint REST opcional
// Útil para integrar com clientes externos ou mobile apps

import { NextRequest, NextResponse } from 'next/server'
import { getAllProdutos, createProduto } from '@/lib/db'

// GET /api/produtos — retorna todos os produtos em JSON
export async function GET() {
  console.log('[SERVIDOR] 📡 API GET /api/produtos')
  try {
    const produtos = getAllProdutos()
    return NextResponse.json({ success: true, data: produtos, total: produtos.length })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Erro ao buscar produtos' }, { status: 500 })
  }
}

// POST /api/produtos — cria um novo produto via JSON
export async function POST(request: NextRequest) {
  console.log('[SERVIDOR] 📡 API POST /api/produtos')
  try {
    const body = await request.json()
    const { nome, descricao, preco, categoria, estoque } = body

    if (!nome || preco === undefined || !categoria || estoque === undefined) {
      return NextResponse.json({ success: false, error: 'Campos obrigatórios ausentes' }, { status: 400 })
    }

    const id = createProduto({ nome, descricao, preco, categoria, estoque })
    return NextResponse.json({ success: true, id }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Erro ao criar produto' }, { status: 500 })
  }
}
