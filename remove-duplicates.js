const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Caminho para o banco de dados
const dbPath = path.join(__dirname, 'destinos.db');

console.log('🧹 Removendo cidades duplicadas...');
console.log(`📁 Caminho: ${dbPath}`);

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ Erro ao abrir o banco de dados:', err.message);
    process.exit(1);
  }
});

db.serialize(() => {
  // Remover todas as linhas duplicadas mantendo apenas a menor rowid por nome
  // Esta query é eficiente e evita lógica client-side falha
  db.run(`BEGIN TRANSACTION;`, (bErr) => {
    if (bErr) console.warn('⚠️ Não foi possível iniciar transação:', bErr.message);
    db.run(`DELETE FROM destinos WHERE rowid NOT IN (SELECT MIN(rowid) FROM destinos GROUP BY nome)`, function(err) {
      if (err) {
        console.error('❌ Erro ao remover duplicatas:', err.message);
      } else {
        console.log(`🗑️ ${this.changes} duplicatas removidas com sucesso!`);
      }
      db.run(`COMMIT;`, () => db.close());
    });
  });
});
