# Dashboard · Opeth Archive

Painel mobile-first dedicado à discografia e à trajetória da banda Opeth. O projeto permite cadastrar, editar e excluir álbuns, buscar e filtrar a discografia, visualizar cards e um gráfico por eras musicais, além de consultar álbumes pela iTunes Search API.

Projeto da UC15 do curso Técnico em Desenvolvimento de Sistemas do Senac.

**Site no ar:** https://opeth-archive.netlify.app

![Painel do Opeth Archive em desktop](docs/screenshot.png)

## Funcionalidades

- cadastro, edição e exclusão de álbumes com confirmação antes de excluir
- validação de formulário com mensagens por campo
- dados salvos no navegador com `localStorage`
- busca por título ou ano e filtros por década
- restaurar a discografia inicial do projeto
- cards de resumo e gráfico por eras musicais
- painel da iTunes Search API com estados de carregamento, erro e lista vazia
- layout responsivo para celular, tablet e desktop
- navegação por teclado, foco visível e conteúdo acessível

## Tecnologias

- React 19
- Vite
- React Router
- Tailwind CSS 4
- Context API e `localStorage`
- iTunes Search API
- Oxlint e Prettier
- GitHub e Netlify

## Como rodar no seu computador

Pré-requisito: Node.js 20 ou mais novo.

```bash
git clone https://github.com/tusterman11/my-dashboard.git
cd my-dashboard
npm install
cp .env.example .env
npm run dev
```

Abra o endereço exibido pelo terminal, normalmente `http://localhost:5173`.

| Comando                | O que faz                               |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | inicia o servidor de desenvolvimento    |
| `npm run build`        | gera a versão de produção em `dist/`    |
| `npm run preview`      | abre a versão de produção no computador |
| `npm run lint`         | verifica o código com Oxlint            |
| `npm run format:check` | verifica a formatação com Prettier      |

## Variáveis de ambiente

| Variável       | Para que serve                                  | Exemplo                                                           |
| -------------- | ----------------------------------------------- | ----------------------------------------------------------------- |
| `VITE_API_URL` | endereço da iTunes Search API usada pelo painel | `https://itunes.apple.com/search?term=opeth&entity=album&limit=5` |

O arquivo `.env` não é enviado ao GitHub. No Netlify, a variável deve ser configurada em **Site configuration > Environment variables**.

Variáveis com prefixo `VITE_` ficam visíveis no código do navegador. Nunca coloque senha ou chave secreta nelas.

## Autor

Guilherme · [GitHub](https://github.com/tusterman11) · UC15 · Senac · 2026
