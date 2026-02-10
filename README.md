# Projeto Prático - E-Commerce Simulado

### Desenvolvido por Vinícius Vieira de Arruda Souza

Este é um projeto de e-commerce moderno desenvolvido para consolidar e demonstrar competências em **React**. O foco principal foi a criação de uma aplicação performática, tipada e com um fluxo de dados, simulando um ambiente real de compras online.

---

## Funcionalidades de Destaque

* **Busca Inteligente com Navegação por Teclado:** Implementação de uma barra de pesquisa com dropdown de sugestões, permitindo que o usuário navegue pelos resultados utilizando as setas (`↑` `↓`) e confirme a seleção com `Enter`.
* **Gestão de Estado Atômica com Zustand:** Gerenciamento de carrinho e produtos utilizando seletores atômicos, garantindo que apenas os componentes necessários sejam renderizados novamente, otimizando a performance global.
* **Roteamento Dinâmico (Data Mode):** Utilização das novas APIs do **React Router v7**, empregando `Loaders` para buscar dados antes da renderização da página, eliminando estados de carregamento manuais e "pulos" de layout.
* **Experiência de Compra Completa:** Fluxo completo desde a listagem de produtos, página de detalhes dinâmica (via `useParams` e `loaders`), gerenciamento de quantidades no carrinho e modal de confirmação para limpeza de dados.



---

## Stack Tecnológica

### Core
* **React 18/19:** Biblioteca base para construção da interface.
* **TypeScript:** Garantia de tipagem estática e segurança no fluxo de dados.

### Gerenciamento de Estado e Rotas
* **Zustand:** Gerenciamento de estado global simples, rápido e escalável.
* **React Router v7:** Navegação dinâmica entre páginas com suporte a Data Loaders.

### Estilização e UI
* **Tailwind CSS:** Estilização padronizada, consistente e de fácil manutenção.
* **Lucide React:** Conjunto de ícones consistentes e leves.

### Backend & Requests
* **Axios:** Cliente HTTP para comunicação com a API.
* **JSON Server:** Simulação de uma API REST para persistência e consumo de dados dos produtos.

---

## Estrutura de Pastas

```text
src/
 ├── @types/     # Definições de tipos TypeScript
 ├── components/ # UI Reutilizável 
 ├── pages/      # Telas principais
 ├── services/   # Configuração do Axios e chamadas à API
 ├── store/      # Gerenciamento de estado global com Zustand
 └── main.tsx    # Ponto de entrada e configuração de rotas
```

---

## Como Rodar o Projeto

### 1. Clone o repositório:
```bash
git clone https://github.com/vinivieira-souza/E-Commerce-Simulado.git
```
### 2. Instale as dependências:
```bash
npm install 
```
### 3. Inicie o Projeto: 
* **3.1. Inicie separadamente:**
```bash
npx json-server --watch db.json --port 3001
npm run dev
```
* **3.2. Inicie o projeto completo:**
```bash
npm run dev:all
```

---

## Próximos Passos
* **[ ] Implementação de persistência no carrinho**
* **[ ] Criação de um sistema de cadastro e autenticação de usuário.**
* **[ ] Integração com gateway de pagamento (simulado).**
* **[ ] Deploy da aplicação.**
