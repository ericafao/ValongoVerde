# Valongo Verde

Guia interativo de espaços verdes, trilhos e percursos do concelho de Valongo e região envolvente, Portugal.

## Stack

- React 18 + Vite
- React Router v6 (hash router)
- Tailwind CSS v3
- Lucide React
- Leaflet.js + react-leaflet
- i18n com Context API (PT-PT / EN)

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Build para produção

```bash
npm run build
# Output em dist/
```

## Deploy no Vercel

1. Push para GitHub
2. Importar repositório em vercel.com
3. Deploy automático a cada push para `main`

O ficheiro `vercel.json` já está configurado para SPA (hash router).

## Adicionar um novo concelho

1. Criar `src/data/municipalities/[nome].js` seguindo o schema de `valongo.js`
2. Importar e adicionar ao array em `src/data/municipalities/index.js`
3. Definir `active: true` para ativar o filtro
4. Nenhum componente precisa de ser alterado

## Estrutura de dados

```
src/data/municipalities/
├── index.js        # Agrega todos os concelhos
├── valongo.js      # Dados completos
├── maia.js         # Estrutura criada, dados vazios (active: false)
├── gondomar.js     # idem
├── paredes.js      # idem
└── penafiel.js     # idem
```

## Idiomas

- Ficheiros de strings de UI: `src/i18n/pt.js` e `src/i18n/en.js`
- Strings de conteúdo com estrutura `{ pt: "...", en: "..." }` nos ficheiros de dados
- Deteção automática de idioma do browser; fallback PT

## Licença

© 2026 Valongo Verde
