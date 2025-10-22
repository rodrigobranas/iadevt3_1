# Bitcoin Price Monitor

## 📋 Descrição

Aplicação para monitoramento do preço do Bitcoin em tempo real, composta por:
- **Backend**: API Node.js/Express que consome a API do Bitcoin de forma segura
- **Frontend**: Interface React com design moderno usando Tailwind CSS

## 🚀 Funcionalidades

- ✅ Monitoramento do preço do Bitcoin em tempo real
- ✅ Atualização automática a cada 30 segundos
- ✅ Interface responsiva e atrativa
- ✅ Indicador de status da API
- ✅ Botão para atualização manual
- ✅ Tratamento de erros

## 🛠️ Tecnologias

### Backend
- Node.js
- Express
- TypeScript
- dotenv (para variáveis de ambiente)

### Frontend
- React 19
- Tailwind CSS
- Vite

## 📦 Instalação e Execução

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm

### Backend
```bash
# Navegar para o diretório do backend
cd backend

# Instalar dependências
npm install

# Executar em modo de desenvolvimento
npm run dev
```

O backend estará disponível em: `http://localhost:3000`

### Frontend
```bash
# Navegar para o diretório do frontend
cd frontend

# Instalar dependências
npm install

# Executar em modo de desenvolvimento
npm run dev
```

O frontend estará disponível em: `http://localhost:5173`

## 🔧 Configuração

### Variáveis de Ambiente

O arquivo `.env` no backend já está configurado com:
```
PORT=3000
BITCOIN_API_KEY=kIwRwVNydIUrJzArE4LajA==xX81Zit9JC2zePiQ
```

⚠️ **Importante**: A chave da API está segura no backend e não é exposta no frontend.

## 📡 API Endpoints

### GET /health
Verifica o status do servidor
```json
{
  "status": "healthy",
  "timestamp": "2025-10-22T02:19:46.684Z"
}
```

### GET /api/bitcoin
Retorna o preço atual do Bitcoin
```json
{
  "price": "108780.43",
  "timestamp": "2025-10-22T02:19:46.684Z"
}
```

## 🎨 Interface

O painel de monitoramento inclui:
- **Preço atual** formatado em USD
- **Indicador visual** "Live" com animação
- **Timestamp** da última atualização
- **Botão de refresh** manual
- **Status da API** na parte inferior da tela

## 🔄 Atualização Automática

O frontend atualiza automaticamente o preço a cada 30 segundos, mas você pode:
- Clicar no botão "Refresh" para atualização manual
- Ver o status da conexão com a API no canto inferior da tela

## 🛡️ Segurança

- A chave da API está armazenada no backend
- O frontend não tem acesso direto à API externa
- Todas as requisições passam pelo backend intermediário

## 📱 Design Responsivo

A interface foi desenvolvida com Tailwind CSS e é totalmente responsiva, funcionando bem em:
- Desktop
- Tablet  
- Mobile