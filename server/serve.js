const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Rota para buscar destinos
app.get('/destinos', async (req, res) => {
  const destinos = await db.getDestinos();
  res.json(destinos);
});

// Endpoint de busca por termo, ex: /destinos/search?term=ouro
app.get('/destinos/search', async (req, res) => {
  try {
    const term = req.query.term || '';
    if (!term) return res.status(400).json({ error: 'term query parameter is required' });
    const resultados = await db.buscarDestinos(term);
    res.json(resultados);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Rota para adicionar novo destino
app.post('/destinos', async (req, res) => {
  try {
    const { nome, tipo, preco, mapa, hotel_preco, restaurante_preco, viagem_preco } = req.body;
    const novoDestino = await db.adicionarDestino(nome, tipo, preco, mapa, hotel_preco || 0, restaurante_preco || 0, viagem_preco || 0);
    res.json(novoDestino);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Endpoints para hotéis
app.get('/hoteis', async (req, res) => {
  try {
    const destino = req.query.destino;
    if (!destino) return res.status(400).json({ error: 'Parâmetro destino é obrigatório' });
    const hoteis = await db.getHoteisPorDestino(destino);
    res.json(hoteis);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/hoteis', async (req, res) => {
  try {
    const { destino_nome, nome, preco, contato, site } = req.body;
    if (!destino_nome || !nome || preco === undefined) return res.status(400).json({ error: 'destino_nome, nome e preco são obrigatórios' });
    const novo = await db.adicionarHotel(destino_nome, nome, preco, contato, site);
    res.json(novo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Endpoints para restaurantes
app.get('/restaurantes', async (req, res) => {
  try {
    const destino = req.query.destino;
    if (!destino) return res.status(400).json({ error: 'Parâmetro destino é obrigatório' });
    const lista = await db.getRestaurantesPorDestino(destino);
    res.json(lista);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/restaurantes', async (req, res) => {
  try {
    const { destino_nome, nome, preco_medio, tipo_cozinha, contato, site } = req.body;
    if (!destino_nome || !nome || preco_medio === undefined) return res.status(400).json({ error: 'destino_nome, nome e preco_medio são obrigatórios' });
    const novo = await db.adicionarRestaurante(destino_nome, nome, preco_medio, tipo_cozinha, contato, site);
    res.json(novo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Rota para a página principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
