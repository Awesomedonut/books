const express = require('express');
const cors = require('cors');
const path = require('path');
const BookDatabase = require('./src/database');

const app = express();
const PORT = process.env.PORT || 5001;

const db = new BookDatabase();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'build')));

app.get('/api/books', (req, res) => {
  try {
    const books = db.getAllBooks();
    res.json(books);
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ error: 'Failed to fetch books' });
  }
});

app.get('/api/books/:id', (req, res) => {
  try {
    const book = db.getBookById(req.params.id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    console.error('Error fetching book:', error);
    res.status(500).json({ error: 'Failed to fetch book' });
  }
});

app.post('/api/books', (req, res) => {
  try {
    const { title, author, start_date, end_date, status, dnf_percentage, 
            laconic_thoughts, overall_thoughts, recommended_to, recommended_for,
            how_it_changed_me, key_insights } = req.body;

    if (!title || !author) {
      return res.status(400).json({ error: 'Title and author are required' });
    }

    const result = db.addBook({
      title,
      author,
      start_date: start_date || null,
      end_date: end_date || null,
      status: status || 'to_read',
      dnf_percentage: dnf_percentage || null,
      laconic_thoughts: laconic_thoughts || null,
      overall_thoughts: overall_thoughts || null,
      recommended_to: recommended_to || null,
      recommended_for: recommended_for || null,
      how_it_changed_me: how_it_changed_me || null,
      key_insights: key_insights || null
    });

    const newBook = db.getBookById(result.lastInsertRowid);
    res.status(201).json(newBook);
  } catch (error) {
    console.error('Error adding book:', error);
    res.status(500).json({ error: 'Failed to add book' });
  }
});

app.put('/api/books/:id', (req, res) => {
  try {
    const bookId = req.params.id;
    const { title, author, start_date, end_date, status, dnf_percentage,
            laconic_thoughts, overall_thoughts, recommended_to, recommended_for,
            how_it_changed_me, key_insights } = req.body;

    if (!title || !author) {
      return res.status(400).json({ error: 'Title and author are required' });
    }

    const existingBook = db.getBookById(bookId);
    if (!existingBook) {
      return res.status(404).json({ error: 'Book not found' });
    }

    db.updateBook(bookId, {
      title,
      author,
      start_date: start_date || null,
      end_date: end_date || null,
      status: status || 'to_read',
      dnf_percentage: dnf_percentage || null,
      laconic_thoughts: laconic_thoughts || null,
      overall_thoughts: overall_thoughts || null,
      recommended_to: recommended_to || null,
      recommended_for: recommended_for || null,
      how_it_changed_me: how_it_changed_me || null,
      key_insights: key_insights || null
    });

    const updatedBook = db.getBookById(bookId);
    res.json(updatedBook);
  } catch (error) {
    console.error('Error updating book:', error);
    res.status(500).json({ error: 'Failed to update book' });
  }
});

app.delete('/api/books/:id', (req, res) => {
  try {
    const bookId = req.params.id;
    
    const existingBook = db.getBookById(bookId);
    if (!existingBook) {
      return res.status(404).json({ error: 'Book not found' });
    }

    db.deleteBook(bookId);
    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).json({ error: 'Failed to delete book' });
  }
});


process.on('SIGINT', () => {
  console.log('\nGracefully shutting down...');
  db.close();
  process.exit(0);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});