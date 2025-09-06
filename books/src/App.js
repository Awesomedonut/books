import React, { useState, useEffect } from 'react';
import AddBook from './components/AddBook';
import BookList from './components/BookList';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);
  const [currentView, setCurrentView] = useState('list');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await fetch('/api/books');
      if (response.ok) {
        const booksData = await response.json();
        setBooks(booksData);
      } else {
        console.error('Failed to fetch books');
      }
    } catch (error) {
      console.error('Error fetching books:', error);
    }
  };

  const handleBookAdded = (newBook) => {
    setBooks(prev => [newBook, ...prev]);
    setCurrentView('list');
  };

  const handleBookUpdated = (updatedBook) => {
    setBooks(prev => prev.map(book => 
      book.id === updatedBook.id ? updatedBook : book
    ));
  };

  const handleBookDeleted = (bookId) => {
    setBooks(prev => prev.filter(book => book.id !== bookId));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>📚 My Book Tracker</h1>
        <nav className="App-nav">
          <button 
            className={`nav-btn ${currentView === 'list' ? 'active' : ''}`}
            onClick={() => setCurrentView('list')}
          >
            My Books
          </button>
          <button 
            className={`nav-btn ${currentView === 'add' ? 'active' : ''}`}
            onClick={() => setCurrentView('add')}
          >
            Add Book
          </button>
        </nav>
      </header>

      <main className="App-main">
        {currentView === 'list' && (
          <BookList 
            books={books}
            onBookUpdated={handleBookUpdated}
            onBookDeleted={handleBookDeleted}
          />
        )}
        {currentView === 'add' && (
          <AddBook onBookAdded={handleBookAdded} />
        )}
      </main>
    </div>
  );
}

export default App;
