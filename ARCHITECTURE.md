# Arquitetura do ProdutoApp

## Visão Geral

O ProdutoApp foi refatorado de um CRUD monolítico para uma **Arquitetura de 3 Camadas** com o padrão **MVC** e **Repository Pattern**, mantendo Next.js 14 App Router, SQLite e Server-Side Rendering real.

---

## Diagrama da Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│                    CAMADA DE APRESENTAÇÃO                    │
│                  (Presentation Layer — MVC: View)            │
│                                                              │
│  app/page.tsx          → Server Component (SSR)             │
│  app/produtos/*/page.tsx → Páginas do App Router            │
│  app/api/produtos/     → Route Handlers (REST API)          │
│                                                              │
│  src/layers/presentation/                                    │
│    components/produto/CardProduto.tsx   → Server Component  │
│    components/produto/FormularioProduto.tsx → Client Comp.  │
│    components/produto/FiltroProdutos.tsx   → Client Comp.   │
│    components/ui/BotaoExcluir.tsx          → Client Comp.   │
│    view-models/produto.view-model.ts    → Transformação UI  │
└──────────────────────┬──────────────────────────────────────┘
                       │ depende de
┌──────────────────────▼──────────────────────────────────────┐
│                    CAMADA DE CONTROLE                        │
│                  (Controller Layer — MVC: Controller)        │
│                                                              │
│  controllers/produto.controller.ts                          │
│    - Parse e validação de FormData / URLSearchParams / JSON  │
│    - Mediador entre UI e Service                             │
│    - NÃO contém lógica de negócio                           │
│                                                              │
│  lib/actions.ts  (Server Actions)                           │
│    - Ponto de entrada do Next.js para mutações de formulário │
│    - Delega ao Controller, gerencia redirect/revalidation    │
└──────────────────────┬──────────────────────────────────────┘
                       │ depende de
┌──────────────────────▼──────────────────────────────────────┐
│                    CAMADA DE NEGÓCIO                         │
│                  (Business Layer — MVC: Model/Logic)         │
│                                                              │
│  src/layers/business/produto.service.ts                     │
│    - Regras de negócio:                                      │
│      · Estoque não pode ser negativo                        │
│      · Preço não pode ser negativo                          │
│      · Categoria deve existir na lista oficial              │
│    - Orquestra chamadas ao Repository                        │
│    - Lança AppError semânticos (NotFoundError, etc.)        │
└──────────────────────┬──────────────────────────────────────┘
                       │ depende de (via interface)
┌──────────────────────▼──────────────────────────────────────┐
│                    CAMADA DE DADOS                           │
│                  (Data Layer — Repository Pattern)           │
│                                                              │
│  src/layers/data/produto.repository.ts  (INTERFACE)         │
│    - Contrato abstrato do repositório                        │
│    - A camada de negócio depende APENAS desta interface      │
│                                                              │
│  src/layers/data/sqlite/                                     │
│    database.ts              → Singleton SQLite + schema      │
│    produto.sqlite-repository.ts → Implementação concreta    │
│      · Queries SQL isoladas aqui                            │
│      · Busca por nome (LIKE), filtro, paginação             │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                    BANCO DE DADOS                            │
│                                                              │
│  database/produtos.db  (SQLite)                             │
│    - WAL mode para melhor concorrência                       │
│    - Índices em categoria e criado_em                       │
└─────────────────────────────────────────────────────────────┘
```

---

## Shared (Código Compartilhado)

```
src/shared/
├── errors/
│   ├── app-error.ts       → Hierarquia: AppError, NotFoundError, ValidationError...
│   └── error-handler.ts   → handleApiError(), safeAction(), devLog()
├── dtos/
│   └── produto.dto.ts     → Schemas Zod + Types TypeScript
└── utils/
    ├── constants.ts       → CATEGORIAS, CATEGORIA_CORES
    └── formatters.ts      → formatarPreco(), corCategoria(), statusEstoque()
```

---

## Fluxo de uma Requisição SSR (GET /)

```
1. Usuário acessa http://localhost:3000/
2. Next.js roteia para app/page.tsx (Server Component)
3. page.tsx chama parseFiltros(searchParams) → extrai filtros da URL
4. page.tsx instancia getProdutoService() → ProdutoService
5. ProdutoService.listar(filtros) é chamado
6. ProdutoService chama IProdutoRepository.findAll(filtros)
7. SQLiteProdutoRepository executa: SELECT * FROM produtos WHERE ...
8. SQLite retorna Produto[]
9. ProdutoService retorna Produto[] para page.tsx
10. page.tsx mapeia Produto[] → ProdutoCardVM[] via toProdutoCard()
11. page.tsx renderiza <CardProduto vm={vm} /> para cada item
12. Next.js serializa o React tree para HTML
13. HTML completo (com dados!) é enviado ao navegador
14. Navegador exibe a página — sem nenhuma chamada fetch() adicional
```

**Onde o SSR ocorre:** Na linha `const produtos = service.listar(filtros)` dentro de `app/page.tsx`. Este código executa no processo Node.js do servidor, nunca no cliente.

---

## Fluxo de uma Mutação (POST — Criar Produto)

```
1. Usuário preenche o formulário em /produtos/novo
2. Clica "Cadastrar Produto"
3. FormularioProduto (Client Component) submete o FormData
4. Next.js chama a Server Action criarProduto() em lib/actions.ts
5. criarProduto() chama controllerCriarProduto(formData)
6. Controller chama parseProdutoForm(formData):
   a. CriarProdutoFormSchema.safeParse(raw) — valida com Zod
   b. Se inválido: lança ValidationError com fieldErrors por campo
   c. Se válido: retorna CriarProdutoInput tipado
7. Controller chama getProdutoService().criar(dados)
8. ProdutoService aplica regras de negócio (preço >= 0, estoque >= 0, etc.)
9. Se regra violada: lança BusinessRuleError
10. ProdutoService chama repository.create(dados)
11. SQLiteProdutoRepository executa: INSERT INTO produtos...
12. ID do novo produto é retornado
13. revalidatePath('/') — invalida o cache da listagem
14. redirect('/produtos/${id}') — redireciona para o detalhe

Em caso de erro:
  - ValidationError → retorna {success: false, fieldErrors} para o formulário
  - BusinessRuleError → retorna {success: false, error: mensagem}
  - O FormularioProduto exibe os erros por campo sem recarregar a página
```

---

## Onde o SSR Está Ocorrendo

| Arquivo | Tipo | Momento |
|---------|------|---------|
| `app/page.tsx` | Server Component | A cada requisição GET / |
| `app/produtos/[id]/page.tsx` | Server Component | A cada requisição GET /produtos/:id |
| `app/produtos/[id]/editar/page.tsx` | Server Component | A cada requisição GET /produtos/:id/editar |
| `app/api/*/route.ts` | Route Handler | A cada requisição de API |

**Componentes Client** (executam no browser):
- `FiltroProdutos.tsx` — atualiza URL, não faz fetch
- `FormularioProduto.tsx` — gerencia estado de formulário e erros
- `BotaoExcluir.tsx` — chama Server Action e mostra loading

---

## Como a Separação de Responsabilidades Facilita a Manutenção

### Trocar o banco de dados
Criar `PostgreSQLProdutoRepository` implementando `IProdutoRepository`.
Alterar apenas `getProdutoRepository()` para retornar a nova instância.
**Nenhuma mudança no Service, Controller ou Páginas.**

### Adicionar nova regra de negócio
Editar apenas `produto.service.ts`.
Exemplo: "produto não pode ser criado com preço acima de R$ 50.000" — 3 linhas de código.

### Adicionar novo campo ao produto
1. `shared/dtos/produto.dto.ts` — adicionar ao schema Zod
2. `layers/data/sqlite/database.ts` — migration SQL
3. `layers/data/sqlite/produto.sqlite-repository.ts` — incluir no INSERT/UPDATE
4. `FormularioProduto.tsx` — adicionar o campo no form
5. View Models — incluir na transformação se necessário

### Testar uma regra de negócio isoladamente
```typescript
// Teste unitário — zero dependência de framework ou banco
const mockRepo: IProdutoRepository = {
  findAll: () => [],
  findById: () => null,
  create: () => 1,
  update: () => true,
  delete: () => true,
}
const service = new ProdutoService(mockRepo)
expect(() => service.criar({ estoque: -1, ... })).toThrow(BusinessRuleError)
```

---

## API REST Disponível

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/produtos` | Lista produtos (filtros: `?busca=&categoria=`) |
| POST | `/api/produtos` | Cria produto (JSON body) |
| GET | `/api/produtos/:id` | Retorna produto por ID |
| PUT | `/api/produtos/:id` | Atualiza produto (JSON body) |
| DELETE | `/api/produtos/:id` | Remove produto |

**Formato de erro padronizado:**
```json
{
  "error": "Produto com ID 99 não encontrado.",
  "code": "NOT_FOUND",
  "status": 404,
  "fieldErrors": { "nome": ["Nome deve ter pelo menos 2 caracteres."] }
}
```

---

## Dependências

| Pacote | Uso |
|--------|-----|
| `next` 14 | Framework full-stack |
| `react` 18 | UI |
| `better-sqlite3` | Driver SQLite síncrono |
| `zod` | Validação de schema em runtime |
| `typescript` | Tipagem estática |
| `tailwindcss` | Estilização utilitária |
