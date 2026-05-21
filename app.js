const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  console.log('GET / foi chamado');
  res.json({ message: 'Olá! Servidor rodando com Node.js 22.22.2 no Docker!222' });
});

app.get('/api/hello', (req, res) => {
  console.log('GET /api/hello foi chamado');
  const name = req.query.name || 'Mundo';
  res.json({ message: `Olá, ${name}!` });
});

app.post('/api/echo', (req, res) => {
  console.log('POST /api/echo foi chamado com:', req.body);
  res.json({ echo: req.body });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log('Debug habilitado na porta 9229');
  console.log('Pressione Ctrl+C para parar o servidor');
});
