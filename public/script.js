let destinos = [];
let map;
let markers = [];
let currentMapType = 'street';

const container = document.getElementById("destinos");

// Coordenadas fixas dos destinos (latitude, longitude)
const coordenadasDestinos = {
  // Destinos originais
  "Campos do Jordão": [-22.7394, -45.5912],
  "Paraty": [-23.2211, -44.7178],
  "Ubatuba": [-23.4339, -45.0839],
  "Ilhabela": [-23.7781, -45.3581],
  "São Roque": [-23.5294, -47.1353],
  "São Paulo": [-23.5505, -46.6333],
  "Rio de Janeiro": [-22.9068, -43.1729],
  "Salvador": [-12.9714, -38.5011],
  "Brasília": [-15.7942, -47.8822],
  "Florianópolis": [-27.5969, -48.5495],
  "Porto Alegre": [-30.0346, -51.2177],
  "Belo Horizonte": [-19.9167, -43.9345],
  "Recife": [-8.0476, -34.8770],
  "Fortaleza": [-3.7319, -38.5267],
  "Manaus": [-3.1190, -60.0217],
  // Mais capitais / cidades brasileiras
  "Curitiba": [-25.4284, -49.2733],
  "Belém": [-1.4558, -48.5044],
  "Goiânia": [-16.6869, -49.2648],
  "São Luís": [-2.5349, -44.2969],
  "Maceió": [-9.6658, -35.7350],
  "João Pessoa": [-7.1195, -34.8450],
  "Natal": [-5.7945, -35.2110],
  "Vitória": [-20.3155, -40.3128],
  "Campo Grande": [-20.4697, -54.6201],
  "Cuiabá": [-15.6014, -56.0979],
  "Teresina": [-5.0919, -42.8016],
  "Aracaju": [-10.9472, -37.0731],
  "Palmas": [-10.1846, -48.3336],
  
  // 🏛️ CIDADES TURÍSTICAS DE MINAS GERAIS 🏛️
  "Ouro Preto": [-20.3855, -43.5036],
  "Tiradentes": [-21.1103, -44.1744],
  "Diamantina": [-18.2419, -43.6033],
  "São João del Rei": [-21.1356, -44.2617],
  "Congonhas": [-20.5014, -43.8575],
  "Mariana": [-20.3769, -43.4147],
  "Sabará": [-19.8900, -43.8078],
  "Caeté": [-19.8819, -43.6689],
  "Santa Bárbara": [-20.3656, -43.4156],
  "Catas Altas": [-20.0739, -43.4078],
  "Serro": [-18.6047, -43.3794],
  "São Francisco": [-15.9489, -44.8644],
  "Pirapora": [-17.3528, -44.9344],
  "Januária": [-15.4889, -44.3619],
  "Montes Claros": [-16.7281, -43.8639],
  "Pocrane": [-19.6208, -41.6339],
  "Governador Valadares": [-18.8511, -41.9494],
  "Ipatinga": [-19.4689, -42.5369],
  "Coronel Fabriciano": [-19.5189, -42.6289],
  "Timóteo": [-19.5819, -42.6469],
  "Nova Lima": [-20.1289, -43.9389],
  "Brumadinho": [-20.1439, -44.2000],
  "Inhotim": [-20.1439, -44.2000],
  "Lavras Novas": [-20.3769, -43.4147],
  "Capela Nova": [-20.9189, -43.6189],
  "Cristina": [-22.2089, -44.4939],
  "São Lourenço": [-22.1169, -45.0539],
  "Caxambu": [-21.9739, -44.9319],
  "Lambari": [-21.9739, -45.3500],
  "Cambuquira": [-21.8089, -45.2939],
  "Baependi": [-21.9589, -44.8900],
  "Aiuruoca": [-21.9739, -44.6044],
  "Itamonte": [-22.2869, -44.8689],
  "Bocaina de Minas": [-22.1689, -44.3939],
  "Passa Quatro": [-22.3889, -44.9689],
  "Itanhandu": [-22.2939, -44.9369],
  "Pouso Alto": [-22.1889, -44.9739],
  "São Sebastião do Rio Verde": [-22.2189, -44.9769],
  "Conceição dos Ouros": [-22.4189, -45.7989],
  "Cachoeira de Minas": [-22.3519, -45.7789],
  "Piranguçu": [-22.5269, -45.4939],
  "Piranguinho": [-22.3969, -45.5319],
  "Delfim Moreira": [-22.5089, -45.2789],
  "Mantiqueira": [-22.4089, -45.2789],
  "Bom Repouso": [-22.4669, -46.1439],
  "Senador Amaral": [-22.5869, -46.1769],
  "Munhoz": [-22.6089, -46.3619],
  "Itapeva": [-22.7669, -46.2219],
  "Camanducaia": [-22.7569, -46.1439],
  "Extrema": [-22.8569, -46.3189],
  "Gonçalves": [-22.6569, -45.8569],
  "Sapucaí-Mirim": [-22.7469, -45.7439],
  "Paraisópolis": [-22.5569, -45.7789],
  "Brazópolis": [-22.4739, -45.6089],
  "Oliveira": [-20.6969, -44.8269],
  "Lagoa Dourada": [-20.9139, -44.0769],
  "Prados": [-21.0569, -44.0769],
  "Ritápolis": [-21.0269, -44.3219],
  "São Vicente de Minas": [-21.7069, -44.4439],
  "Carrancas": [-21.4869, -44.6439],
  "Luminárias": [-21.5089, -44.9019],
  "Minduri": [-21.6869, -44.6069],
  "Bom Sucesso": [-21.0339, -44.7569],
  "Perdões": [-21.0939, -44.9069],
  "Nepomuceno": [-21.2339, -45.2369],
  "Lavras": [-21.2439, -44.9969],
  "Ijaci": [-21.1739, -44.9269],
  "Ingaí": [-21.4039, -44.9239],
  "Itumirim": [-21.3189, -44.8719],
  "Itutinga": [-21.2989, -44.6569],
  "Ribeirão Vermelho": [-21.1869, -44.9069],
  "Conceição da Barra de Minas": [-21.1319, -44.4719],
  "Coronel Xavier Chaves": [-21.0269, -44.2219],
  "Piedade do Rio Grande": [-21.4689, -44.1939],
  "Madre de Deus de Minas": [-21.4839, -44.3289],
  "Santana do Garambéu": [-21.5989, -44.1069],
  "Queluzito": [-20.7419, -43.8869],
  "Rio Acima": [-20.0869, -43.7869],
  "Raposos": [-19.9639, -43.8039],
  "Barão de Cocais": [-19.9469, -43.4869],
  "São Gonçalo do Rio Abaixo": [-19.8269, -43.3619],
  "Itabirito": [-20.2539, -43.8039],
  "Ouro Branco": [-20.5269, -43.6919],
  "Conselheiro Lafaiete": [-20.6589, -43.7869],
  "Queluz": [-20.7419, -43.8869],
  "Carmo da Mata": [-20.5569, -44.8719],
  "Carmópolis de Minas": [-20.5419, -44.6319],
  "Cláudio": [-20.4419, -44.6169],
  "Divinópolis": [-20.1439, -44.8939],
  "Itaúna": [-20.0739, -44.5769],
  "Pará de Minas": [-19.8589, -44.6089],
  "Pitangui": [-19.6819, -44.8939],
  "Pompeu": [-19.2219, -44.9339],
  "Curvelo": [-18.7569, -44.4319],
  "Três Marias": [-18.2519, -45.2319]
};

// Adicionar capitais e pontos turísticos internacionais
Object.assign(coordenadasDestinos, {
  // Brasil - pontos adicionais
  "Foz do Iguaçu": [-25.5167, -54.5833],
  "Fernando de Noronha": [-3.8480, -32.4220],
  "Bonito": [-21.1278, -56.4839],
  "Gramado": [-29.3772, -50.8796],
  "Barreirinhas": [-2.7493, -42.8333],
  "Jericoacoara": [-2.7964, -40.5126],

  // Argentina
  "Buenos Aires": [-34.6037, -58.3816],
  "Puerto Iguazú": [-25.5980, -54.5880],
  "Mendoza": [-32.8895, -68.8458],
  "Bariloche": [-41.1335, -71.3103],
  "Ushuaia": [-54.8019, -68.3030],
  "Córdoba": [-31.4201, -64.1888],

  // Chile
  "Santiago": [-33.4489, -70.6693],
  "Valparaíso": [-33.0472, -71.6127],
  "San Pedro de Atacama": [-22.9083, -68.1995],
  "Pucón": [-39.2863, -71.9578],
  "Punta Arenas": [-53.1638, -70.9171],
  "Valdivia": [-39.8196, -73.2455],

  // Marrocos
  "Marrakech": [31.6295, -7.9811],
  "Casablanca": [33.5731, -7.5898],
  "Fes": [34.0181, -5.0078],
  "Chefchaouen": [35.1711, -5.2690],
  "Essaouira": [31.5085, -9.7599],
  "Merzouga": [31.1045, -4.0128],

  // Japão
  "Tokyo": [35.6895, 139.6917],
  "Kyoto": [35.0116, 135.7681],
  "Osaka": [34.6937, 135.5023],
  "Hiroshima": [34.3853, 132.4553],
  "Nara": [34.6851, 135.8048],
  "Sapporo": [43.0621, 141.3544],
  "Fukuoka": [33.5898, 130.4017],

  // Rússia
  "Moscow": [55.7558, 37.6173],
  "Saint Petersburg": [59.9311, 30.3609],
  "Sochi": [43.5853, 39.7231],
  "Kazan": [55.7903, 49.1347],
  "Vladivostok": [43.1155, 131.8855],
  "Irkutsk": [52.2869, 104.3050],

  // EUA
  "New York": [40.7128, -74.0060],
  "Los Angeles": [34.0522, -118.2437],
  "San Francisco": [37.7749, -122.4194],
  "Grand Canyon": [36.1069, -112.1129],
  "Las Vegas": [36.1699, -115.1398],
  "Miami": [25.7617, -80.1918],
  "Chicago": [41.8781, -87.6298],
  "Washington": [38.9072, -77.0369],
  "Orlando": [28.5383, -81.3792],

  // Canadá
  "Toronto": [43.6532, -79.3832],
  "Vancouver": [49.2827, -123.1207],
  "Montreal": [45.5017, -73.5673],
  "Quebec City": [46.8139, -71.2080],
  "Banff": [51.1784, -115.5708],
  "Ottawa": [45.4215, -75.6972],

  // França
  "Paris": [48.8566, 2.3522],
  "Nice": [43.7102, 7.2620],
  "Lyon": [45.7640, 4.8357],
  "Marseille": [43.2965, 5.3698],
  "Bordeaux": [44.8378, -0.5792],
  "Strasbourg": [48.5734, 7.7521]
});

// Remover destinos duplicados por nome (case-insensitive)
function dedupeByNome(arr) {
  if (!Array.isArray(arr)) return arr || [];
  const seen = new Set();
  return arr.filter(item => {
    const key = (item && item.nome ? String(item.nome) : '').trim().toLowerCase();
    if (!key) return false;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// Helper para detectar se um destino pertence a Minas Gerais de forma mais robusta
function isMinas(destino) {
  if (!destino) return false;
  const text = ((destino.mapa || destino.nome || '') + '').toLowerCase();
  // Checar palavras-chave comuns sem acentuação
  const keywords = ['mg', 'minas', 'ouro', 'tiradentes', 'diamantina', 'congonhas', 'mariana', 'inhotim', 'sao lourenco', 'saolourenco', 'sao lourenco'];
  const normalized = text.normalize('NFD').replace(/\p{Diacritic}/gu, '');
  return keywords.some(k => normalized.includes(k));
}

// Map layer groups and cluster
const layerGroups = {
  praia: null,
  montanha: null,
  cidade: null,
  campo: null,
  histórico: null,
  default: null
};
let markerClusterGroup = null;

function setupLayers() {
  // Criar LayerGroups por tipo
  Object.keys(layerGroups).forEach(k => layerGroups[k] = L.layerGroup());

  // Criar grupo de cluster que conterá os marcadores (para performance)
  markerClusterGroup = L.markerClusterGroup({ chunkedLoading: true, showCoverageOnHover: false });

  // Adicionar ao mapa por padrão
  markerClusterGroup.addTo(map);

  // Criar a legenda e toggles iniciais
  updateLegend();
  updateLayerToggles();
}

function createIcon(tipo) {
  const colors = { praia: '#3498db', montanha: '#27ae60', cidade: '#e74c3c', campo: '#f39c12', 'histórico': '#e67e22', default: '#7f8c8d' };
  const color = colors[tipo] || colors.default;
  return L.divIcon({
    className: 'marcador-personalizado',
    html: `<div style="background:${color}; width:22px; height:22px; border-radius:50%; border:3px solid white; box-shadow:0 4px 10px rgba(0,0,0,0.25)"></div>`,
    iconSize: [28,28],
    iconAnchor: [14,14]
  });
}

function updateLegend() {
  const legend = document.getElementById('legend');
  if (!legend) return;
  legend.innerHTML = '';
  const items = [
    { k: 'praia', label: 'Praia', color: '#3498db' },
    { k: 'montanha', label: 'Montanha', color: '#27ae60' },
    { k: 'cidade', label: 'Cidade', color: '#e74c3c' },
    { k: 'campo', label: 'Campo', color: '#f39c12' },
    { k: 'histórico', label: 'Histórico', color: '#e67e22' }
  ];
  items.forEach(it => {
    const div = document.createElement('div');
    div.className = 'legend-item';
    div.innerHTML = `<span class="swatch" style="background:${it.color}"></span><span>${it.label}</span>`;
    legend.appendChild(div);
  });
}

function updateLayerToggles() {
  const container = document.getElementById('layer-toggles');
  if (!container) return;
  container.innerHTML = '';
  const types = ['praia','montanha','cidade','campo','histórico'];
  types.forEach(t => {
    const id = `toggle-${t}`;
    const label = document.createElement('label');
    label.innerHTML = `<input id="${id}" type="checkbox" checked data-type="${t}"> ${t.charAt(0).toUpperCase()+t.slice(1)}`;
    container.appendChild(label);
    document.getElementById(id).addEventListener('change', (e) => {
      const checked = e.target.checked;
      if (checked) {
        // add layer markers to cluster
        layerGroups[t].eachLayer(m => markerClusterGroup.addLayer(m));
      } else {
        layerGroups[t].eachLayer(m => markerClusterGroup.removeLayer(m));
      }
    });
  });
}

// Inicializar o mapa Leaflet
function initMap() {
  // Coordenadas do centro de Minas Gerais (Belo Horizonte)
  const center = [-19.9167, -43.9345];
  
  map = L.map('map').setView(center, 7);
  
  // Adicionar camada de mapa base (OpenStreetMap)
  const baseUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
  L.tileLayer(baseUrl, {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);
  currentMapType = baseUrl;
  
  // Setup layer groups and clustering
  if (typeof L.markerClusterGroup !== 'undefined') {
    setupLayers();
  } else {
    // fallback: still create layerGroups if markercluster not available
    setupLayers();
  }

  // Carregar destinos após inicializar o mapa
  carregarDestinos();

  // Quando um popup abrir, tentar carregar hotéis e restaurantes para o destino
  map.on('popupopen', function(e) {
    try {
      const popupNode = e.popup.getElement();
      if (!popupNode) return;
      // Extrair nome do destino do h3 do popup
      const h3 = popupNode.querySelector('h3');
      if (!h3) return;
      const nome = h3.textContent.trim();
      // Carregar listas
      fetchHoteis(nome);
      fetchRestaurantes(nome);
    } catch (err) { console.error(err); }
  });
}

// Carregar destinos da API
async function carregarDestinos() {
  try {
    const response = await fetch('/destinos');
    destinos = dedupeByNome(await response.json());
    
    // Filtrar apenas cidades de Minas Gerais automaticamente
    const cidadesMG = destinos.filter(dest => isMinas(dest));
    
    // Mostrar apenas as cidades de MG nos cards
    renderizarCards(cidadesMG);

    // Adicionar TODOS os marcadores ao mapa (incluindo cidades de outros estados)
    adicionarMarcadoresAoMapa(dedupeByNome(destinos));
    
    // Ajustar o mapa para mostrar todas as cidades de MG
    setTimeout(() => {
      if (markers.length > 0) {
        const cidadesMGMarcadores = markers.filter(marker => {
          try {
            const coords = marker.getLatLng();
            // Filtrar marcadores que estão em MG (aproximadamente)
            return coords.lat > -23 && coords.lat < -15 && coords.lng > -47 && coords.lng < -40;
          } catch (e) { return false; }
        });
        
        if (cidadesMGMarcadores.length > 0) {
          const group = new L.featureGroup(cidadesMGMarcadores);
          map.fitBounds(group.getBounds().pad(0.1));
          console.log('✅ Mapa ajustado para mostrar cidades de MG');
        }
      }
    }, 1000);
    
  } catch (error) {
    console.error('Erro ao carregar destinos:', error);
    // Fallback com dados estáticos se a API falhar
    destinos = [
      { nome: "Campos do Jordão", tipo: "montanha", preco: 1300, mapa: "Campos+do+Jordão" },
      { nome: "Paraty", tipo: "praia", preco: 1100, mapa: "Paraty+RJ" },
      { nome: "Ubatuba", tipo: "praia", preco: 950, mapa: "Ubatuba+SP" },
      { nome: "Ilhabela", tipo: "praia", preco: 1050, mapa: "Ilhabela+SP" },
      { nome: "São Roque", tipo: "cidade", preco: 700, mapa: "São+Roque+SP" }
    ];
    renderizarCards(destinos);
    adicionarMarcadoresAoMapa(destinos);
  }
}

// Adicionar marcadores ao mapa
function adicionarMarcadoresAoMapa(destinosList) {
  // Limpar marcadores existentes
  limparMarcadores();
  
  if (!map) {
    console.error('❌ Mapa não inicializado');
    return;
  }
  
  for (let destino of destinosList) {
    try {
      // Buscar coordenadas do destino
      const coords = buscarCoordenadas(destino.nome);
      
      if (coords) {
        // Criar marcador personalizado baseado no tipo
        const tipo = destino.tipo || 'default';
        const marker = L.marker(coords, { icon: createIcon(tipo) });
        
        // Adicionar o marcador ao LayerGroup específico
        const groupKey = layerGroups[tipo] ? tipo : 'default';
        try { layerGroups[groupKey].addLayer(marker); } catch (e) { /* ignore */ }
        
        // Também adicionar ao cluster (visível por padrão)
        if (markerClusterGroup) markerClusterGroup.addLayer(marker);
        
        // Criar popup informativo
        const popup = L.popup({
          maxWidth: 300,
          className: 'marcador-info'
        }).setContent(criarConteudoPopup(destino));
        
        marker.bindPopup(popup);
  // Anotar o nome do destino no próprio marcador para busca rápida
  try { marker.destinoNome = String(destino.nome || '').trim(); } catch (e) { marker.destinoNome = destino.nome; }
        
        // Adicionar evento de clique
        marker.on('click', () => {
          // Centralizar o mapa no marcador
          map.setView(coords, 12);
          console.log(`✅ Destino selecionado: ${destino.nome}`);
        });
        
        // Adicionar evento de hover
        marker.on('mouseover', () => {
          marker.setZIndexOffset(1000);
        });
        
        marker.on('mouseout', () => {
          marker.setZIndexOffset(0);
        });
        
        markers.push(marker);
        console.log(`✅ Marcador adicionado para: ${destino.nome}`);
      } else {
        console.log(`ℹ️ Coordenadas não encontradas para: ${destino.nome}`);
      }
    } catch (error) {
      console.error(`❌ Erro ao adicionar marcador para ${destino.nome}:`, error);
    }
  }
}

// Buscar coordenadas por nome do destino
function buscarCoordenadas(nomeDestino) {
  // Buscar correspondência exata primeiro
  if (coordenadasDestinos[nomeDestino]) {
    return coordenadasDestinos[nomeDestino];
  }
  
  // Buscar correspondência parcial
  for (let nome in coordenadasDestinos) {
    if (nome.toLowerCase().includes(nomeDestino.toLowerCase()) || 
        nomeDestino.toLowerCase().includes(nome.toLowerCase())) {
      return coordenadasDestinos[nome];
    }
  }
  
  // Se não encontrar, usar coordenadas padrão (São Paulo)
  return [-23.5505, -46.6333];
}

// Obter ícone personalizado baseado no tipo de destino
function getMarkerIcon(tipo) {
  const iconColors = {
    praia: '#3498db',      // Azul para praias
    montanha: '#27ae60',   // Verde para montanhas
    cidade: '#e74c3c',     // Vermelho para cidades
    campo: '#f39c12',      // Amarelo para campos
    histórico: '#e67e22'   // Laranja para locais históricos
  };
  
  const color = iconColors[tipo] || iconColors.cidade;
  
  return L.divIcon({
    className: 'marcador-personalizado',
    html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
}

// Backwards-compatibility: alias to createIcon when available
if (typeof createIcon === 'function') {
  getMarkerIcon = createIcon;
}

// Criar conteúdo personalizado para popup
function criarConteudoPopup(destino) {
  const totalGastos = (destino.hotel_preco || 0) + (destino.restaurante_preco || 0) + (destino.viagem_preco || 0);
  
  return `
    <div class="marcador-info">
      <h3>${destino.nome}</h3>
      <p><strong>Tipo:</strong> <span class="tipo">${destino.tipo}</span></p>
      <p><strong>Preço total:</strong> <span class="preco">R$ ${destino.preco}</span></p>
      
      <div class="gastos-detalhados-popup">
        <h4>💰 Gastos Detalhados:</h4>
        <p><strong>🏨 Hotel:</strong> R$ ${destino.hotel_preco || 0}</p>
        <p><strong>🍽️ Restaurante:</strong> R$ ${destino.restaurante_preco || 0}</p>
        <p><strong>✈️ Viagem:</strong> R$ ${destino.viagem_preco || 0}</p>
        <p><strong>📊 Total gastos:</strong> <span class="total-gastos">R$ ${totalGastos}</span></p>
      </div>
      
      <p><strong>Localização:</strong> ${destino.mapa.replace(/\+/g, ' ')}</p>
      <div style="display:flex; gap:8px; margin-top:10px;">
        <button onclick="mostrarRota('${destino.mapa}')" style="padding: 5px 10px; background: #3498db; color: white; border: none; border-radius: 3px; cursor: pointer;">Como chegar</button>
        <button onclick="abrirModalHotel('${destino.nome}')" style="padding: 5px 10px; background: #27ae60; color: white; border: none; border-radius: 3px; cursor: pointer;">+ Hotel</button>
        <button onclick="abrirModalRestaurante('${destino.nome}')" style="padding: 5px 10px; background: #e67e22; color: white; border: none; border-radius: 3px; cursor: pointer;">+ Restaurante</button>
      </div>
      
      <div id="lista-hoteis-${escapeId(destino.nome)}" style="margin-top:10px;"><em>Carregando hotéis...</em></div>
      <div id="lista-restaurantes-${escapeId(destino.nome)}" style="margin-top:10px;"><em>Carregando restaurantes...</em></div>
    </div>
  `;
}

// Escapar ID simples para usar em DOM
function escapeId(text) {
  return String(text).replace(/[^a-z0-9]/gi, '_');
}

// Buscar hotéis e restaurantes e preencher nos popups
async function fetchHoteis(destinoNome) {
  try {
    const res = await fetch(`/hoteis?destino=${encodeURIComponent(destinoNome)}`);
    if (!res.ok) throw new Error('Erro fetching hoteis');
    const lista = await res.json();
    const container = document.getElementById(`lista-hoteis-${escapeId(destinoNome)}`);
    if (!container) return lista;
    if (lista.length === 0) {
      container.innerHTML = '<small>Nenhum hotel cadastrado.</small>';
      return lista;
    }
    container.innerHTML = '<strong>🏨 Hotéis:</strong>' + lista.map(h => `<div style="margin-top:6px;"><strong>${h.nome}</strong> — R$ ${h.preco} ${h.site ? ` — <a href='${h.site}' target='_blank'>site</a>` : ''}</div>`).join('');
    return lista;
  } catch (e) {
    console.error(e);
  }
}

async function fetchRestaurantes(destinoNome) {
  try {
    const res = await fetch(`/restaurantes?destino=${encodeURIComponent(destinoNome)}`);
    if (!res.ok) throw new Error('Erro fetching restaurantes');
    const lista = await res.json();
    const container = document.getElementById(`lista-restaurantes-${escapeId(destinoNome)}`);
    if (!container) return lista;
    if (lista.length === 0) {
      container.innerHTML = '<small>Nenhum restaurante cadastrado.</small>';
      return lista;
    }
    container.innerHTML = '<strong>🍽️ Restaurantes:</strong>' + lista.map(r => `<div style="margin-top:6px;"><strong>${r.nome}</strong> — R$ ${r.preco_medio} ${r.tipo_cozinha ? ` — ${r.tipo_cozinha}` : ''} ${r.site ? ` — <a href='${r.site}' target='_blank'>site</a>` : ''}</div>`).join('');
    return lista;
  } catch (e) {
    console.error(e);
  }
}

// Abrir modal para adicionar hotel/restaurante
function abrirModalHotel(destinoNome) {
  const modal = document.getElementById('modalHotel');
  document.getElementById('hotel-destino').value = destinoNome;
  modal.style.display = 'flex';
}

function abrirModalRestaurante(destinoNome) {
  const modal = document.getElementById('modalRestaurante');
  document.getElementById('rest-destino').value = destinoNome;
  modal.style.display = 'flex';
}

async function adicionarHotel(event) {
  event.preventDefault();
  const form = event.target;
  const data = Object.fromEntries(new FormData(form).entries());
  try {
    const res = await fetch('/hoteis', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ destino_nome: data.destino_nome, nome: data.nome, preco: parseInt(data.preco,10), contato: data.contato, site: data.site }) });
    if (!res.ok) throw new Error('Erro ao adicionar hotel');
    const novo = await res.json();
    alert('Hotel adicionado!');
    document.getElementById('modalHotel').style.display = 'none';
    // Atualizar lista
    fetchHoteis(data.destino_nome);
  } catch (e) { console.error(e); alert('Erro ao adicionar hotel'); }
}

async function adicionarRestaurante(event) {
  event.preventDefault();
  const form = event.target;
  const data = Object.fromEntries(new FormData(form).entries());
  try {
    const res = await fetch('/restaurantes', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ destino_nome: data.destino_nome, nome: data.nome, preco_medio: parseInt(data.preco_medio,10), tipo_cozinha: data.tipo_cozinha, contato: data.contato, site: data.site }) });
    if (!res.ok) throw new Error('Erro ao adicionar restaurante');
    const novo = await res.json();
    alert('Restaurante adicionado!');
    document.getElementById('modalRestaurante').style.display = 'none';
    // Atualizar lista
    fetchRestaurantes(data.destino_nome);
  } catch (e) { console.error(e); alert('Erro ao adicionar restaurante'); }
}

// Adicionar novo destino
async function adicionarDestino(event) {
  event.preventDefault();
  
  const formData = new FormData(event.target);
  const novoDestino = {
    nome: formData.get('nome'),
    tipo: formData.get('tipo'),
    preco: parseInt(formData.get('preco')),
    hotel_preco: parseInt(formData.get('hotel_preco')) || 0,
    restaurante_preco: parseInt(formData.get('restaurante_preco')) || 0,
    viagem_preco: parseInt(formData.get('viagem_preco')) || 0,
    mapa: formData.get('mapa')
  };

  try {
  const response = await fetch('/destinos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(novoDestino)
    });

    if (response.ok) {
      const destinoAdicionado = await response.json();
      // Atualizar lista local de destinos removendo duplicatas por nome
      destinos = dedupeByNome(destinos.concat([destinoAdicionado]));
      renderizarCards(destinos);
      adicionarMarcadoresAoMapa([destinoAdicionado]); // Adicionar apenas o novo destino
      event.target.reset();
      alert('Destino adicionado com sucesso!');
    } else {
      alert('Erro ao adicionar destino');
    }
  } catch (error) {
    console.error('Erro:', error);
    alert('Erro ao adicionar destino');
  }
}
  
  function renderizarCards(lista) {
    // Garantir que a lista esteja deduplicada por nome
    const única = dedupeByNome(lista);
    container.innerHTML = "";
    única.forEach(destino => {
      const card = document.createElement("div");
      card.className = "card";
      
      // Calcular total dos gastos
      const totalGastos = (destino.hotel_preco || 0) + (destino.restaurante_preco || 0) + (destino.viagem_preco || 0);
      
      card.innerHTML = `
        <h2>${destino.nome}</h2>
        <p><strong>Tipo:</strong> <span class="tipo">${destino.tipo}</span></p>
        <p><strong>Preço total:</strong> <span class="preco">R$ ${destino.preco}</span></p>
        
        <div class="gastos-detalhados">
          <h4>💰 Gastos Detalhados:</h4>
          <p><strong>🏨 Hotel:</strong> R$ ${destino.hotel_preco || 0}</p>
          <p><strong>🍽️ Restaurante:</strong> R$ ${destino.restaurante_preco || 0}</p>
          <p><strong>✈️ Viagem:</strong> R$ ${destino.viagem_preco || 0}</p>
          <p><strong>📊 Total gastos:</strong> <span class="total-gastos">R$ ${totalGastos}</span></p>
        </div>
        
        <div style="display:flex; gap:8px; margin-top:10px;">
          <button onclick="mostrarNoMapa('${destino.nome}')" class="btn-mapa">Ver no mapa</button>
          <button onclick="girarCidade360('${destino.nome}')" class="btn-360">360°</button>
        </div>
      `;
      container.appendChild(card);
    });
  atualizarGrafico(única);
  }
  
  function filtrarDestinos() {
    const termo = document.getElementById("pesquisa").value.toLowerCase();
    const filtros = Array.from(document.querySelectorAll(".filtros input:checked")).map(i => i.value);
  
    const filtrados = dedupeByNome(destinos).filter(dest => 
      dest.nome.toLowerCase().includes(termo) && filtros.includes(dest.tipo)
    );

    renderizarCards(filtrados);
    adicionarMarcadoresAoMapa(filtrados);
}

// Função especial para filtrar apenas cidades de Minas Gerais
function filtrarMinasGerais() {
  const cidadesMG = destinos.filter(dest => 
    dest.nome.includes('MG') || 
    dest.nome.includes('Minas') ||
    dest.nome.includes('Ouro') ||
    dest.nome.includes('Tiradentes') ||
    dest.nome.includes('Diamantina') ||
    dest.nome.includes('Congonhas') ||
    dest.nome.includes('Mariana') ||
    dest.nome.includes('Sabará') ||
    dest.nome.includes('São Lourenço') ||
    dest.nome.includes('Caxambu') ||
    dest.nome.includes('Lambari') ||
    dest.nome.includes('Cambuquira') ||
    dest.nome.includes('Baependi') ||
    dest.nome.includes('Aiuruoca') ||
    dest.nome.includes('Itamonte') ||
    dest.nome.includes('Bocaina') ||
    dest.nome.includes('Passa Quatro') ||
    dest.nome.includes('Itanhandu') ||
    dest.nome.includes('Pouso Alto') ||
    dest.nome.includes('São Sebastião') ||
    dest.nome.includes('Conceição') ||
    dest.nome.includes('Cachoeira') ||
    dest.nome.includes('Piranguçu') ||
    dest.nome.includes('Piranguinho') ||
    dest.nome.includes('Delfim') ||
    dest.nome.includes('Mantiqueira') ||
    dest.nome.includes('Bom Repouso') ||
    dest.nome.includes('Senador') ||
    dest.nome.includes('Munhoz') ||
    dest.nome.includes('Itapeva') ||
    dest.nome.includes('Camanducaia') ||
    dest.nome.includes('Extrema') ||
    dest.nome.includes('Gonçalves') ||
    dest.nome.includes('Sapucaí') ||
    dest.nome.includes('Paraisópolis') ||
    dest.nome.includes('Brazópolis') ||
    dest.nome.includes('Oliveira') ||
    dest.nome.includes('Lagoa Dourada') ||
    dest.nome.includes('Prados') ||
    dest.nome.includes('Ritápolis') ||
    dest.nome.includes('São Vicente') ||
    dest.nome.includes('Carrancas') ||
    dest.nome.includes('Luminárias') ||
    dest.nome.includes('Minduri') ||
    dest.nome.includes('Bom Sucesso') ||
    dest.nome.includes('Perdões') ||
    dest.nome.includes('Nepomuceno') ||
    dest.nome.includes('Lavras') ||
    dest.nome.includes('Ijaci') ||
    dest.nome.includes('Ingaí') ||
    dest.nome.includes('Itumirim') ||
    dest.nome.includes('Itutinga') ||
    dest.nome.includes('Ribeirão') ||
    dest.nome.includes('Conceição da Barra') ||
    dest.nome.includes('Coronel Xavier') ||
    dest.nome.includes('Piedade') ||
    dest.nome.includes('Madre de Deus') ||
    dest.nome.includes('Santana') ||
    dest.nome.includes('Queluzito') ||
    dest.nome.includes('Rio Acima') ||
    dest.nome.includes('Nova Lima') ||
    dest.nome.includes('Raposos') ||
    dest.nome.includes('Caeté') ||
    dest.nome.includes('Santa Bárbara') ||
    dest.nome.includes('Barão') ||
    dest.nome.includes('São Gonçalo') ||
    dest.nome.includes('Itabirito') ||
    dest.nome.includes('Ouro Branco') ||
    dest.nome.includes('Conselheiro') ||
    dest.nome.includes('Queluz') ||
    dest.nome.includes('São João') ||
    dest.nome.includes('Carmo') ||
    dest.nome.includes('Carmópolis') ||
    dest.nome.includes('Cláudio') ||
    dest.nome.includes('Divinópolis') ||
    dest.nome.includes('Itaúna') ||
    dest.nome.includes('Pará') ||
    dest.nome.includes('Pitangui') ||
    dest.nome.includes('Pompeu') ||
    dest.nome.includes('Curvelo') ||
    dest.nome.includes('Três Marias') ||
    dest.nome.includes('São Francisco') ||
    dest.nome.includes('Pirapora') ||
    dest.nome.includes('Januária') ||
    dest.nome.includes('Montes Claros') ||
    dest.nome.includes('Pocrane') ||
    dest.nome.includes('Governador') ||
    dest.nome.includes('Ipatinga') ||
    dest.nome.includes('Coronel Fabriciano') ||
    dest.nome.includes('Timóteo') ||
    dest.nome.includes('Brumadinho') ||
    dest.nome.includes('Inhotim')
  );
  
  renderizarCards(cidadesMG);
  adicionarMarcadoresAoMapa(cidadesMG);
}

function mostrarNoMapa(nomeDestino) {
  if (!map) {
    console.error('❌ Mapa não inicializado');
    return;
  }
  
  const coords = buscarCoordenadas(nomeDestino);
  if (coords) {
    map.setView(coords, 12);
    
    // Procurar marcador por nome (case-insensitive)
    const nomeBusca = String(nomeDestino || '').trim().toLowerCase();
    let marker = markers.find(m => m.destinoNome && String(m.destinoNome).toLowerCase() === nomeBusca);

    // Se não encontrou por nome, procurar por proximidade nas coordenadas
    if (!marker) {
      marker = markers.find(m => {
        try {
          const markerCoords = m.getLatLng();
          const latDiff = Math.abs(markerCoords.lat - coords[0]);
          const lngDiff = Math.abs(markerCoords.lng - coords[1]);
          return latDiff < 0.0009 && lngDiff < 0.0009;
        } catch (e) { return false; }
      });
    }

    // Se ainda não encontrou, criar um marcador temporário e abrir popup
    if (!marker) {
      console.log(`ℹ️ Marcador não encontrado para: ${nomeDestino}. Criando marcador temporário.`);
      const tempMarker = L.marker(coords, { icon: getMarkerIcon('cidade') }).addTo(map);
      tempMarker.bindPopup(criarConteudoPopup({ nome: nomeDestino, tipo: 'cidade', preco: 0, hotel_preco:0, restaurante_preco:0, viagem_preco:0, mapa: nomeDestino }));
      tempMarker.openPopup();
      // remover marcador temporário após fechar o popup
      tempMarker.on('popupclose', () => { try { map.removeLayer(tempMarker); } catch (e) {} });
      return;
    }

    marker.openPopup();
    console.log(`✅ Destino destacado no mapa: ${nomeDestino}`);
  try { show360Image(nomeDestino); } catch (e) { /* ignore */ }
  }
}

// Mostrar imagem 360 (busca por imagem panorâmica no Unsplash sem API-key)
function show360Image(nomeDestino) {
  const modal = document.getElementById('modal360');
  const imgLow = document.getElementById('modal360-img-low');
  const imgHigh = document.getElementById('modal360-img-high');
  const title = document.getElementById('modal360-title');
  if (!modal || !img || !title) return;

  title.textContent = `Visão 360° — ${nomeDestino}`;
  // Usar source.unsplash.com para obter imagem relacionada (sem autenticação)
  const query = encodeURIComponent(`${nomeDestino} panorama landscape`);
  // small (placeholder) and large images
  const urlSmall = `https://source.unsplash.com/400x225/?${query}`;
  const urlLarge = `https://source.unsplash.com/1600x900/?${query}`;

  // Show modal and reset classes
  modal.style.display = 'flex';
  const container = modal.querySelector('.progressive-img');
  if (container) container.classList.remove('loaded');

  // Reset sources
  if (imgLow) { imgLow.src = ''; imgLow.alt = `360 low ${nomeDestino}`; }
  if (imgHigh) { imgHigh.src = ''; imgHigh.alt = `360 high ${nomeDestino}`; }

  // Load low-res first (blurred)
  const low = new Image();
  low.onload = () => {
    if (imgLow) imgLow.src = low.src;

    // After low-res shows, start loading high-res
    const high = new Image();
    let highLoaded = false;
    high.onload = () => {
      highLoaded = true;
      if (imgHigh) imgHigh.src = high.src;
      // reveal high-res smoothly
      if (container) container.classList.add('loaded');
    };
    high.onerror = () => {
      // if high-res fails, keep low-res and close modal after short delay
      console.warn('High-res 360 image failed to load for', nomeDestino);
      setTimeout(() => { /* keep low-res visible */ }, 800);
    };
    high.src = urlLarge;
  };
  low.onerror = () => {
    // if even low-res fails, hide modal
    console.warn('Low-res 360 image failed to load for', nomeDestino);
    modal.style.display = 'none';
  };
  low.src = urlSmall;
}

// Fechar modal 360
document.addEventListener('click', (e) => {
  const modal = document.getElementById('modal360');
  if (!modal) return;
  if (e.target && (e.target.id === 'modal360-close' || e.target.classList.contains('modal-360-backdrop'))) {
    modal.style.display = 'none';
  }
});

// Girar o contêiner do mapa 360 graus enquanto centraliza a cidade
function girarCidade360(nomeDestino) {
  if (!map) {
    console.error('❌ Mapa não inicializado');
    return;
  }

  // Centralizar no destino primeiro
  const coords = buscarCoordenadas(nomeDestino);
  if (!coords) return;
  map.setView(coords, 12);

  const mapaContainer = document.querySelector('.mapa-google') || document.getElementById('map');
  if (!mapaContainer) return;

  // Adicionar classe que aplica animação 360
  mapaContainer.classList.add('girar-360');

  // Remover a classe após a animação (1.8s)
  setTimeout(() => {
    mapaContainer.classList.remove('girar-360');
  }, 1800);
}

// Funções de controle do mapa
function centralizarMapa() {
  if (!map) {
    console.error('❌ Mapa não inicializado');
    return;
  }
  
  if (markers.length > 0) {
    const group = new L.featureGroup(markers);
    map.fitBounds(group.getBounds().pad(0.1));
    console.log('✅ Mapa centralizado em todos os marcadores');
  } else {
    console.log('ℹ️ Nenhum marcador para centralizar');
  }
}

function alternarTipoMapa(event) {
  if (!map) {
    console.error('❌ Mapa não inicializado');
    return;
  }
  
  const mapTypes = [
    { name: 'Mapa', url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' },
    { name: 'Satélite', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}' },
    { name: 'Terreno', url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png' },
    { name: 'Escuro', url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png' }
  ];
  
  const currentIndex = Math.max(0, mapTypes.findIndex(t => t.url === currentMapType));
  const nextIndex = (currentIndex + 1) % mapTypes.length;
  const nextMapType = mapTypes[nextIndex];
  
  // Remover camada atual
  map.eachLayer((layer) => {
    if (layer instanceof L.TileLayer) {
      map.removeLayer(layer);
    }
  });
  
  // Adicionar nova camada
  L.tileLayer(nextMapType.url, {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);
  
  currentMapType = nextMapType.url;

  // Atualizar botão, se houver
  if (event && event.target) {
    try { event.target.textContent = nextMapType.name; } catch (e) { /* ignore */ }
  }
  
  console.log(`✅ Tipo de mapa alterado para: ${nextMapType.name}`);
}

function mostrarTodosMarcadores() {
  if (!map) {
    console.error('❌ Mapa não inicializado');
    return;
  }
  
  if (markers.length > 0) {
    const group = new L.featureGroup(markers);
    map.fitBounds(group.getBounds().pad(0.1));
    console.log('✅ Mapa ajustado para mostrar todos os marcadores');
  } else {
    console.log('ℹ️ Nenhum marcador para mostrar');
  }
}

function limparMarcadores() {
  // Remover de cluster e limpar layer groups
  try {
    if (markerClusterGroup) {
      markerClusterGroup.clearLayers();
    }
    Object.keys(layerGroups).forEach(k => {
      try { if (layerGroups[k]) layerGroups[k].clearLayers(); } catch (e) {}
    });
    markers = [];
    console.log('✅ Todos os marcadores foram removidos');
  } catch (e) {
    console.log('ℹ️ Nenhum marcador para limpar');
  }
}

function mostrarRota(destino) {
  const endereco = destino.replace(/\+/g, ' ');
  const url = `https://www.openstreetmap.org/search?query=${encodeURIComponent(endereco)}`;
  window.open(url, '_blank');
  }
  
  function atualizarGrafico(lista) {
    const ctx = document.getElementById("graficoPrecos").getContext("2d");

    if (window.grafico) window.grafico.destroy();

    window.grafico = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: lista.map(d => d.nome),
        datasets: [
          {
            label: '🏨 Hotel (R$)',
            data: lista.map(d => d.hotel_preco || 0),
            backgroundColor: 'rgba(52, 152, 219, 0.8)',
            stack: 'Stack 0'
          },
          {
            label: '🍽️ Restaurante (R$)',
            data: lista.map(d => d.restaurante_preco || 0),
            backgroundColor: 'rgba(231, 76, 60, 0.8)',
            stack: 'Stack 0'
          },
          {
            label: '✈️ Viagem (R$)',
            data: lista.map(d => d.viagem_preco || 0),
            backgroundColor: 'rgba(46, 204, 113, 0.8)',
            stack: 'Stack 0'
          }
        ]
      },
      options: {
        responsive: true,
        scales: {
          x: {
            stacked: true,
          },
          y: { 
            beginAtZero: true,
            stacked: true
          }
        },
        plugins: {
          title: {
            display: true,
            text: '💰 Gastos Detalhados por Categoria'
          },
          tooltip: {
            callbacks: {
              afterBody: function(context) {
                const dataIndex = context[0].dataIndex;
                const destino = lista[dataIndex];
                const total = (destino.hotel_preco || 0) + (destino.restaurante_preco || 0) + (destino.viagem_preco || 0);
                return `Total: R$ ${total}`;
              }
            }
          }
        }
      }
    });
  }
  
// Inicializar quando a página carregar
function inicializarAplicacao() {
  if (typeof L !== 'undefined') {
    console.log('✅ Leaflet carregado com sucesso!');
    initMap();
  } else {
    console.error('❌ Leaflet não carregou corretamente');
    
    // Mostrar mensagem de erro para o usuário
    const mapaContainer = document.getElementById('map');
    if (mapaContainer) {
      mapaContainer.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; background: #f8f9fa; color: #6c757d; text-align: center; padding: 20px;">
          <h3>⚠️ Erro no Mapa</h3>
          <p>Esta página não carregou o mapa corretamente.</p>
          <p><strong>Possíveis causas:</strong></p>
          <ul style="text-align: left; max-width: 400px;">
            <li>Problema de conexão com a internet</li>
            <li>Biblioteca Leaflet não carregou</li>
            <li>Bloqueio de recursos externos</li>
          </ul>
          <p><strong>Solução:</strong></p>
          <ol style="text-align: left; max-width: 400px;">
            <li>Verifique sua conexão com a internet</li>
            <li>Recarregue a página (F5)</li>
            <li>Verifique se há bloqueadores ativos</li>
          </ol>
        </div>
      `;
    }
  }
}

// Tentar inicializar imediatamente
inicializarAplicacao();

// Se falhar, tentar novamente após delays crescentes
setTimeout(inicializarAplicacao, 1000);
setTimeout(inicializarAplicacao, 3000);

// Aguardar o evento load da página
window.addEventListener('load', () => {
  if (typeof L === 'undefined') {
    console.log('🔄 Tentando inicializar após carregamento da página...');
    inicializarAplicacao();
  }
});
  