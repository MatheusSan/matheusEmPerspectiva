# Matheus em Perspectiva

Aplicação React de blog de relatos e reflexões, com Vite. O conteúdo é alimentado por `public/data/reports.json`, permitindo atualizar e expandir os relatos sem alterar os componentes.

## Desenvolvimento

Instale as dependências e inicie o servidor local:

```bash
npm install
npm run dev
```

O Vite informará o endereço local para acessar no navegador.

## Build de produção

```bash
npm run build
npm run preview
```

## Como alimentar os relatos

Edite `public/data/reports.json`, adicionando objetos aos arrays `reports` ou `quotes` conforme o formato já existente.

## Estrutura

- `index.html` – documento HTML e ponto de entrada da aplicação
- `src/main.jsx` – inicialização do React
- `src/App.jsx` – composição da página, carregamento dos dados e estado
- `src/components/` – cada componente tem sua pasta com `index.jsx` e `style.css`
- `src/components/index.js` – exportações nomeadas dos componentes
- `src/style.css` – estilos da composição da página
- `styles.css` – variáveis, estilos globais e elementos compartilhados
- `public/data/reports.json` – conteúdo do blog, servido como arquivo estático
