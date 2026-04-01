# 📦 ProdutoApp — Next.js + SQLite + SSR

Projeto de cadastro de produtos desenvolvido como exercício de **Arquitetura de Software**, demonstrando a integração de frontend, backend e banco de dados em uma única aplicação Next.js com **Server-Side Rendering (SSR)**.

---

## 🚀 Como Rodar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
npm run dev

# 3. Acesse no navegador
http://localhost:3000
```

> O banco de dados SQLite é criado automaticamente na primeira execução em `database/produtos.db`. Nenhuma configuração extra é necessária.

---

## 📁 Estrutura do Projeto

```
produto-app/
├── app/
│   ├── layout.tsx              # Layout raiz (Navbar + Footer)
│   ├── page.tsx                # ⭐ Lista de produtos com SSR
│   ├── not-found.tsx           # Página 404
│   ├── globals.css             # Estilos globais + variáveis CSS
│   ├── api/
│   │   └── produtos/
│   │       └── route.ts        # API REST opcional (GET / POST)
│   └── produtos/
│       ├── novo/
│       │   └── page.tsx        # Formulário de cadastro
│       └── [id]/
│           ├── page.tsx        # Detalhe do produto (SSR)
│           └── editar/
│               └── page.tsx    # Formulário de edição (SSR)
├── components/
│   └── BotaoExcluir.tsx        # Client Component com confirmação
├── lib/
│   ├── db.ts                   # Conexão SQLite + funções CRUD
│   └── actions.ts              # Server Actions (criar/editar/deletar)
├── database/
│   └── produtos.db             # Gerado automaticamente (não versionar)
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🖥️ O que é SSR e onde está aplicado

**Server-Side Rendering (SSR)** significa que o HTML da página é gerado no **servidor** antes de ser enviado ao navegador. O usuário recebe uma página já com os dados, sem precisar esperar por requisições JavaScript no cliente.

### Onde o SSR acontece neste projeto:

| Arquivo | O que renderiza no servidor |
|---|---|
| `app/page.tsx` | Lista completa de produtos buscada do SQLite |
| `app/produtos/[id]/page.tsx` | Dados de um produto específico |
| `app/produtos/[id]/editar/page.tsx` | Dados atuais para pré-preencher o formulário |

### Como provar que é SSR

Ao rodar `npm run dev` e acessar qualquer página, observe o **terminal do servidor** — você verá logs como:

```
[SERVIDOR] 🖥️  Renderizando página principal com SSR...
[SERVIDOR] 🔍 Buscando todos os produtos no banco...
[SERVIDOR] ✅ Banco de dados SQLite conectado em: .../database/produtos.db
[SERVIDOR] 📦 3 produtos carregados do banco
```

Esses logs aparecem **no terminal**, nunca no console do navegador — prova de que o código executa no servidor.

### Comparação: SSR vs CSR

```
SSR (este projeto):
Servidor → busca dados no SQLite → gera HTML completo → envia ao navegador
Resultado: página carrega com conteúdo já visível

CSR (React puro):
Servidor → envia HTML vazio → navegador executa JS → fetch() → renderiza
Resultado: flash de conteúdo vazio antes dos dados chegarem
```

---

## 🗺️ Rotas Disponíveis

| Rota | Método | Descrição |
|---|---|---|
| `/` | GET | Lista todos os produtos (SSR) |
| `/produtos/novo` | GET | Formulário de cadastro |
| `/produtos/[id]` | GET | Detalhe do produto (SSR) |
| `/produtos/[id]/editar` | GET | Formulário de edição (SSR) |
| `/api/produtos` | GET | API REST — retorna JSON |
| `/api/produtos` | POST | API REST — cria produto via JSON |

---

## 🧩 Arquitetura

```
┌─────────────────────────────────────────────────┐
│                  Next.js App                    │
│                                                 │
│  ┌──────────────┐    ┌──────────────────────┐  │
│  │   Frontend   │    │       Backend        │  │
│  │              │    │                      │  │
│  │  Server      │    │  Server Actions      │  │
│  │  Components  │◄──►│  (lib/actions.ts)    │  │
│  │  (SSR)       │    │                      │  │
│  │              │    │  API Routes          │  │
│  │  Client      │    │  (app/api/...)       │  │
│  │  Components  │    │                      │  │
│  └──────────────┘    └──────────┬───────────┘  │
│                                 │              │
└─────────────────────────────────┼──────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │     SQLite (better-        │
                    │     sqlite3)               │
                    │     database/produtos.db   │
                    └───────────────────────────┘
```

---

## 🛠️ Tecnologias

- **Next.js 14** — App Router, Server Components, Server Actions
- **TypeScript** — tipagem estática
- **better-sqlite3** — banco SQLite síncrono (ideal para servidor)
- **Tailwind CSS** — estilização utilitária
- **SQLite** — banco de dados embutido, sem configuração

---

## 📡 API REST (opcional)

```bash
# Listar todos os produtos
curl http://localhost:3000/api/produtos

# Criar produto via API
curl -X POST http://localhost:3000/api/produtos \
  -H "Content-Type: application/json" \
  -d '{"nome":"Produto Teste","preco":99.90,"categoria":"Outros","estoque":10}'
```

---

*Exercício de Arquitetura de Software — Next.js + SQLite + SSR*
