# 🍕 Bella Forneria — Aplicativo Mobile

O **Bella Forneria** é um aplicativo mobile desenvolvido para auxiliar no gerenciamento de pedidos de uma pizzaria.  
O app permite que o garçom abra o pedido de uma mesa, efetue o pedido e finalize caso esteja de acordo com o desejo do cliente.

Este projeto foi desenvolvido utilizando **React Native com Expo**, integrando com um backend Node.js via API REST.

---

## 🚀 Tecnologias Utilizadas

- **React Native**
- **Expo**
- **TypeScript**
- **React Navigation**
- **Axios**
- **Context API**
- **Expo Image / Gesture Handler / Reanimated**

---

## 📁 Estrutura do Projeto

Toda a lógica do app está organizada dentro da pasta `src/`:

src/
├── components/ # Componentes reutilizáveis
├── contexts/ # Context API (ex: autenticação)
├── pages/ # Telas do aplicativo
├── routes/ # Sistema de navegação
└── services/ # Conexão com API e serviços externos


### **components/**
Componentes de UI e elementos compartilhados entre páginas.

### **contexts/**
Armazena estados globais, como autenticação do usuário.

### **pages/**
Contém todas as telas principais do app:

- Login (SignIn)
- Dashboard
- Tela de Pedido
- Finalização

### **routes/**
Configuração das rotas utilizando **React Navigation**.

### **services/**
Implementação da conexão com o backend utilizando **Axios**.

---

## 🔌 Integração com Backend

A comunicação com o servidor é feita pela pasta `services/api.ts`, onde o Axios é configurado apontando para o backend da aplicação, permitindo:

- Login
- Listagem de pedidos
- Consulta por detalhes
- Atualização de status

---

## ▶ Como rodar o projeto

1️⃣ Instale as dependências:

```bash
npm install


