# Configuração do Sistema Google Maps

## 🗺️ Funcionalidades Implementadas

Este sistema inclui um mapa interativo completo do Google Maps com as seguintes funcionalidades:

### ✨ Características Principais
- **Mapa Interativo**: Visualização completa dos destinos turísticos
- **Marcadores Personalizados**: Ícones diferentes para cada tipo de destino
- **Info Windows**: Pop-ups informativos com detalhes dos destinos
- **Geocodificação**: Conversão automática de endereços para coordenadas
- **Controles Avançados**: Zoom, navegação e tipos de mapa
- **Filtros Inteligentes**: Busca e filtragem por tipo de destino
- **Integração com API**: Sistema completo de gerenciamento de destinos

### 🎯 Funcionalidades Específicas
- **Marcadores Animados**: Drop e bounce animations
- **Tipos de Mapa**: Roadmap, Satélite, Híbrido e Terreno
- **Controles de Mapa**: Centralizar, mostrar todos, limpar marcadores
- **Roteamento**: Botão "Como chegar" para cada destino
- **Responsivo**: Funciona perfeitamente em dispositivos móveis

## 🔑 Configuração da API

### 1. Obter Chave da API Google Maps

1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione um existente
3. Ative a **Maps JavaScript API**
4. Ative a **Geocoding API**
5. Crie credenciais (chave da API)
6. Configure restrições de domínio para segurança

### 2. Configurar a Chave

Edite o arquivo `public/config.js`:

```javascript
const GOOGLE_MAPS_CONFIG = {
  API_KEY: 'SUA_CHAVE_DA_API_AQUI', // ← Substitua aqui
  // ... outras configurações
};
```

E também no arquivo `public/index.html`:

```html
<script src="https://maps.googleapis.com/maps/api/js?key=SUA_CHAVE_DA_API_AQUI&libraries=places"></script>
```

### 3. Configurar Restrições (Recomendado)

No Google Cloud Console:
- **Restrições de aplicativo**: HTTP referrers
- **Domínios permitidos**: `localhost`, seu domínio de produção
- **APIs ativas**: Maps JavaScript API, Geocoding API

## 🚀 Como Usar

### Iniciar a Aplicação

```bash
npm start
```

A aplicação estará disponível em `http://localhost:3000`

### Funcionalidades do Mapa

#### Controles Principais
- **Centralizar**: Ajusta o mapa para mostrar todos os destinos
- **Alternar Tipo**: Muda entre tipos de mapa (Mapa, Satélite, Híbrido, Terreno)
- **Mostrar Todos**: Exibe todos os marcadores visíveis
- **Limpar**: Remove todos os marcadores do mapa

#### Interação com Marcadores
- **Clique**: Abre info window com detalhes do destino
- **Hover**: Animação de bounce no marcador
- **Info Window**: Mostra informações completas + botão "Como chegar"

#### Filtros e Busca
- **Busca por texto**: Filtra por nome ou tipo
- **Filtros por tipo**: Checkboxes para praia, montanha, cidade
- **Sincronização**: Filtros afetam tanto os cards quanto o mapa

## 🛠️ Personalização

### Cores dos Marcadores por Tipo
```javascript
const icons = {
  praia: 'blue-dot.png',      // Azul para praias
  montanha: 'green-dot.png',  // Verde para montanhas
  cidade: 'red-dot.png',      // Vermelho para cidades
  campo: 'yellow-dot.png',    // Amarelo para campos
  histórico: 'orange-dot.png' // Laranja para locais históricos
};
```

### Estilos do Mapa
```javascript
MAP_STYLES: [
  {
    featureType: "poi",           // Remove pontos de interesse
    elementType: "labels",
    stylers: [{ visibility: "off" }]
  },
  {
    featureType: "transit",       // Remove labels de transporte
    elementType: "labels",
    stylers: [{ visibility: "off" }]
  }
]
```

### Configurações de Animação
```javascript
MARKER_ANIMATION_DURATION: 1500,  // Duração da animação em ms
INFO_WINDOW_MAX_WIDTH: 300,       // Largura máxima das info windows
```

## 🔧 Estrutura dos Arquivos

```
public/
├── index.html          # Interface principal com mapa
├── style.css           # Estilos CSS para mapa e controles
├── script.js           # Lógica principal do mapa e destinos
├── config.js           # Configurações da API Google Maps
└── GOOGLE_MAPS_SETUP.md # Este arquivo de instruções
```

## 📱 Responsividade

O sistema é totalmente responsivo:
- **Desktop**: Mapa de 500px de altura com controles horizontais
- **Mobile**: Mapa de 400px com controles verticais
- **Adaptativo**: Layout se ajusta automaticamente ao tamanho da tela

## 🚨 Solução de Problemas

### Mapa não carrega
1. Verifique se a chave da API está correta
2. Confirme se as APIs estão ativadas no Google Cloud Console
3. Verifique o console do navegador para erros

### Marcadores não aparecem
1. Verifique se os endereços estão no formato correto
2. Confirme se a Geocoding API está ativada
3. Verifique se há erros de rede

### Performance lenta
1. Limite o número de marcadores simultâneos
2. Use clustering para muitos marcadores
3. Implemente lazy loading para grandes datasets

## 🌟 Próximas Melhorias

- [ ] Clustering de marcadores para melhor performance
- [ ] Integração com Google Places API
- [ ] Sistema de rotas personalizadas
- [ ] Mapa offline com cache
- [ ] Integração com outras APIs de turismo
- [ ] Sistema de avaliações e comentários

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique este arquivo de configuração
2. Consulte a [documentação oficial do Google Maps](https://developers.google.com/maps)
3. Verifique os logs do console do navegador
4. Teste com uma chave de API válida

---

**⚠️ Importante**: Nunca compartilhe sua chave da API publicamente. Use restrições de domínio para segurança.
