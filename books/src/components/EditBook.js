import React, { useState } from 'react';
import './EditBook.css';

const EditBook = ({ book, onBookUpdated, onCancel }) => {
  const [formData, setFormData] = useState({
    title: book.title || '',
    author: book.author || '',
    start_date: book.start_date || '',
    end_date: book.end_date || '',
    status: book.status || 'to_read',
    dnf_percentage: book.dnf_percentage || '',
    laconic_thoughts: book.laconic_thoughts || '',
    overall_thoughts: book.overall_thoughts || '',
    recommended_to: book.recommended_to || '',
    recommended_for: book.recommended_for || '',
    how_it_changed_me: book.how_it_changed_me || '',
    key_insights: book.key_insights || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`/api/books/${book.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          dnf_percentage: formData.dnf_percentage ? parseInt(formData.dnf_percentage) : null
        }),
      });

      if (response.ok) {
        const updatedBook = await response.json();
        onBookUpdated(updatedBook);
        alert('Book updated successfully!');
      } else {
        alert('Failed to update book');
      }
    } catch (error) {
      console.error('Error updating book:', error);
      alert('Error updating book');
    }
  };

  return (
    <div className="edit-book-modal">
      <div className="edit-book-container">
        <div className="edit-book-header">
          <h2>Edit Book</h2>
          <button className="close-btn" onClick={onCancel}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="edit-book-form">
          <div className="form-section">
            <h3>Basic Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="edit-title">Title *</label>
                <input
                  type="text"
                  id="edit-title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="edit-author">Author *</label>
                <input
                  type="text"
                  id="edit-author"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Reading Progress</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="edit-status">Status</label>
                <select
                  id="edit-status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="to_read">To Read</option>
                  <option value="reading">Reading</option>
                  <option value="read">Read</option>
                  <option value="on_hold">On Hold</option>
                  <option value="dnf">Did Not Finish (DNF)</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="edit-start-date">Start Date</label>
                <input
                  type="date"
                  id="edit-start-date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="edit-end-date">End Date</label>
                <input
                  type="date"
                  id="edit-end-date"
                  name="end_date"
                  value={formData.end_date}
                  onChange={handleChange}
                />
              </div>
            </div>
            
            {formData.status === 'dnf' && (
              <div className="form-group">
                <label htmlFor="edit-dnf-percentage">DNF Percentage (%)</label>
                <input
                  type="number"
                  id="edit-dnf-percentage"
                  name="dnf_percentage"
                  min="0"
                  max="100"
                  value={formData.dnf_percentage}
                  onChange={handleChange}
                  placeholder="How much did you read before stopping?"
                />
              </div>
            )}
          </div>

          <div className="form-section">
            <h3>Thoughts & Reflections</h3>
            <div className="form-group">
              <label htmlFor="edit-laconic-thoughts">Laconic Thoughts</label>
              <textarea
                id="edit-laconic-thoughts"
                name="laconic_thoughts"
                value={formData.laconic_thoughts}
                onChange={handleChange}
                placeholder="Brief, concise thoughts about the book"
                rows="2"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="edit-overall-thoughts">Overall Thoughts</label>
              <textarea
                id="edit-overall-thoughts"
                name="overall_thoughts"
                value={formData.overall_thoughts}
                onChange={handleChange}
                placeholder="Your detailed thoughts and review"
                rows="3"
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="edit-recommended-to">Recommended To</label>
                <input
                  type="text"
                  id="edit-recommended-to"
                  name="recommended_to"
                  value={formData.recommended_to}
                  onChange={handleChange}
                  placeholder="Who would you recommend this to?"
                />
              </div>
              <div className="form-group">
                <label htmlFor="edit-recommended-for">Recommended For</label>
                <input
                  type="text"
                  id="edit-recommended-for"
                  name="recommended_for"
                  value={formData.recommended_for}
                  onChange={handleChange}
                  placeholder="What situations/purposes?"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="edit-how-changed">How It Changed Me</label>
              <textarea
                id="edit-how-changed"
                name="how_it_changed_me"
                value={formData.how_it_changed_me}
                onChange={handleChange}
                placeholder="How did this book impact or change you?"
                rows="3"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="edit-key-insights">Key Insights</label>
              <textarea
                id="edit-key-insights"
                name="key_insights"
                value={formData.key_insights}
                onChange={handleChange}
                placeholder="Main takeaways and insights from the book"
                rows="3"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="save-btn">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBook;