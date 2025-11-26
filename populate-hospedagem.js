// Script para popular tabelas hoteis e restaurantes com dados gerados
// Executar: node populate-hospedagem.js

const db = require('./server/db');

(async () => {
  try {
    const destinos = await db.getDestinos();
    let hoteisInseridos = 0;
    let restosInseridos = 0;

    for (const d of destinos) {
      const nome = d.nome;
      // checar se já existem hotéis
      const hoteis = await db.getHoteisPorDestino(nome);
      const restos = await db.getRestaurantesPorDestino(nome);

      if ((hoteis || []).length === 0) {
        // criar 2 hoteis com preços baseados no preco do destino
        const base = Math.max(50, Math.round((d.preco || 500) * 0.6));
        const h1 = await db.adicionarHotel(nome, `${nome} Palace`, Math.round(base * 1.0), 'contato@hotel.com', 'https://example.com');
        const h2 = await db.adicionarHotel(nome, `${nome} Inn`, Math.round(base * 0.6), 'contato@inn.com', 'https://example.com');
        hoteisInseridos += 2;
      }

      if ((restos || []).length === 0) {
        const baseR = Math.max(20, Math.round((d.preco || 500) * 0.15));
        const r1 = await db.adicionarRestaurante(nome, `${nome} Restaurante Central`, Math.round(baseR * 1.1), 'Cozinha local', 'contato@rest.com', 'https://example.com');
        const r2 = await db.adicionarRestaurante(nome, `${nome} Bistrô`, Math.round(baseR * 0.8), 'Cozinha internacional', 'contato@bistro.com', 'https://example.com');
        restosInseridos += 2;
      }
    }

    console.log(`✅ Inseridos: ${hoteisInseridos} hotéis e ${restosInseridos} restaurantes.`);
    process.exit(0);
  } catch (err) {
    console.error('Erro:', err);
    process.exit(1);
  }
})();
