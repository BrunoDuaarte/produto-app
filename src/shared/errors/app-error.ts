/**
 * shared/errors/app-error.ts
 *
 * Hierarquia de erros tipados da aplicação.
 * Garante que toda a camada de negócio comunique falhas de forma estruturada,
 * permitindo ao controller/API handler tratar cada tipo corretamente.
 */

// ─── Código de Erro Canônico ────────────────────────────────────────────────

export type ErrorCode =
  | 'NOT_FOUND'
  | 'VALIDATION_ERROR'
  | 'BUSINESS_RULE_VIOLATION'
  | 'DATABASE_ERROR'
  | 'INTERNAL_ERROR'

// ─── Erro Base ───────────────────────────────────────────────────────────────

export class AppError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number,
    public readonly code: ErrorCode
  ) {
    super(message)
    this.name = 'AppError'
    // Preserva o protótipo correto ao transpilar para ES5
    Object.setPrototypeOf(this, new.target.prototype)
  }
}

// ─── Subclasses de Domínio ───────────────────────────────────────────────────

/** Recurso não encontrado (HTTP 404) */
export class NotFoundError extends AppError {
  constructor(entidade: string, id?: number | string) {
    const msg = id
      ? `${entidade} com ID ${id} não encontrado.`
      : `${entidade} não encontrado.`
    super(msg, 404, 'NOT_FOUND')
    this.name = 'NotFoundError'
  }
}

/** Falha de validação de schema/DTO (HTTP 422) */
export class ValidationError extends AppError {
  constructor(
    message: string,
    public readonly fieldErrors?: Record<string, string[]>
  ) {
    super(message, 422, 'VALIDATION_ERROR')
    this.name = 'ValidationError'
  }
}

/** Violação de regra de negócio (HTTP 409) */
export class BusinessRuleError extends AppError {
  constructor(message: string) {
    super(message, 409, 'BUSINESS_RULE_VIOLATION')
    this.name = 'BusinessRuleError'
  }
}

/** Erro de banco de dados (HTTP 500) */
export class DatabaseError extends AppError {
  constructor(message: string, public readonly cause?: unknown) {
    super(message, 500, 'DATABASE_ERROR')
    this.name = 'DatabaseError'
  }
}

// ─── Type Guard ─────────────────────────────────────────────────────────────

export function isAppError(error: unknown): error is AppError {
  return error instanceof AppError
}
