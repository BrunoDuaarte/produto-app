/**
 * shared/errors/error-handler.ts
 *
 * Utilitário central de tratamento de erros.
 * Converte qualquer thrown value numa resposta padronizada,
 * garantindo que a API e Server Actions nunca exponham stack traces.
 */

import { AppError, isAppError, ErrorCode } from './app-error'

// ─── Contrato de Resposta de Erro (API REST) ─────────────────────────────────

export interface ApiErrorResponse {
  error: string
  code: ErrorCode
  status: number
  fieldErrors?: Record<string, string[]>
}

// ─── Contrato de Resultado (Server Actions) ──────────────────────────────────

export type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string; code: ErrorCode; fieldErrors?: Record<string, string[]> }

// ─── Funções de Handler ──────────────────────────────────────────────────────

/**
 * Converte qualquer Error em ApiErrorResponse padronizado.
 * Use nas Route Handlers da API REST.
 */
export function handleApiError(error: unknown): ApiErrorResponse {
  if (isAppError(error)) {
    const response: ApiErrorResponse = {
      error: error.message,
      code: error.code,
      status: error.statusCode,
    }
    // Inclui fieldErrors apenas para ValidationError
    if ('fieldErrors' in error && error.fieldErrors) {
      response.fieldErrors = error.fieldErrors as Record<string, string[]>
    }
    return response
  }

  // Erro inesperado — não expõe detalhes internos em produção
  const isProduction = process.env.NODE_ENV === 'production'
  return {
    error: isProduction ? 'Ocorreu um erro interno no servidor.' : String(error),
    code: 'INTERNAL_ERROR',
    status: 500,
  }
}

/**
 * Wrapper para Server Actions — converte resultado ou erro em ActionResult.
 * Uso: return await safeAction(() => produtoService.criar(dados))
 */
export async function safeAction<T>(
  fn: () => Promise<T> | T
): Promise<ActionResult<T>> {
  try {
    const data = await fn()
    return { success: true, data }
  } catch (error) {
    if (isAppError(error)) {
      const result: ActionResult<T> = {
        success: false,
        error: error.message,
        code: error.code,
      }
      // Inclui fieldErrors se disponível
      if ('fieldErrors' in error && error.fieldErrors) {
        result.fieldErrors = error.fieldErrors as Record<string, string[]>
      }
      return result
    }
    return {
      success: false,
      error: 'Erro interno. Tente novamente.',
      code: 'INTERNAL_ERROR',
    }
  }
}

/**
 * Logger condicional — só exibe nos ambientes não-produção.
 */
export function devLog(label: string, ...args: unknown[]): void {
  if (process.env.NODE_ENV !== 'production') {
    console.log(`[DEV] ${label}`, ...args)
  }
}
