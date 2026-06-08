# ✦ Âmbar Viagens — Portal de Viagens

Portal de viagens desenvolvido com **Next.js 14** (App Router), **TypeScript** e **CSS Modules**, com paleta visual em tons âmbar.

## 🚀 Como Rodar

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Abrir no navegador
# http://localhost:3000
```

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx              # Root layout (metadados, fontes)
│   ├── page.tsx                # Página inicial (/)
│   ├── page.module.css
│   └── destinos/
│       ├── page.tsx            # Listagem de destinos (/destinos)
│       ├── page.module.css
│       └── [id]/
│           ├── page.tsx        # Detalhe do destino (/destinos/:id)
│           └── page.module.css
├── components/
│   ├── Layout/
│   │   ├── Layout.tsx          # Header + Footer reutilizável
│   │   └── Layout.module.css
│   └── CardDestino/
│       ├── CardDestino.tsx     # Card de destino na listagem
│       └── CardDestino.module.css
├── data/
│   └── destinos.ts             # Array de dados dos destinos + tipagem
└── styles/
    └── globals.css             # Variáveis CSS (paleta âmbar) + reset
```

## 🎨 Tecnologias

- **Next.js 14** — App Router, rotas dinâmicas, `generateStaticParams`
- **TypeScript** — tipagem com interfaces (`Destino`)
- **CSS Modules** — escopo local por componente
- **next/image** — otimização automática de imagens
- **next/link** — navegação client-side

## 🌍 Destinos Incluídos

| Destino       | País               | Continente     |
|---------------|--------------------|----------------|
| Santorini     | Grécia             | Europa         |
| Kyoto         | Japão              | Ásia           |
| Machu Picchu  | Peru               | América do Sul |
| Maldivas      | Maldivas           | Ásia           |
| Patagônia     | Argentina / Chile  | América do Sul |
| Marrakech     | Marrocos           | África         |

## 📋 Requisitos Atendidos

- ✅ Estrutura com `create-next-app`
- ✅ Página inicial `/` com apresentação e link para destinos
- ✅ Página `/destinos` com listagem de 6 destinos
- ✅ Rotas dinâmicas `/destinos/[id]` para cada destino
- ✅ Componente `CardDestino` com nome e imagem
- ✅ Componente `Layout` com header e footer em todas as páginas
- ✅ CSS Modules em todos os componentes
- ✅ Paleta âmbar harmônica com variáveis CSS
- ✅ Navegação com `next/link` no menu global
- ✅ Arquivos `.tsx` e `.ts`
