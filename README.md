# DIW 26/27: React e Next.js (Labs 9, 10 e 11)

Aplicação feita com **React** e **Next.js** (App Router), **TypeScript** e **Tailwind CSS** para a unidade curricular Desenvolvimento de Interfaces Web, Licenciatura em Engenharia Informática, ULusófona.

Autor: Jânio Kevin Luduvice Almeida (a22505781).

## Aplicação em produção

- **Vercel:** https://lab-9-ten.vercel.app
- **Repositório:** https://github.com/janio-almeida-a22505781/lab-9

## Como correr

```bash
npm install
npm run dev
```

Abre http://localhost:3000. As páginas de produtos e categorias precisam de ligação à Internet (API da DEISI Shop).

| Comando                | O que faz                                      |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento                    |
| `npm run build`        | Build de produção (também verifica TypeScript) |
| `npm run lint`         | ESLint                                         |
| `npm run format:check` | Verifica a formatação com o Prettier           |
| `npm run format`       | Formata os ficheiros com o Prettier            |

## Páginas

| Rota                | Lab | Conteúdo                                                                 |
| ------------------- | --- | ------------------------------------------------------------------------ |
| `/`                 | 9   | Página inicial com o componente `MagiaDoJSX` e o botão de likes          |
| `/sobre`            | 9   | Sobre o projeto                                                          |
| `/caracteristicas`  | 9   | Lista com `map` e evento (marcar características favoritas)              |
| `/tecnologias`      | 9   | Cartões das tecnologias lidos de `app/data/tecnologias.json`             |
| `/tecnologias/[id]` | 10  | Detalhe de uma tecnologia, com contador de likes por título              |
| `/contador`         | 10  | Contador de 0 a 10 com cores, histórico e `localStorage`                 |
| `/input`            | 10  | Texto, seletor e lista de tarefas (inserir, editar, apagar)              |
| `/categorias`       | 10  | Categorias da API com logótipo                                           |
| `/categorias/[id]`  | 10  | Produtos de uma categoria                                                |
| `/produtos`         | 11  | Produtos (SWR), pesquisa, ordenação, modal, cesto e compra (`POST /buy`) |
| `/produtos/[id]`    | 11  | Detalhe de um produto (`useParams` e `GET /products/{id}`)               |

O relógio (Lab 10) está no rodapé de todas as páginas.

## Estrutura

```text
app/            rotas (uma pasta por rota, com page.tsx) e app/data/tecnologias.json
components/     um componente por pasta; components/ui/ tem os componentes shadcn
hooks/          useLocalStorage (localStorage com JSON)
lib/            utilitários da API DEISI Shop (fetcher, POST /buy, imagens, preços)
models/         interfaces TypeScript dos dados da API
public/         logótipos das tecnologias e das categorias
```

Cada componente segue as secções de comentários do GitBook: `A. Gestão de Estados`, `B. Fetch de Dados`, `C. Transformação/processamento de Dados`, `D. Funções utilitárias`, `E. Handlers`, `F. Efeitos` e `G. Renderização`. Os comentários `RECEITA:` marcam padrões reutilizáveis (fetch, `useSWR`, `localStorage`, `useEffect`).

## Notas técnicas

- A API devolve o preço como texto e a imagem como caminho relativo; são convertidos em `lib/deisishop.ts`.
- As imagens da API usam `unoptimized`: o servidor Node não valida a cadeia de certificados da API, mas o browser valida.
- `cacheComponents` e `partialPrefetching` estão desligados em `next.config.ts` para seguir o GitBook (`new Date()` no layout e rotas dinâmicas).
- O `localStorage` usa o padrão das aulas (`hooks/useLocalStorage.ts`): um `useState`, um `useEffect` que lê o valor guardado ao carregar a página e outro que o guarda quando muda.
- Chaves do `localStorage`: `likes-<chave>`, `likes-tecnologia-<título>`, `contador`, `tarefas` e `lab11-cart`.

## Deploy na Vercel

1. Fazer commit e push para o GitHub.
2. Em https://vercel.com/new, entrar com o GitHub e importar este repositório (`lab-9`).
3. Aceitar as opções por omissão (Next.js) e fazer o deploy.
4. Copiar o endereço da aplicação para a secção "Aplicação em produção" deste ficheiro.
5. Submeter no Moodle o link do repositório GitHub e o link da Vercel.

## Validação

O CI (GitHub Actions) corre o Prettier, o ESLint e o `next build`.
