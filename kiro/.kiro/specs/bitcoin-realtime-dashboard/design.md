# Design Document - Bitcoin Real-Time Dashboard

## Overview

O painel de Bitcoin em tempo real será construído utilizando a stack existente do projeto: React com Vite no frontend e Node.js com Express no backend. O sistema utilizará WebSockets para comunicação em tempo real e integrará com APIs públicas de criptomoedas para obter dados atualizados do Bitcoin.

A arquitetura seguirá o padrão cliente-servidor já estabelecido, com o backend atuando como intermediário entre as APIs externas e o frontend, garantindo segurança e controle sobre as requisições.

## Architecture

### High-Level Architecture

```
┌─────────────────┐         WebSocket/HTTP        ┌──────────────────┐
│                 │◄──────────────────────────────►│                  │
│  React Frontend │                                │  Express Backend │
│   (Port 5173)   │                                │   (Port 3000)    │
│                 │                                │                  │
└─────────────────┘                                └────────┬─────────┘
                                                            │
                                                            │ HTTPS
                                                            ▼
                                                   ┌─────────────────┐
                                                   │  CoinGecko API  │
                                                   │  (External)     │
                                                   └─────────────────┘
```

### Technology Stack

**Frontend:**
- React 19.1.1
- Vite (build tool)
- TailwindCSS (styling)
- Lucide React (icons)
- Recharts (charting library - to be added)
- Socket.io-client (WebSocket - to be added)

**Backend:**
- Node.js with TypeScript
- Express 5.1.0
- Socket.io (WebSocket server - to be added)
- Axios (HTTP client - to be added)
- Node-cache (in-memory caching - to be added)

### API Selection

Utilizaremos a **CoinGecko API** (free tier) como fonte principal de dados:
- Endpoint: `https://api.coingecko.com/api/v3/simple/price`
- Parâmetros: `ids=bitcoin&vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true&include_last_updated_at=true`
- Rate limit: 10-30 calls/minute (free tier)
- Não requer API key para endpoints básicos

## Components and Interfaces

### Backend Components

#### 1. Bitcoin Service (`src/services/bitcoinService.ts`)

Responsável por buscar e processar dados do Bitcoin.

```typescript
interface BitcoinData {
  price: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  lastUpdated: number;
}

class BitcoinService {
  async fetchCurrentPrice(): Promise<BitcoinData>
  async fetchHistoricalData(hours: number): Promise<HistoricalDataPoint[]>
}
```

#### 2. WebSocket Manager (`src/services/websocketService.ts`)

Gerencia conexões WebSocket e broadcasting de atualizações.

```typescript
class WebSocketService {
  initialize(server: Server): void
  broadcastPriceUpdate(data: BitcoinData): void
  getConnectedClients(): number
}
```

#### 3. Cache Manager (`src/services/cacheService.ts`)

Implementa cache em memória para reduzir chamadas à API externa.

```typescript
class CacheService {
  set(key: string, value: any, ttl: number): void
  get(key: string): any | null
  clear(key: string): void
}
```

#### 4. API Routes (`src/routes/bitcoinRoutes.ts`)

```typescript
// GET /api/bitcoin/current - Retorna preço atual
// GET /api/bitcoin/history?hours=24 - Retorna histórico
// GET /api/bitcoin/stats - Retorna estatísticas 24h
```

### Frontend Components

#### 1. Dashboard Layout (`src/components/Dashboard.jsx`)

Componente principal que organiza o layout do painel.

```jsx
<Dashboard>
  <PriceCard />
  <StatsGrid />
  <PriceChart />
</Dashboard>
```

#### 2. Price Card (`src/components/PriceCard.jsx`)

Exibe o preço atual e variação percentual com indicadores visuais.

Props:
```typescript
interface PriceCardProps {
  price: number;
  change24h: number;
  lastUpdated: number;
  isLoading: boolean;
}
```

#### 3. Stats Grid (`src/components/StatsGrid.jsx`)

Grid com estatísticas adicionais (high, low, volume).

Props:
```typescript
interface StatsGridProps {
  high24h: number;
  low24h: number;
  volume24h: number;
}
```

#### 4. Price Chart (`src/components/PriceChart.jsx`)

Gráfico de linha mostrando histórico de preços.

Props:
```typescript
interface PriceChartProps {
  data: HistoricalDataPoint[];
  isLoading: boolean;
}
```

#### 5. WebSocket Hook (`src/hooks/useWebSocket.js`)

Custom hook para gerenciar conexão WebSocket.

```javascript
function useWebSocket(url) {
  // Returns: { data, isConnected, error, reconnect }
}
```

#### 6. Bitcoin Data Hook (`src/hooks/useBitcoinData.js`)

Custom hook para gerenciar estado dos dados do Bitcoin.

```javascript
function useBitcoinData() {
  // Returns: { currentData, historicalData, isLoading, error, refetch }
}
```

## Data Models

### BitcoinData Model

```typescript
interface BitcoinData {
  price: number;              // Preço atual em USD
  change24h: number;          // Variação percentual 24h
  high24h: number;            // Maior preço 24h
  low24h: number;             // Menor preço 24h
  volume24h: number;          // Volume de negociação 24h
  lastUpdated: number;        // Timestamp da última atualização
}
```

### HistoricalDataPoint Model

```typescript
interface HistoricalDataPoint {
  timestamp: number;          // Unix timestamp
  price: number;              // Preço em USD
}
```

### WebSocket Message Model

```typescript
interface WebSocketMessage {
  type: 'price_update' | 'connection' | 'error';
  data: BitcoinData | null;
  timestamp: number;
}
```

## Error Handling

### Backend Error Handling

1. **API Failures**: Implementar retry logic com exponential backoff
   - Máximo de 3 tentativas
   - Delay inicial de 1s, dobrando a cada tentativa
   - Fallback para dados em cache se disponíveis

2. **Rate Limiting**: Monitorar rate limits da API
   - Implementar throttling de requisições
   - Usar cache agressivamente para reduzir chamadas

3. **WebSocket Errors**: Gerenciar desconexões
   - Implementar heartbeat para detectar conexões mortas
   - Cleanup automático de conexões inativas

### Frontend Error Handling

1. **Network Errors**: Exibir mensagens amigáveis
   - Toast notifications para erros temporários
   - Fallback UI para falhas críticas

2. **WebSocket Disconnection**: Reconexão automática
   - Máximo de 10 tentativas
   - Intervalo de 5 segundos entre tentativas
   - Indicador visual de status de conexão

3. **Data Validation**: Validar dados recebidos
   - Verificar tipos e valores esperados
   - Usar valores padrão para dados inválidos

## Testing Strategy

### Backend Testing

1. **Unit Tests**
   - Testar serviços isoladamente com mocks
   - Validar lógica de cache
   - Testar formatação e transformação de dados

2. **Integration Tests**
   - Testar endpoints da API
   - Validar integração com API externa (usando mocks)
   - Testar fluxo completo de WebSocket

### Frontend Testing

1. **Component Tests**
   - Testar renderização de componentes com diferentes props
   - Validar comportamento de loading e error states
   - Testar interações do usuário

2. **Hook Tests**
   - Testar custom hooks isoladamente
   - Validar lógica de reconexão WebSocket
   - Testar gerenciamento de estado

### E2E Testing

- Testar fluxo completo de carregamento do dashboard
- Validar atualização em tempo real
- Testar responsividade em diferentes dispositivos

## Performance Considerations

1. **Caching Strategy**
   - Cache de 30 segundos para dados atuais
   - Cache de 5 minutos para dados históricos
   - Invalidação de cache em caso de erro

2. **Chart Optimization**
   - Limitar dados do gráfico a 100 pontos
   - Usar debouncing para atualizações do gráfico
   - Implementar virtualização se necessário

3. **WebSocket Optimization**
   - Throttle de mensagens no servidor (máximo 1 por segundo)
   - Compressão de mensagens WebSocket
   - Cleanup de listeners não utilizados

4. **Bundle Size**
   - Code splitting para componentes de gráfico
   - Lazy loading de componentes não críticos
   - Tree shaking de bibliotecas não utilizadas

## Responsive Design

### Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Layout Adaptations

**Mobile:**
- Stack vertical de todos os componentes
- Gráfico com altura reduzida (200px)
- Grid de stats em 2 colunas

**Tablet:**
- Grid de 2 colunas para stats
- Gráfico com altura média (300px)

**Desktop:**
- Layout em grid completo
- Gráfico com altura total (400px)
- Grid de stats em 4 colunas

## Security Considerations

1. **API Key Protection**: Nunca expor API keys no frontend
2. **CORS Configuration**: Configurar CORS adequadamente para produção
3. **Rate Limiting**: Implementar rate limiting no backend
4. **Input Validation**: Validar todos os inputs de usuário
5. **WebSocket Authentication**: Implementar autenticação básica se necessário

## Deployment Considerations

1. **Environment Variables**
   - `COINGECKO_API_KEY` (se usar tier pago)
   - `PORT` (porta do backend)
   - `FRONTEND_URL` (para CORS)
   - `NODE_ENV` (production/development)

2. **Build Process**
   - Frontend: `npm run build` (gera dist/)
   - Backend: `npm run build` (compila TypeScript)

3. **Monitoring**
   - Log de erros de API
   - Monitorar número de conexões WebSocket
   - Tracking de rate limits
