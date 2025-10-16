const express = require('express');
const app = express();
const PORT = 3000;

// Middleware biar bisa baca body JSON
app.use(express.json());

// Import router buku
const bookRouter = require('./routers/book');

// Pakai router buku
app.use('/', bookRouter);

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
