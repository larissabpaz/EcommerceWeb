# 🛒 E-Commerce Web (React 19 + TypeScript)

Frontend moderno construído com **React 19**, **TypeScript**, **Vite** e **Tailwind CSS**, projetado sob Feature-Based Architecture para integrar-se de ponta a ponta com a EcommerceApi (.NET 11).

---

## 🏗️ Arquitetura e Estrutura do Projeto

O código é organizado por domínios de negócio (features/) espelhando os recursos da API, mantendo a camada shared/ isolada apenas para infraestrutura HTTP e componentes genéricos reutilizáveis

### Principais Decisões Técnicas

* **Renovação Silenciosa de Sessão (Axios Interceptors):** Intercepta respostas 401 Unauthorized, renova o AccessToken via POST /api/Auth/refresh com fila de requisições concorrentes e refaz a chamada original sem interromper o usuário.
* **Notificações em Tempo Real (SignalR):** Conexão autenticada ao hub /hubs/orders escutando o evento OrderStatusUpdated para atualizar o status dos pedidos do cliente ao vivo.
* **Gerenciamento de Estado Assíncrono (TanStack Query):** Cache inteligente com invalidação automática entre mutações (ex.: ao finalizar um pedido ou editar estoque no painel Admin, a vitrine atualiza imediatamente).
* **Tratamento Padronizado de Erros:** Interpretação nativa de respostas RFC 9457 (ProblemDetails), erros de validação (FluentValidation) e bloqueios de Rate Limiting (429 Too Many Requests).

---

## 🚀 Tecnologias Utilizadas

* **Core:** React 19, TypeScript, Vite
* **Estilização & Ícones:** Tailwind CSS v4, Lucide React
* **Comunicação & Estado:** Axios, TanStack Query (React Query), React Router DOM
* **Tempo Real:** @microsoft/signalr

---

## ⚙️ Como Executar Localmente

### Pré-requisitos
* [Node.js 20+]
* [Backend EcommerceApi em execução] (https://localhost:7209)

### Passo a passo

1. **Clone o repositório e instale as dependências:** 
    ```bash
    git clone https://github.com/larissabpaz/EcommerceWeb.git
    cd EcommerceWeb
    npm install
    ```

2. **Configure a URL da API:**
    Copie o arquivo .env.example para .env:
    ```bash
    cp .env.example .env
    ```

3. **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```
    Acesse no navegador: http://localhost:5173

---

## 🔑 Credenciais para Teste (Admin)

Utilize o usuário administrador criado pelo Database Seeder da API para testar o painel /admin (CRUD de produtos e disparo de status via SignalR):
* **E-mail:** admin@ecommerce.com
* **Senha:** Admin@123

---

## 🧪 Executando os Testes Unitários

Para rodar toda a suíte de testes automatizados:

```bash
npm test
```