const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Garantir caminho absoluto para o arquivo do banco
const dbFile = path.join(__dirname, '..', 'destinos.db');
const db = new sqlite3.Database(dbFile);

// Cria tabela se não existir
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS destinos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL UNIQUE,
    tipo TEXT NOT NULL,
    preco INTEGER NOT NULL,
    mapa TEXT NOT NULL,
    hotel_preco INTEGER DEFAULT 0,
    restaurante_preco INTEGER DEFAULT 0,
    viagem_preco INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

// Criar tabelas para hotéis e restaurantes
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS hoteis (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    destino_nome TEXT NOT NULL,
    nome TEXT NOT NULL,
    preco INTEGER NOT NULL,
    contato TEXT,
    site TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS restaurantes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    destino_nome TEXT NOT NULL,
    nome TEXT NOT NULL,
    preco_medio INTEGER NOT NULL,
    tipo_cozinha TEXT,
    contato TEXT,
    site TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

// Inserção de dados exemplo (só a 1ª vez)
const destinosIniciais = [
  // Destinos originais
  ['Campos do Jordão', 'montanha', 1300, 'Campos+do+Jordão', 800, 200, 300],
  ['Paraty', 'praia', 1100, 'Paraty+RJ', 700, 180, 250],
  ['Ubatuba', 'praia', 950, 'Ubatuba+SP', 600, 150, 200],
  ['Ilhabela', 'praia', 1050, 'Ilhabela+SP', 650, 170, 230],
  ['São Roque', 'cidade', 700, 'São+Roque+SP', 450, 120, 130],
  // 🏛️ CIDADES TURÍSTICAS DE MINAS GERAIS 🏛️
  ['Ouro Preto', 'histórico', 1200, 'Ouro+Preto+MG', 750, 200, 250],
  ['Tiradentes', 'histórico', 1100, 'Tiradentes+MG', 700, 180, 220],
  ['Diamantina', 'histórico', 1000, 'Diamantina+MG', 650, 160, 190],
  ['São João del Rei', 'histórico', 950, 'São+João+del+Rei+MG', 600, 150, 200],
  ['Congonhas', 'histórico', 900, 'Congonhas+MG', 550, 140, 210],
  ['Mariana', 'histórico', 850, 'Mariana+MG', 500, 130, 220],
  ['Sabará', 'histórico', 800, 'Sabará+MG', 480, 120, 200],
  ['São Lourenço', 'campo', 1200, 'São+Lourenço+MG', 800, 200, 200],
  ['Caxambu', 'campo', 1100, 'Caxambu+MG', 750, 190, 160],
  ['Lambari', 'campo', 1000, 'Lambari+MG', 700, 180, 120],
  ['Cambuquira', 'campo', 950, 'Cambuquira+MG', 650, 170, 130],
  ['Baependi', 'campo', 900, 'Baependi+MG', 600, 160, 140],
  ['Aiuruoca', 'montanha', 1300, 'Aiuruoca+MG', 850, 220, 230],
  ['Itamonte', 'montanha', 1200, 'Itamonte+MG', 800, 200, 200],
  ['Bocaina de Minas', 'montanha', 1100, 'Bocaina+de+Minas+MG', 750, 190, 160],
  ['Passa Quatro', 'montanha', 1000, 'Passa+Quatro+MG', 700, 180, 120],
  ['Itanhandu', 'montanha', 950, 'Itanhandu+MG', 650, 170, 130],
  ['Pouso Alto', 'montanha', 900, 'Pouso+Alto+MG', 600, 160, 140],
  ['São Sebastião do Rio Verde', 'montanha', 850, 'São+Sebastião+do+Rio+Verde+MG', 550, 150, 150],
  ['Conceição dos Ouros', 'montanha', 800, 'Conceição+dos+Ouros+MG', 500, 140, 160],
  ['Cachoeira de Minas', 'montanha', 750, 'Cachoeira+de+Minas+MG', 480, 130, 140],
  ['Piranguçu', 'montanha', 700, 'Piranguçu+MG', 450, 120, 130],
  ['Piranguinho', 'montanha', 650, 'Piranguinho+MG', 420, 110, 120],
  ['Delfim Moreira', 'montanha', 600, 'Delfim+Moreira+MG', 400, 100, 100],
  ['Mantiqueira', 'montanha', 550, 'Mantiqueira+MG', 380, 90, 120],
  ['Bom Repouso', 'montanha', 500, 'Bom+Repouso+MG', 350, 80, 170],
  ['Senador Amaral', 'montanha', 450, 'Senador+Amaral+MG', 320, 70, 160],
  ['Munhoz', 'montanha', 400, 'Munhoz+MG', 300, 60, 140],
  ['Itapeva', 'montanha', 350, 'Itapeva+MG', 280, 50, 120],
  ['Camanducaia', 'montanha', 300, 'Camanducaia+MG', 250, 40, 110],
  ['Extrema', 'montanha', 250, 'Extrema+MG', 220, 30, 100],
  ['Gonçalves', 'montanha', 200, 'Gonçalves+MG', 200, 25, 75],
  ['Sapucaí-Mirim', 'montanha', 150, 'Sapucaí-Mirim+MG', 180, 20, 50],
  ['Paraisópolis', 'montanha', 100, 'Paraisópolis+MG', 150, 15, 35],
  ['Brazópolis', 'montanha', 50, 'Brazópolis+MG', 120, 10, 20],
  ['Oliveira', 'cidade', 800, 'Oliveira+MG', 500, 130, 100],
  ['Lagoa Dourada', 'cidade', 750, 'Lagoa+Dourada+MG', 480, 120, 150],
  ['Prados', 'cidade', 700, 'Prados+MG', 450, 110, 140],
  ['Ritápolis', 'cidade', 650, 'Ritápolis+MG', 420, 100, 130],
  ['São Vicente de Minas', 'cidade', 600, 'São+Vicente+de+Minas+MG', 400, 90, 110],
  ['Carrancas', 'cidade', 550, 'Carrancas+MG', 380, 80, 90],
  ['Luminárias', 'cidade', 500, 'Luminárias+MG', 350, 70, 80],
  ['Minduri', 'cidade', 450, 'Minduri+MG', 320, 60, 70],
  ['Bom Sucesso', 'cidade', 400, 'Bom+Sucesso+MG', 300, 50, 50],
  ['Perdões', 'cidade', 350, 'Perdões+MG', 280, 40, 30],
  ['Nepomuceno', 'cidade', 300, 'Nepomuceno+MG', 250, 30, 20],
  ['Lavras', 'cidade', 250, 'Lavras+MG', 220, 25, 30],
  ['Ijaci', 'cidade', 200, 'Ijaci+MG', 200, 20, 20],
  ['Ingaí', 'cidade', 150, 'Ingaí+MG', 180, 15, 15],
  ['Itumirim', 'cidade', 100, 'Itumirim+MG', 150, 10, 40],
  ['Itutinga', 'cidade', 50, 'Itutinga+MG', 120, 5, 30],
  ['Ribeirão Vermelho', 'cidade', 0, 'Ribeirão+Vermelho+MG', 100, 0, 20],
  ['Conceição da Barra de Minas', 'cidade', -50, 'Conceição+da+Barra+de+Minas+MG', 80, -20, 10],
  ['Coronel Xavier Chaves', 'cidade', -100, 'Coronel+Xavier+Chaves+MG', 60, -40, 0],
  ['Piedade do Rio Grande', 'cidade', -150, 'Piedade+do+Rio+Grande+MG', 40, -60, -10],
  ['Madre de Deus de Minas', 'cidade', -200, 'Madre+de+Deus+de+Minas+MG', 20, -80, -20],
  ['Santana do Garambéu', 'cidade', -250, 'Santana+do+Garambéu+MG', 0, -100, -30],
  ['Queluzito', 'cidade', -300, 'Queluzito+MG', -20, -120, -40],
  ['Rio Acima', 'cidade', -350, 'Rio+Acima+MG', -40, -140, -50],
  ['Nova Lima', 'cidade', -400, 'Nova+Lima+MG', -60, -160, -60],
  ['Raposos', 'cidade', -450, 'Raposos+MG', -80, -180, -70],
  ['Caeté', 'cidade', -500, 'Caeté+MG', -100, -200, -80],
  ['Santa Bárbara', 'cidade', -550, 'Santa+Bárbara+MG', -120, -220, -90],
  ['Barão de Cocais', 'cidade', -600, 'Barão+de+Cocais+MG', -140, -240, -100],
  ['São Gonçalo do Rio Abaixo', 'cidade', -650, 'São+Gonçalo+do+Rio+Abaixo+MG', -160, -260, -110],
  ['Itabirito', 'cidade', -700, 'Itabirito+MG', -180, -280, -120],
  ['Ouro Branco', 'cidade', -750, 'Ouro+Branco+MG', -200, -300, -130],
  ['Congonhas', 'histórico', -800, 'Congonhas+MG', -220, -320, -140],
  ['Conselheiro Lafaiete', 'cidade', -850, 'Conselheiro+Lafaiete+MG', -240, -340, -150],
  ['Queluz', 'cidade', -900, 'Queluz+MG', -260, -360, -160],
  ['São João del Rei', 'histórico', -950, 'São+João+del+Rei+MG', -280, -380, -170],
  ['Tiradentes', 'histórico', -1000, 'Tiradentes+MG', -300, -400, -180],
  ['Prados', 'cidade', -1050, 'Prados+MG', -320, -420, -190],
  ['Ritápolis', 'cidade', -1100, 'Ritápolis+MG', -340, -440, -200],
  ['Coronel Xavier Chaves', 'cidade', -1150, 'Coronel+Xavier+Chaves+MG', -360, -460, -210],
  ['Lagoa Dourada', 'cidade', -1200, 'Lagoa+Dourada+MG', -380, -480, -220],
  ['Oliveira', 'cidade', -1250, 'Oliveira+MG', -400, -500, -230],
  ['Carmo da Mata', 'cidade', -1300, 'Carmo+da+Mata+MG', -420, -520, -240],
  ['Carmópolis de Minas', 'cidade', -1350, 'Carmópolis+de+Minas+MG', -440, -540, -250],
  ['Cláudio', 'cidade', -1400, 'Cláudio+MG', -460, -560, -260],
  ['Divinópolis', 'cidade', -1450, 'Divinópolis+MG', -480, -580, -270],
  ['Itaúna', 'cidade', -1500, 'Itaúna+MG', -500, -600, -280],
  ['Pará de Minas', 'cidade', -1550, 'Pará+de+Minas+MG', -520, -620, -290],
  ['Pitangui', 'cidade', -1600, 'Pitangui+MG', -540, -640, -300],
  ['Pompeu', 'cidade', -1650, 'Pompeu+MG', -560, -660, -310],
  ['Curvelo', 'cidade', -1700, 'Curvelo+MG', -580, -680, -320],
  ['Três Marias', 'cidade', -1750, 'Três+Marias+MG', -600, -700, -330],
  ['São Francisco', 'cidade', -1800, 'São+Francisco+MG', -620, -720, -340],
  ['Pirapora', 'cidade', -1850, 'Pirapora+MG', -640, -740, -350],
  ['Januária', 'cidade', -1900, 'Januária+MG', -660, -760, -360],
  ['Montes Claros', 'cidade', -1950, 'Montes+Claros+MG', -680, -780, -370],
  ['Pocrane', 'cidade', -2000, 'Pocrane+MG', -700, -800, -380],
  ['Governador Valadares', 'cidade', -2050, 'Governador+Valadares+MG', -720, -820, -390],
  ['Ipatinga', 'cidade', -2100, 'Ipatinga+MG', -740, -840, -400],
  ['Coronel Fabriciano', 'cidade', -2150, 'Coronel+Fabriciano+MG', -760, -860, -410],
  ['Timóteo', 'cidade', -2200, 'Timóteo+MG', -780, -880, -420],
  ['Nova Lima', 'cidade', -2250, 'Nova+Lima+MG', -800, -900, -430],
  ['Brumadinho', 'cidade', -2300, 'Brumadinho+MG', -820, -920, -440],
  ['Inhotim', 'histórico', 1500, 'Inhotim+MG', 1000, 250, 350]
  // Capitais e destinos populares adicionais
  ,['Curitiba', 'cidade', 900, 'Curitiba+PR', 500, 150, 250]
  ,['Belém', 'cidade', 800, 'Belém+PA', 450, 120, 210]
  ,['Goiânia', 'cidade', 750, 'Goiânia+GO', 420, 110, 220]
  ,['São Luís', 'cidade', 700, 'São+Luís+MA', 400, 100, 200]
  ,['Maceió', 'praia', 950, 'Maceió+AL', 600, 150, 200]
  ,['João Pessoa', 'praia', 900, 'João+Pessoa+PB', 550, 140, 210]
  ,['Natal', 'praia', 950, 'Natal+RN', 600, 160, 190]
  ,['Vitória', 'cidade', 700, 'Vitória+ES', 420, 110, 170]
  ,['Campo Grande', 'cidade', 650, 'Campo+Grande+MS', 380, 100, 170]
  ,['Cuiabá', 'cidade', 700, 'Cuiabá+MT', 400, 110, 190]
  ,['Teresina', 'cidade', 600, 'Teresina+PI', 360, 90, 150]
  ,['Aracaju', 'praia', 650, 'Aracaju+SE', 380, 95, 170]
  ,['Palmas', 'cidade', 620, 'Palmas+TO', 360, 90, 170]
];

// Adicionar algumas cidades/turismos internacionais populares
const destinosInternacionais = [
  // Argentina
  ['Buenos Aires', 'cidade', 1200, 'Buenos+Aires+AR', 700, 200, 300],
  ['Puerto Iguazú', 'praia', 1100, 'Puerto+Iguazú+AR', 650, 180, 270],
  ['Mendoza', 'montanha', 1000, 'Mendoza+AR', 600, 150, 250],
  // Chile
  ['Santiago', 'cidade', 1150, 'Santiago+CL', 700, 180, 270],
  ['San Pedro de Atacama', 'deserto', 1300, 'San+Pedro+de+Atacama+CL', 800, 200, 300],
  // Marrocos
  ['Marrakech', 'histórico', 1250, 'Marrakech+MA', 750, 200, 300],
  ['Casablanca', 'cidade', 900, 'Casablanca+MA', 500, 120, 280],
  // Japão
  ['Tokyo', 'cidade', 1800, 'Tokyo+JP', 1000, 300, 500],
  ['Kyoto', 'histórico', 1500, 'Kyoto+JP', 800, 250, 400],
  // Rússia
  ['Moscow', 'cidade', 1400, 'Moscow+RU', 900, 250, 350],
  ['Saint Petersburg', 'histórico', 1350, 'Saint+Petersburg+RU', 850, 240, 360],
  // EUA
  ['New York', 'cidade', 1600, 'New+York+US', 900, 300, 400],
  ['Los Angeles', 'cidade', 1500, 'Los+Angeles+US', 850, 280, 370],
  ['Grand Canyon', 'natureza', 1400, 'Grand+Canyon+US', 800, 200, 400],
  // Canada
  ['Toronto', 'cidade', 1300, 'Toronto+CA', 750, 200, 350],
  ['Vancouver', 'cidade', 1250, 'Vancouver+CA', 700, 190, 360],
  // França
  ['Paris', 'cidade', 1700, 'Paris+FR', 900, 260, 540],
  ['Nice', 'praia', 1200, 'Nice+FR', 650, 160, 390]
];

db.serialize(() => {
  destinosInternacionais.forEach(([nome, tipo, preco, mapa, hotel_preco, restaurante_preco, viagem_preco]) => {
    // valores padrão para hotel/restaurante/viagem quando não especificados
    const h = hotel_preco || 0;
    const r = restaurante_preco || 0;
    const v = viagem_preco || 0;
    db.run(`INSERT OR IGNORE INTO destinos (nome, tipo, preco, mapa, hotel_preco, restaurante_preco, viagem_preco) VALUES (?, ?, ?, ?, ?, ?, ?)`, [nome, tipo, preco, mapa, h, r, v]);
  });
});

db.serialize(() => {
  destinosIniciais.forEach(([nome, tipo, preco, mapa, hotel_preco, restaurante_preco, viagem_preco]) => {
    db.run(`INSERT OR IGNORE INTO destinos (nome, tipo, preco, mapa, hotel_preco, restaurante_preco, viagem_preco) VALUES (?, ?, ?, ?, ?, ?, ?)`, [nome, tipo, preco, mapa, hotel_preco, restaurante_preco, viagem_preco]);
  });
});

module.exports = {
  getDestinos: () => {
    return new Promise((resolve, reject) => {
      db.all("SELECT * FROM destinos ORDER BY nome", (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  adicionarDestino: (nome, tipo, preco, mapa, hotel_preco = 0, restaurante_preco = 0, viagem_preco = 0) => {
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO destinos (nome, tipo, preco, mapa, hotel_preco, restaurante_preco, viagem_preco) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [nome, tipo, preco, mapa, hotel_preco, restaurante_preco, viagem_preco],
        function(err) {
          if (err) reject(err);
          else {
            resolve({
              id: this.lastID,
              nome,
              tipo,
              preco,
              mapa,
              hotel_preco,
              restaurante_preco,
              viagem_preco
            });
          }
        }
      );
    });
  },

  buscarDestinos: (termo) => {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT * FROM destinos WHERE nome LIKE ? OR tipo LIKE ? ORDER BY nome`,
        [`%${termo}%`, `%${termo}%`],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });
  }
};

// Funções para hotéis
module.exports.getHoteisPorDestino = (destinoNome) => {
  return new Promise((resolve, reject) => {
    db.all(`SELECT * FROM hoteis WHERE destino_nome = ? ORDER BY preco`, [destinoNome], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

module.exports.adicionarHotel = (destinoNome, nome, preco, contato = '', site = '') => {
  return new Promise((resolve, reject) => {
    db.run(`INSERT INTO hoteis (destino_nome, nome, preco, contato, site) VALUES (?, ?, ?, ?, ?)`, [destinoNome, nome, preco, contato, site], function(err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, destino_nome: destinoNome, nome, preco, contato, site });
    });
  });
};

// Funções para restaurantes
module.exports.getRestaurantesPorDestino = (destinoNome) => {
  return new Promise((resolve, reject) => {
    db.all(`SELECT * FROM restaurantes WHERE destino_nome = ? ORDER BY preco_medio`, [destinoNome], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

module.exports.adicionarRestaurante = (destinoNome, nome, preco_medio, tipo_cozinha = '', contato = '', site = '') => {
  return new Promise((resolve, reject) => {
    db.run(`INSERT INTO restaurantes (destino_nome, nome, preco_medio, tipo_cozinha, contato, site) VALUES (?, ?, ?, ?, ?, ?)`, [destinoNome, nome, preco_medio, tipo_cozinha, contato, site], function(err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, destino_nome: destinoNome, nome, preco_medio, tipo_cozinha, contato, site });
    });
  });
};
