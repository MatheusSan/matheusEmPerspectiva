# Matheus em Perspectiva

Aplicação React de blog de relatos e reflexões, com Vite. O conteúdo é carregado do Cloud Firestore, nas coleções `reports`.

## Desenvolvimento

Instale as dependências e inicie o servidor local:

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Analytics

O Vercel Web Analytics é inicializado no cliente pelo pacote `@vercel/analytics`.
Para receber métricas, habilite **Analytics** nas configurações do projeto no
painel da Vercel e faça um novo deploy.

## Estrutura

- `index.html` – documento HTML e ponto de entrada da aplicação
- `src/main.jsx` – inicialização do React
- `src/App.jsx` – composição da página, carregamento dos dados e estado
- `src/firebase.js` – configuração do Firebase e leitura das coleções do Firestore
- `src/components/` – cada componente tem sua pasta com `index.jsx` e `style.css`
- `src/components/index.js` – exportações nomeadas dos componentes
- `src/style.css` – estilos da composição da página
- `styles.css` – variáveis, estilos globais e elementos compartilhados
- `.env.example` – modelo das variáveis de configuração do Firebase
