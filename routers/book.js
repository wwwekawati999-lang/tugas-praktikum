//const router = require('express').Router();
//const fs = require('fs');

// Lokasi file JSON
//const filePath = __dirname + '/../book.json';

// Fungsi helper baca data
//const readData = () => {
  //if (!fs.existsSync(filePath)) {
    //fs.writeFileSync(filePath, '[]'); // kalau belum ada file, buat array kosong
  //}
  //const data = fs.readFileSync(filePath);
  //return JSON.parse(data);
//};//

// Fungsi helper tulis data
//const writeData = (data) => {
  //fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
//};

// CREATE (POST) - Tambah buku baru
//router.post('/books', (req, res) => {
  //const books = readData();
  //const { title, author, publisher } = req.body;

  // Cari id terakhir, kalau belum ada maka mulai dari 0
  //const lastId = books.length > 0 ? books[books.length - 1].id : 0;

  //const newBook = {
    //id: lastId + 1,  // id auto increment
    //title,
    //author,
    //publisher
  //};

  //books.push(newBook);
  //writeData(books);

  //res.json({ message: 'Buku berhasil ditambahkan', data: newBook });
//});

// READ (GET all)
//router.get('/books', (req, res) => {
  //const books = readData();
  //res.json(books);
//});

// READ (GET by id)
//router.get('/books/:id', (req, res) => {
  //const books = readData();
  //const book = books.find(b => b.id == req.params.id);

  //if (!book) {
    //return res.status(404).json({ message: 'Buku tidak ditemukan' });
  //}

  //res.json(book);
//});

// UPDATE (PUT)
//router.put('/books/:id', (req, res) => {
  //let books = readData();
  //const index = books.findIndex(b => b.id == req.params.id);

  //if (index === -1) {
    //return res.status(404).json({ message: 'Buku tidak ditemukan' });
  //}

  //books[index] = { ...books[index], ...req.body };
  //writeData(books);

  //res.json({ message: 'Buku berhasil diupdate', data: books[index] });
//});

// DELETE (hapus buku berdasarkan id)
//router.delete('/books/:id', (req, res) => {
 // const books = readData();
  //const bookId = parseInt(req.params.id);

  // Cari index buku yang mau dihapus
  //const index = books.findIndex(book => book.id === bookId);

  //if (index !== -1) {
    //const deletedBook = books.splice(index, 1)[0];

    // Setelah dihapus, update ulang id supaya tetap berurutan
    //const updatedBooks = books.map((book, idx) => ({
      //...book,
      //id: idx + 1
    //}));

    //writeData(updatedBooks);

    //res.json({
      //message: 'Buku berhasil dihapus',
      //deleted: deletedBook,
      //data: updatedBooks
   // });
  //} else {
    //res.status(404).json({ message: 'Buku tidak ditemukan' });
  //}
//});

//module.exports = router;
const { PrismaClient } = require('../generated/prisma/client');
const router = require('express').Router();
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  try {
    const books = await prisma.book.findMany();
    return res.json({
      status: true,
      message: 'Berhasil mengambil data buku',
      data: books
    });
  } catch (error) {
    res.json({
      status: false,
      message: error.message
    });
  }
});

module.exports = router;
