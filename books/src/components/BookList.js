import React, { useState, useEffect } from 'react';
import BookCard from './BookCard';
import './BookList.css';

const BookList = ({ books, onBookUpdated, onBookDeleted }) => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBooks = books.filter(book => {
    const matchesFilter = filter === 'all' || book.status === filter;
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusCount = (status) => {
    return books.filter(book => book.status === status).length;
  };

  return (
    <div className="book-list-container">
      <div className="book-list-header">
        <h2>My Book Collection ({books.length} books)</h2>
        
        <div className="filters-container">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search by title or author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({books.length})
            </button>
            <button
              className={`filter-btn ${filter === 'to_read' ? 'active' : ''}`}
              onClick={() => setFilter('to_read')}
            >
              To Read ({getStatusCount('to_read')})
            </button>
            <button
              className={`filter-btn ${filter === 'reading' ? 'active' : ''}`}
              onClick={() => setFilter('reading')}
            >
              Reading ({getStatusCount('reading')})
            </button>
            <button
              className={`filter-btn ${filter === 'read' ? 'active' : ''}`}
              onClick={() => setFilter('read')}
            >
              Read ({getStatusCount('read')})
            </button>
            <button
              className={`filter-btn ${filter === 'on_hold' ? 'active' : ''}`}
              onClick={() => setFilter('on_hold')}
            >
              On Hold ({getStatusCount('on_hold')})
            </button>
            <button
              className={`filter-btn ${filter === 'dnf' ? 'active' : ''}`}
              onClick={() => setFilter('dnf')}
            >
              DNF ({getStatusCount('dnf')})
            </button>
          </div>
        </div>
      </div>

      <div className="books-grid">
        {filteredBooks.length === 0 ? (
          <div className="no-books">
            {books.length === 0 ? 
              "No books added yet. Add your first book!" : 
              "No books match your current filter."
            }
          </div>
        ) : (
          filteredBooks.map(book => (
            <BookCard
              key={book.id}
              book={book}
              onBookUpdated={onBookUpdated}
              onBookDeleted={onBookDeleted}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default BookList;