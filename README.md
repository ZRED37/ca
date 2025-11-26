# Caminho de Viagem - Explorador de Destinos

Uma aplicação web completa para explorar e comparar destinos de viagem com sistema avançado de mapas interativos do Google Maps.

## 🚀 Funcionalidades

- 📍 Lista de destinos com informações detalhadas
- 🔍 Filtros por tipo (praia, montanha, cidade, campo, histórico)
- 💰 Comparação de preços com gráficos interativos
- 🗺️ **Sistema completo do Google Maps com marcadores personalizados**
- 📱 Interface totalmente responsiva
- 🎯 **Controles avançados de mapa (zoom, tipos, navegação)**
- 🔄 **Sincronização entre filtros e mapa em tempo real**

## 🛠️ Tecnologias Utilizadas

- **Backend**: Node.js, Express.js, SQLite3
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Gráficos**: Chart.js
- **Mapas**: **Google Maps JavaScript API + Geocoding API**
- **Estilos**: CSS3 com animações e design responsivo

## 📦 Instalação e Uso

1. **Instalar dependências**:
   ```bash
   npm install
   ```

2. **Configurar Google Maps API** (obrigatório):
   - Copie `public/config.example.js` para `public/config.js`
   - Obtenha sua chave da API em [Google Cloud Console](https://console.cloud.google.com/)
   - Substitua `SUA_CHAVE_DA_API_AQUI` pela sua chave real
   - Ative as APIs: Maps JavaScript API e Geocoding API

3. **Iniciar o servidor**:
   ``npm init -y           # cria package.json
npm install express   # exemplo: instala express

   npm start
   ```

4. **Acessar a aplicação**:
   Abra seu navegador e acesse: `http://localhost:3000`

## 🗺️ Sistema Google Maps

### ✨ Funcionalidades do Mapa
- **Mapa Interativo**: Visualização completa dos destinos
- **Marcadores Personalizados**: Ícones diferentes por tipo de destino
- **Info Windows**: Pop-ups informativos com detalhes completos
- **Geocodificação**: Conversão automática de endereços para coordenadas
- **Controles Avançados**: Zoom, navegação e tipos de mapa
- **Animações**: Marcadores com efeitos drop e bounce
- **Roteamento**: Botão "Como chegar" para cada destino

### 🎮 Controles do Mapa
- **Centralizar**: Mostra todos os destinos visíveis
- **Alternar Tipo**: Muda entre Mapa, Satélite, Híbrido e Terreno
- **Mostrar Todos**: Exibe todos os marcadores
- **Limpar**: Remove todos os marcadores

### 🎨 Personalização
- **Marcadores por Tipo**: Cores diferentes para cada categoria
- **Estilos Personalizados**: Mapa limpo sem elementos desnecessários
- **Info Windows**: Design moderno com informações completas
- **Responsivo**: Adapta-se perfeitamente a qualquer dispositivo

## 📁 Estrutura do Projeto

```
├── server/
│   ├── serve.js          # Servidor Express
│   ├── server.js         # Configuração do servidor
│   └── db.js             # Configuração do banco SQLite
├── public/
│   ├── index.html        # Página principal com mapa
│   ├── script.js         # JavaScript principal + Google Maps
│   ├── style.css         # Estilos CSS + mapa
│   ├── config.js         # Configurações da API Google Maps
│   └── config.example.js # Exemplo de configuração
├── destinos.db           # Banco de dados SQLite
├── package.json
├── README.md
└── GOOGLE_MAPS_SETUP.md  # Guia completo do Google Maps
```

## 🔑 Configuração da API Google Maps

### 1. Obter Chave da API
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

### 3. Configurar Restrições (Recomendado)
- **Restrições de aplicativo**: HTTP referrers
- **Domínios permitidos**: `localhost`, seu domínio de produção
- **APIs ativas**: Maps JavaScript API, Geocoding API

## 📡 API Endpoints

### GET /destinos
Retorna todos os destinos cadastrados
```json
[
  {
    "id": 1,
    "nome": "Campos do Jordão",
    "tipo": "montanha",
    "preco": 1300,
    "mapa": "Campos+do+Jordão"
  }
]
```

### POST /destinos
Adiciona um novo destino
```json
{
  "nome": "Novo Destino",
  "tipo": "praia",
  "preco": 1200,
  "mapa": "Novo+Destino+SP"
}
```

## 🗄️ Banco de Dados

O projeto usa SQLite com uma tabela `destinos` que contém:
- `id`: Identificador único (auto-incremento)
- `nome`: Nome do destino
- `tipo`: Categoria (praia, montanha, cidade, campo, histórico)
- `preco`: Preço estimado em reais
- `mapa`: Query para busca no Google Maps
- `created_at`: Data de criação (automático)

## 🎯 Scripts Disponíveis

- `npm start`: Inicia o servidor
- `npm run dev`: Inicia o servidor (alias para start)
- `npm test`: Executa testes (não implementado)

### Novos utilitários adicionados

- `GET /destinos/search?term=palavra` - pesquisa no servidor por `nome` ou `tipo` (ex: `/destinos/search?term=ouro`).
- `node scripts/db-stats.js` - imprime estatísticas rápidas do banco (total, distintos, top duplicatas).
 - `node scripts/optimize-images.js <src> <out>` - otimiza imagens (usa sharp). Ex: `npm run optimize-images -- public/images public/images-optimized`

## ✅ Funcionalidades Implementadas

### 🎉 **Sistema Completo do Google Maps**
✅ **Mapa Interativo**: Visualização completa dos destinos  
✅ **Marcadores Personalizados**: Ícones diferentes por tipo  
✅ **Info Windows**: Pop-ups informativos detalhados  
✅ **Geocodificação**: Conversão automática de endereços  
✅ **Controles Avançados**: Zoom, tipos de mapa, navegação  
✅ **Animações**: Efeitos visuais nos marcadores  
✅ **Roteamento**: Botão "Como chegar" para cada destino  
✅ **Filtros Sincronizados**: Mapa e cards sempre sincronizados  

### 🔧 **Funcionalidades Gerais**
✅ **Backend Completo**: Node.js + Express + SQLite  
✅ **API REST**: Endpoints para buscar e adicionar destinos  
✅ **Banco de Dados**: SQLite com tabela de destinos  
✅ **Formulário Interativo**: Adicionar novos destinos  
✅ **Filtros Dinâmicos**: Por tipo e busca por nome  
✅ **Gráficos**: Comparação de preços com Chart.js  
✅ **Interface Responsiva**: Design moderno e adaptável  

## 🚨 Solução de Problemas

### Mapa não carrega
1. Verifique se a chave da API está correta em `config.js`
2. Confirme se as APIs estão ativadas no Google Cloud Console
3. Verifique o console do navegador para erros
4. Consulte `GOOGLE_MAPS_SETUP.md` para instruções detalhadas

### Marcadores não aparecem
1. Verifique se os endereços estão no formato correto
2. Confirme se a Geocoding API está ativada
3. Verifique se há erros de rede
4. Teste com uma chave de API válida

## 🌟 Próximas Melhorias

- [ ] Clustering de marcadores para melhor performance
- [ ] Integração com Google Places API
- [ ] Sistema de rotas personalizadas
- [ ] Mapa offline com cache
- [ ] Integração com outras APIs de turismo
- [ ] Sistema de avaliações e comentários

## 📚 Documentação Adicional

- **`GOOGLE_MAPS_SETUP.md`**: Guia completo de configuração do Google Maps
- **`public/config.example.js`**: Exemplo de configuração da API
- **Console do Navegador**: Para debug e informações de erro

## ⚠️ Importante

- **Nunca compartilhe sua chave da API publicamente**
- **Use restrições de domínio para segurança**
- **Monitore o uso da API no Google Cloud Console**
- **Teste sempre com uma chave válida antes de fazer deploy**

---

**🎯 Sistema Google Maps implementado com sucesso!**  
Agora você tem um mapa interativo completo com todas as funcionalidades avançadas para explorar destinos turísticos.
"# ca" 
"# ca" 
