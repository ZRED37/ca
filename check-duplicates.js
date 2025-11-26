const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Caminho para o banco de dados
const dbPath = path.join(__dirname, 'destinos.db');

console.log('🔍 Verificando cidades duplicadas...');
console.log(`📁 Caminho: ${dbPath}`);

// Criar conexão com o banco
const db = new sqlite3.Database(dbPath);

// Verificar cidades duplicadas
db.all(`
  SELECT nome, COUNT(*) as quantidade, GROUP_CONCAT(tipo) as tipos, GROUP_CONCAT(preco) as precos
  FROM destinos 
  GROUP BY nome 
  HAVING COUNT(*) > 1
  ORDER BY nome
`, (err, rows) => {
  if (err) {
    console.error('❌ Erro ao verificar duplicatas:', err);
  } else if (rows.length === 0) {
    console.log('✅ Nenhuma cidade duplicada encontrada!');
  } else {
    console.log(`⚠️ Encontradas ${rows.length} cidades duplicadas:`);
    console.log('\n📋 Lista de duplicatas:');
    
    rows.forEach((row, index) => {
      console.log(`${index + 1}. ${row.nome} (${row.quantidade}x)`);
      console.log(`   Tipos: ${row.tipos}`);
      console.log(`   Preços: ${row.precos}`);
      console.log('');
    });
  }
  
  // Fechar conexão
  db.close();
});
