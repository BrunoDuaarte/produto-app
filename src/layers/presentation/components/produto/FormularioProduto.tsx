'use client'
import { useFormState, useFormStatus } from 'react-dom'
import Link from 'next/link'
import { CATEGORIAS } from '@/src/shared/utils/constants'
import type { ActionResult } from '@/src/shared/errors/error-handler'

interface ProdutoFormPrefill {
  nome: string
  descricao: string | null
  preco: number
  categoria: string
  estoque: number
  imagemUrl?: string | null
}

interface FormularioProdutoProps {
  action: (prevState: ActionResult<unknown>, formData: FormData) => Promise<ActionResult<unknown>>
  produto?: ProdutoFormPrefill
  labelSubmit?: string
  cancelarHref: string
  titulo: string
  subtitulo?: string
}

const initialState: ActionResult<unknown> = { success: true, data: undefined }

export default function FormularioProduto({
  action,
  produto,
  labelSubmit = 'Salvar',
  cancelarHref,
  titulo,
  subtitulo,
}: FormularioProdutoProps) {
  const [state, formAction] = useFormState(action, initialState)

  const fieldErrors = (!state.success && state.fieldErrors) ? state.fieldErrors : {}
  const erroGeral   = (!state.success && !state.fieldErrors) ? state.error : null

  return (
    <div className="max-w-3xl mx-auto animate-fade-in pb-10">
      
      {/* Título */}
      <div className="mb-10">
        <h1
          className="text-3xl font-bold text-gray-900 mb-2"
          style={{ fontFamily: 'Outfit, sans-serif' }}
        >
          {titulo}
        </h1>
        {subtitulo && (
          <p className="text-sm text-gray-500 leading-relaxed">{subtitulo}</p>
        )}
      </div>

      {erroGeral && (
        <div className="mb-6 border border-rose-200 bg-rose-50 rounded-xl px-5 py-4 flex items-start gap-3">
          <span className="text-rose-500 mt-0.5">⚠️</span>
          <p className="text-sm text-rose-700 font-medium">{erroGeral}</p>
        </div>
      )}

      {/* Formulário */}
      <form
        action={formAction}
        className="bg-white border border-[#E4E4E7] rounded-3xl shadow-premium overflow-hidden"
      >
        <div className="p-8 space-y-6">

          <CampoFormulario label="Nome do Produto" obrigatorio erro={fieldErrors.nome?.[0]}>
            <input
              type="text"
              name="nome"
              required
              placeholder="Ex: Notebook Ultra Pro"
              defaultValue={produto?.nome ?? ''}
              className={inputClasse(!!fieldErrors.nome)}
            />
          </CampoFormulario>

          <CampoFormulario label="Link da Imagem (Opcional)" erro={fieldErrors.imagemUrl?.[0]}>
            <input
              type="url"
              name="imagemUrl"
              placeholder="https://exemplo.com/imagem.png"
              defaultValue={produto?.imagemUrl ?? ''}
              className={inputClasse(!!fieldErrors.imagemUrl)}
            />
          </CampoFormulario>

          <CampoFormulario label="Descrição" erro={fieldErrors.descricao?.[0]}>
            <textarea
              name="descricao"
              rows={4}
              placeholder="Forneça detalhes e especificações do produto..."
              defaultValue={produto?.descricao ?? ''}
              className={`${inputClasse(false)} resize-none leading-relaxed py-3`}
            />
          </CampoFormulario>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CampoFormulario label="Preço Unitário (R$)" obrigatorio erro={fieldErrors.preco?.[0]}>
              <input
                type="number"
                name="preco"
                required
                min="0"
                step="0.01"
                placeholder="0.00"
                defaultValue={produto?.preco ?? ''}
                className={inputClasse(!!fieldErrors.preco)}
              />
            </CampoFormulario>

            <CampoFormulario label="Estoque Inicial" obrigatorio erro={fieldErrors.estoque?.[0]}>
              <input
                type="number"
                name="estoque"
                required
                min="0"
                placeholder="0"
                defaultValue={produto?.estoque ?? ''}
                className={inputClasse(!!fieldErrors.estoque)}
              />
            </CampoFormulario>
          </div>

          <CampoFormulario label="Categoria" obrigatorio erro={fieldErrors.categoria?.[0]}>
            <select
              name="categoria"
              required
              defaultValue={produto?.categoria ?? ''}
              className={`${inputClasse(!!fieldErrors.categoria)} cursor-pointer appearance-none`}
            >
              <option value="" disabled className="text-gray-400">Selecione uma categoria...</option>
              {CATEGORIAS.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </CampoFormulario>

        </div>

        {/* Rodapé de Ações */}
        <div className="flex items-center justify-end gap-3 px-8 py-5 bg-gray-50/80 border-t border-gray-100">
          <Link
            href={cancelarHref}
            className="text-sm font-semibold text-gray-500 hover:text-black px-6 py-3 rounded-xl transition-colors hover:bg-gray-100"
          >
            Cancelar
          </Link>
          <SubmitButton label={labelSubmit} />
        </div>
      </form>
    </div>
  )
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-black text-white text-sm font-semibold px-8 py-3 rounded-xl shadow-lg shadow-black/10 hover:bg-[#27272A] hover:-translate-y-0.5 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
    >
      {pending ? 'Processando...' : label}
    </button>
  )
}

function CampoFormulario({
  label, obrigatorio, erro, children
}: {
  label: string, obrigatorio?: boolean, erro?: string, children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-[13px] font-semibold text-gray-700 mb-2">
        {label}
        {obrigatorio && <span className="text-rose-500 ml-1.5">*</span>}
      </label>
      {children}
      {erro && (
        <p className="text-xs text-rose-500 font-medium mt-2">{erro}</p>
      )}
    </div>
  )
}

function inputClasse(temErro: boolean): string {
  const base = 'w-full bg-gray-50 text-gray-900 border text-sm px-4 py-3 rounded-xl placeholder-gray-400 transition-all font-medium'
  return `${base} ${temErro ? 'border-rose-300 ring-2 ring-rose-100' : 'border-gray-200 hover:border-gray-300'}`
}
