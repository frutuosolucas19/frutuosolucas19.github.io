# Portfólio de Lucas de Liz Frutuoso

Site pessoal em português e inglês, feito com React e Vite e publicado no GitHub Pages em https://frutuosolucas19.github.io. A versão em inglês abre direto em https://frutuosolucas19.github.io/?lang=en.

Mostra o Acessibilit Report, meu TCC em Engenharia de Software na UDESC: um app Android com API em Java (Quarkus e PostgreSQL) para denúncias de falta de acessibilidade. A identidade visual usa azul-claro, a fonte Atkinson Hyperlegible (feita para leitura com baixa visão) e o nome "lucas" escrito em braille. As cores passam no contraste mínimo da WCAG.

## Rodar na sua máquina

Precisa do Node.js 20 ou mais novo.

```bash
npm install
npm run dev
```

O site abre em http://localhost:5173.

## Onde mudar o conteúdo

Todos os textos, nos dois idiomas, ficam em `src/data.js`. Os componentes em `src/components` só montam a página a partir desses dados.

## Publicação

O workflow em `.github/workflows/deploy.yml` gera o site e publica no GitHub Pages a cada push na branch `main`.

A página `public/tcc.html` redireciona para o PDF do TCC no repositório institucional da UDESC.
