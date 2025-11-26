#!/usr/bin/env node
// CLI simples para adicionar um destino via linha de comando
// Uso: node add-destino.js --nome "Cidade" --tipo cidade --preco 1000 --mapa "Cidade+BR" [--hotel 300 --restaurante 200 --viagem 100]

const args = process.argv.slice(2);
const minimist = require('minimist');
const params = minimist(args, {
  string: ['nome','tipo','mapa'],
  alias: { n: 'nome', t: 'tipo', p: 'preco', m: 'mapa', h: 'hotel', r: 'restaurante', v: 'viagem' }
});

if (!params.nome || !params.tipo || !params.preco || !params.mapa) {
  console.error('Uso: node add-destino.js --nome "Cidade" --tipo cidade --preco 1000 --mapa "Cidade+BR" [--hotel 300 --restaurante 200 --viagem 100]');
  process.exit(1);
}

const db = require('./server/db');

(async () => {
  try {
    const destino = await db.adicionarDestino(
      params.nome,
      params.tipo,
      parseInt(params.preco, 10),
      params.mapa,
      parseInt(params.hotel || 0, 10),
      parseInt(params.restaurante || 0, 10),
      parseInt(params.viagem || 0, 10)
    );
    console.log('✅ Destino adicionado:', destino);
    process.exit(0);
  } catch (err) {
    console.error('❌ Erro ao adicionar destino:', err.message || err);
    process.exit(2);
  }
})();
