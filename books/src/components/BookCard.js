import React, { useState } from 'react';
import EditBook from './EditBook';
import './BookCard.css';

const BookCard = ({ book, onBookUpdated, onBookDeleted }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const formatDate = (dateString) => {
    if (!dateString) return 'Not set';
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusDisplay = (status) => {
    const statusMap = {
      'to_read': 'To Read',
      'reading': 'Reading',
      'read': 'Read',
      'on_hold': 'On Hold',
      'dnf': 'DNF'
    };
    return statusMap[status] || status;
  };

  const getStatusColor = (status) => {
    const colorMap = {
      'to_read': '#6c757d',
      'reading': '#007bff',
      'read': '#28a745',
      'on_hold': '#ffc107',
      'dnf': '#dc3545'
    };
    return colorMap[status] || '#6c757d';
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        const response = await fetch(`/api/books/${book.id}`, {
          method: 'DELETE',
        });
        if (response.ok) {
          onBookDeleted(book.id);
        } else {
          alert('Failed to delete book');
        }
      } catch (error) {
        console.error('Error deleting book:', error);
        alert('Error deleting book');
      }
    }
  };

  if (isEditing) {
    return (
      <EditBook
        book={book}
        onBookUpdated={onBookUpdated}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div className="book-card">
      <div className="book-card-header">
        <div className="book-title-author">
          <h3 className="book-title">{book.title}</h3>
          <p className="book-author">by {book.author}</p>
        </div>
        <div 
          className="book-status"
          style={{ backgroundColor: getStatusColor(book.status) }}
        >
          {getStatusDisplay(book.status)}
          {book.status === 'dnf' && book.dnf_percentage && (
            <span className="dnf-percentage"> ({book.dnf_percentage}%)</span>
          )}
        </div>
      </div>

      <div className="book-dates">
        <div className="date-item">
          <strong>Started:</strong> {formatDate(book.start_date)}
        </div>
        <div className="date-item">
          <strong>Finished:</strong> {formatDate(book.end_date)}
        </div>
      </div>

      {book.laconic_thoughts && (
        <div className="laconic-thoughts">
          <strong>Quick thoughts:</strong>
          <p>"{book.laconic_thoughts}"</p>
        </div>
      )}

      <button 
        className="expand-btn"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {isExpanded ? 'Show Less' : 'Show More'}
      </button>

      {isExpanded && (
        <div className="book-details">
          {book.overall_thoughts && (
            <div className="detail-section">
              <strong>Overall Thoughts:</strong>
              <p>{book.overall_thoughts}</p>
            </div>
          )}

          {(book.recommended_to || book.recommended_for) && (
            <div className="detail-section">
              <strong>Recommendations:</strong>
              {book.recommended_to && <p><em>To:</em> {book.recommended_to}</p>}
              {book.recommended_for && <p><em>For:</em> {book.recommended_for}</p>}
            </div>
          )}

          {book.how_it_changed_me && (
            <div className="detail-section">
              <strong>How It Changed Me:</strong>
              <p>{book.how_it_changed_me}</p>
            </div>
          )}

          {book.key_insights && (
            <div className="detail-section">
              <strong>Key Insights:</strong>
              <p>{book.key_insights}</p>
            </div>
          )}
        </div>
      )}

      <div className="book-actions">
        <button 
          className="edit-btn"
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>
        <button 
          className="delete-btn"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default BookCard;