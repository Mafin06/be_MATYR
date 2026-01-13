const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Явно указываем CORS заголовки для разработки
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

app.get('/api/services', (req, res) => {
  console.log('Запрос на /api/services получен');
  res.json([
    { id: 1, name: 'Мужская стрижка', price: 800 },
    { id: 2, name: 'Детская стрижка', price: 600 },
    { id: 3, name: 'Стрижка + борода', price: 1200 }
  ]);
});

// Тестовый маршрут
app.get('/api/test', (req, res) => {
  res.json({ message: 'Сервер работает!' });
});

app.listen(PORT, () => {
  console.log(`✅ Сервер запущен на порту ${PORT}`);
});