const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'destinos.db');
const db = new sqlite3.Database(dbPath);

console.log('DB path:', dbPath);

db.serialize(() => {
  db.get('SELECT COUNT(*) as total FROM destinos', (_, r) => console.log('total rows:', r.total));
  db.get('SELECT COUNT(DISTINCT nome) as distincts FROM destinos', (_, r) => console.log('distinct nomes:', r.distincts));
  db.all(`SELECT nome, COUNT(*) as c FROM destinos GROUP BY nome ORDER BY c DESC LIMIT 10`, (_, rows) => {
    console.log('top 10 duplicates:');
    rows.forEach(r => console.log(r.nome, r.c));
    db.close();
  });
});
