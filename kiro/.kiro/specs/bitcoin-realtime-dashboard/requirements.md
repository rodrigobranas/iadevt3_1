# Requirements Document

## Introduction

Este documento descreve os requisitos para um painel de exibição de preços de Bitcoin em tempo real. O sistema permitirá que usuários visualizem o preço atual do Bitcoin, variações de preço, e gráficos históricos atualizados automaticamente.

## Glossary

- **Dashboard**: O painel de controle web que exibe informações sobre Bitcoin
- **Bitcoin Price API**: Serviço externo que fornece dados de preço do Bitcoin
- **Frontend Application**: Aplicação React que renderiza a interface do usuário
- **Backend Service**: Serviço Node.js que gerencia requisições e comunicação com APIs externas
- **Price Update**: Atualização do preço do Bitcoin recebida da API
- **User**: Pessoa que acessa o painel através do navegador

## Requirements

### Requirement 1

**User Story:** Como um usuário, eu quero ver o preço atual do Bitcoin em USD, para que eu possa acompanhar o valor da criptomoeda em tempo real.

#### Acceptance Criteria

1. WHEN the User accesses the Dashboard, THE Frontend Application SHALL display the current Bitcoin price in USD within 2 seconds
2. WHEN a Price Update is received, THE Frontend Application SHALL update the displayed price within 500 milliseconds
3. THE Frontend Application SHALL format the price with 2 decimal places and include the USD currency symbol
4. THE Frontend Application SHALL display a loading indicator while fetching the initial price data

### Requirement 2

**User Story:** Como um usuário, eu quero ver a variação percentual do preço do Bitcoin nas últimas 24 horas, para que eu possa entender se o valor está subindo ou descendo.

#### Acceptance Criteria

1. WHEN the Dashboard displays the Bitcoin price, THE Frontend Application SHALL display the 24-hour percentage change alongside the current price
2. IF the percentage change is positive, THEN THE Frontend Application SHALL display the value in green color with an upward arrow indicator
3. IF the percentage change is negative, THEN THE Frontend Application SHALL display the value in red color with a downward arrow indicator
4. THE Frontend Application SHALL format the percentage with 2 decimal places and include the percentage symbol

### Requirement 3

**User Story:** Como um usuário, eu quero que o preço seja atualizado automaticamente, para que eu não precise recarregar a página manualmente.

#### Acceptance Criteria

1. THE Backend Service SHALL fetch Bitcoin price updates from the Bitcoin Price API every 30 seconds
2. WHEN a new Price Update is available, THE Backend Service SHALL send the updated data to connected clients
3. THE Frontend Application SHALL maintain a persistent connection to receive real-time updates
4. IF the connection is lost, THEN THE Frontend Application SHALL attempt to reconnect every 5 seconds with a maximum of 10 retry attempts

### Requirement 4

**User Story:** Como um usuário, eu quero ver um gráfico com o histórico de preços recente, para que eu possa visualizar a tendência do Bitcoin.

#### Acceptance Criteria

1. THE Frontend Application SHALL display a line chart showing Bitcoin price history for the last 24 hours
2. WHEN a Price Update is received, THE Frontend Application SHALL add the new data point to the chart
3. THE Frontend Application SHALL display time labels on the X-axis and price values on the Y-axis
4. THE Frontend Application SHALL limit the chart to display a maximum of 100 data points to maintain performance

### Requirement 5

**User Story:** Como um usuário, eu quero ver informações adicionais sobre o Bitcoin, para que eu tenha uma visão mais completa do mercado.

#### Acceptance Criteria

1. THE Frontend Application SHALL display the highest price reached in the last 24 hours
2. THE Frontend Application SHALL display the lowest price reached in the last 24 hours
3. THE Frontend Application SHALL display the trading volume in the last 24 hours
4. THE Frontend Application SHALL update these metrics whenever a Price Update is received

### Requirement 6

**User Story:** Como um usuário, eu quero que o painel seja responsivo, para que eu possa acessá-lo em diferentes dispositivos.

#### Acceptance Criteria

1. THE Frontend Application SHALL adapt the layout for screen widths below 768 pixels
2. WHEN displayed on mobile devices, THE Frontend Application SHALL stack components vertically
3. THE Frontend Application SHALL maintain readability of all text elements on screens with minimum width of 320 pixels
4. THE Frontend Application SHALL ensure the chart remains interactive and readable on touch devices
