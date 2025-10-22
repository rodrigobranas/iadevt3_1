# Implementation Plan

- [ ] 1. Configurar dependências e estrutura base do projeto
  - Instalar dependências necessárias no backend (socket.io, axios, node-cache)
  - Instalar dependências necessárias no frontend (socket.io-client, recharts)
  - Criar estrutura de pastas para services, hooks e components
  - _Requirements: 1.1, 3.1_

- [ ] 2. Implementar serviços do backend
- [ ] 2.1 Criar serviço de cache
  - Implementar CacheService em `backend/src/services/cacheService.ts`
  - Adicionar métodos set, get e clear com suporte a TTL
  - _Requirements: 3.1_

- [ ] 2.2 Criar serviço de Bitcoin
  - Implementar BitcoinService em `backend/src/services/bitcoinService.ts`
  - Adicionar método fetchCurrentPrice que integra com CoinGecko API
  - Adicionar método fetchHistoricalData para obter dados das últimas 24 horas
  - Implementar retry logic com exponential backoff
  - Integrar com CacheService para reduzir chamadas à API
  - _Requirements: 1.1, 1.2, 2.1, 2.2, 2.3, 4.1, 5.1, 5.2, 5.3_

- [ ] 2.3 Criar serviço WebSocket
  - Implementar WebSocketService em `backend/src/services/websocketService.ts`
  - Configurar Socket.io server
  - Adicionar método para broadcast de atualizações de preço
  - Implementar heartbeat para detectar conexões inativas
  - _Requirements: 3.2, 3.3_

- [ ] 2.4 Criar rotas da API
  - Implementar rotas em `backend/src/routes/bitcoinRoutes.ts`
  - Adicionar endpoint GET /api/bitcoin/current
  - Adicionar endpoint GET /api/bitcoin/history
  - Adicionar endpoint GET /api/bitcoin/stats
  - Integrar rotas com BitcoinService
  - _Requirements: 1.1, 4.1, 5.1, 5.2, 5.3_

- [ ] 2.5 Atualizar index.ts do backend
  - Integrar WebSocketService com o servidor Express
  - Registrar rotas de Bitcoin
  - Implementar job periódico para buscar preços a cada 30 segundos
  - Configurar broadcast de atualizações via WebSocket
  - _Requirements: 3.1, 3.2_

- [ ] 3. Implementar custom hooks do frontend
- [ ] 3.1 Criar hook useWebSocket
  - Implementar hook em `frontend/src/hooks/useWebSocket.js`
  - Gerenciar conexão Socket.io
  - Implementar lógica de reconexão automática (máximo 10 tentativas, intervalo de 5s)
  - Retornar estado de conexão, dados recebidos e função de reconexão
  - _Requirements: 3.3, 3.4_

- [ ] 3.2 Criar hook useBitcoinData
  - Implementar hook em `frontend/src/hooks/useBitcoinData.js`
  - Integrar com useWebSocket para receber atualizações em tempo real
  - Fazer fetch inicial de dados atuais e históricos
  - Gerenciar estados de loading e error
  - Implementar função refetch manual
  - _Requirements: 1.1, 1.4, 3.2, 4.1_

- [ ] 4. Implementar componentes do frontend
- [ ] 4.1 Criar componente PriceCard
  - Implementar componente em `frontend/src/components/PriceCard.jsx`
  - Exibir preço atual formatado com 2 casas decimais e símbolo USD
  - Exibir variação percentual 24h com cores (verde para positivo, vermelho para negativo)
  - Adicionar indicadores de seta (up/down) usando Lucide icons
  - Exibir timestamp da última atualização
  - Mostrar loading indicator quando apropriado
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 2.1, 2.2, 2.3, 2.4_

- [ ] 4.2 Criar componente StatsGrid
  - Implementar componente em `frontend/src/components/StatsGrid.jsx`
  - Exibir high 24h, low 24h e volume 24h em cards separados
  - Formatar valores monetários adequadamente
  - Aplicar layout responsivo (2 colunas em mobile, 3 em desktop)
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 6.1, 6.2_

- [ ] 4.3 Criar componente PriceChart
  - Implementar componente em `frontend/src/components/PriceChart.jsx`
  - Integrar biblioteca Recharts para renderizar gráfico de linha
  - Configurar eixo X com labels de tempo
  - Configurar eixo Y com valores de preço
  - Limitar visualização a 100 pontos de dados
  - Adicionar animações suaves para novos pontos
  - Implementar responsividade do gráfico
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 6.3, 6.4_

- [ ] 4.4 Criar componente Dashboard
  - Implementar componente em `frontend/src/components/Dashboard.jsx`
  - Integrar useBitcoinData hook
  - Compor layout com PriceCard, StatsGrid e PriceChart
  - Implementar layout responsivo com breakpoints adequados
  - Adicionar indicador de status de conexão WebSocket
  - Gerenciar estados de loading e error globalmente
  - _Requirements: 1.4, 3.3, 6.1, 6.2, 6.3_

- [ ] 4.5 Atualizar App.jsx
  - Substituir implementação atual por componente Dashboard
  - Manter estrutura de layout e estilos globais
  - Remover código obsoleto de polling manual
  - _Requirements: 1.1, 3.2_

- [ ] 5. Implementar tratamento de erros e edge cases
- [ ] 5.1 Adicionar error boundaries no frontend
  - Criar ErrorBoundary component em `frontend/src/components/ErrorBoundary.jsx`
  - Envolver Dashboard com ErrorBoundary
  - Exibir UI de fallback amigável em caso de erros críticos
  - _Requirements: 3.4_

- [ ] 5.2 Implementar toast notifications
  - Adicionar biblioteca de toast (react-hot-toast ou similar)
  - Exibir notificações para erros de conexão temporários
  - Mostrar feedback visual quando reconexão for bem-sucedida
  - _Requirements: 3.4_

- [ ] 5.3 Adicionar validação de dados
  - Implementar funções de validação em `frontend/src/utils/validation.js`
  - Validar estrutura de dados recebidos via WebSocket
  - Aplicar valores padrão para dados inválidos ou ausentes
  - _Requirements: 1.1, 5.4_

- [ ] 6. Otimizações de performance
- [ ] 6.1 Implementar throttling de atualizações do gráfico
  - Adicionar debounce/throttle para atualizações do PriceChart
  - Garantir máximo de 1 atualização por segundo no gráfico
  - _Requirements: 4.2, 4.4_

- [ ] 6.2 Otimizar bundle size
  - Configurar code splitting para Recharts
  - Implementar lazy loading do componente PriceChart
  - Verificar tree shaking de bibliotecas não utilizadas
  - _Requirements: 1.1_

- [ ] 7. Ajustes finais e polish
- [ ] 7.1 Refinar estilos e responsividade
  - Testar layout em diferentes tamanhos de tela (320px mínimo)
  - Ajustar espaçamentos e tamanhos de fonte para mobile
  - Garantir que gráfico seja interativo em touch devices
  - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [ ] 7.2 Adicionar loading states refinados
  - Implementar skeleton loaders para componentes
  - Adicionar transições suaves entre estados
  - _Requirements: 1.4_

- [ ] 7.3 Configurar variáveis de ambiente
  - Criar arquivo .env.example no backend
  - Documentar variáveis necessárias (PORT, FRONTEND_URL)
  - Atualizar código para usar variáveis de ambiente
  - _Requirements: 3.1_
