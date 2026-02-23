# Naive Lab

Projeto pessoal para testar **Naive UI** com **Vue 3** (Composition API + TypeScript) e validação tipada com **Zod** + **VeeValidate**.

## Objetivo

Laboratório de UI para:

- Testar componentes do Naive UI (Form, Modal, Card, Select)
- Validar integração com Vue 3 + `<script setup lang="ts">`
- Testar formulários com validação tipada
- Servir de base para projetos futuros com Naive UI

## Stack

| Tecnologia | Uso |
|------------|-----|
| **Vue 3** | Framework (Composition API) |
| **Vite** | Bundler |
| **TypeScript** | Linguagem |
| **Naive UI** | Componentes de interface |
| **VeeValidate** | Validação de formulários |
| **Zod** | Schemas e tipagem das regras de validação |

## Estrutura do projeto

```
src/
  components/
    FormLab.vue     # Formulário de teste (Naive UI + VeeValidate)
  schemas/
    user.schemas.ts # Schema Zod (name, email, role)
  App.vue           # Raiz com NMessageProvider
  main.ts           # Entrada + registro do Naive UI + styles
  styles.css        # Fundo e centralização do layout
  vite-env.d.ts     # Tipos para Vite (CSS, .vue)
```

## O que foi feito

- **Configuração do Naive UI** em `main.ts`: registro dos componentes usados (NCard, NForm, NFormItem, NInput, NSelect, NModal, NMessageProvider, etc.).
- **Schema Zod** em `src/schemas/user.schemas.ts`: validação de nome (mín. 3 caracteres), e-mail e cargo (admin/user), com tipo `UserForm` inferido.
- **Formulário de teste** em `FormLab.vue`: uso de `useForm` e `useField` (VeeValidate) com `toTypedSchema(userSchema)`, exibição de erros nos campos e modal + mensagem de sucesso ao enviar.
- **Layout**: fundo em cor única (`#e0e7ff`), formulário centralizado na tela (flex no `#app` + wrapper com largura máxima).

## Como rodar

```bash
npm install
npm run dev
```

Abre no browser o endereço indicado (ex.: `http://localhost:5173`).

```bash
npm run build   # build de produção
npm run preview # preview do build
```

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Sobe o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção (`dist/`) |
| `npm run preview` | Serve o conteúdo de `dist/` localmente |
