const express = require('express');
const router = express.Router();

// Sample data for testing
const sampleBooks = [
  {
    _id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    isbn: '978-0743273565',
    description: 'A story of the fabulously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan. Set in the summer of 1922 on Long Island, the novel chronicles Gatsby\'s pursuit of his lost love, Daisy Buchanan.',
    price: 9.99,
    publishedYear: 1925,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    isbn: '978-0446310789',
    description: 'The story of young Scout Finch and her father Atticus, a lawyer who defends a black man accused of a terrible crime in a small Alabama town. A powerful tale about racial injustice and the loss of innocence.',
    price: 12.99,
    publishedYear: 1960,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '3',
    title: '1984',
    author: 'George Orwell',
    isbn: '978-0451524935',
    description: 'A dystopian novel set in a totalitarian society. The story follows Winston Smith as he rebels against the oppressive government of Oceania and its omnipresent leader, Big Brother.',
    price: 10.99,
    publishedYear: 1949,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// GET /api/books - Get all books (Task 1)
router.get('/', (req, res) => {
  try {
    res.json(sampleBooks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/books/isbn/:isbn - Get book by ISBN (Task 2)
router.get('/isbn/:isbn', (req, res) => {
  try {
    const book = sampleBooks.find(b => b.isbn === req.params.isbn);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/books/author/:author - Get books by author (Task 3)
router.get('/author/:author', (req, res) => {
  try {
    const books = sampleBooks.filter(b => 
      b.author.toLowerCase().includes(req.params.author.toLowerCase())
    );
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/books/title/:title - Get books by title (Task 4)
router.get('/title/:title', (req, res) => {
  try {
    const books = sampleBooks.filter(b => 
      b.title.toLowerCase().includes(req.params.title.toLowerCase())
    );
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/books/:id - Get a single book by ID
router.get('/:id', (req, res) => {
  try {
    const book = sampleBooks.find(b => b._id === req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/books/:id - Get book by ID
router.get('/:id', (req, res) => {
  try {
    const book = sampleBooks.find(b => b._id === req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;