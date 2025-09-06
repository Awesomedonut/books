import React, { useState } from 'react';
import './AddBook.css';

const AddBook = ({ onBookAdded }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    start_date: '',
    end_date: '',
    status: 'to_read',
    dnf_percentage: '',
    laconic_thoughts: '',
    overall_thoughts: '',
    recommended_to: '',
    recommended_for: '',
    how_it_changed_me: '',
    key_insights: ''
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
      const response = await fetch('/api/books', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          dnf_percentage: formData.dnf_percentage ? parseInt(formData.dnf_percentage) : null
        }),
      });

      if (response.ok) {
        const newBook = await response.json();
        onBookAdded(newBook);
        setFormData({
          title: '',
          author: '',
          start_date: '',
          end_date: '',
          status: 'to_read',
          dnf_percentage: '',
          laconic_thoughts: '',
          overall_thoughts: '',
          recommended_to: '',
          recommended_for: '',
          how_it_changed_me: '',
          key_insights: ''
        });
        alert('Book added successfully!');
      } else {
        alert('Failed to add book');
      }
    } catch (error) {
      console.error('Error adding book:', error);
      alert('Error adding book');
    }
  };

  return (
    <div className="add-book-container">
      <h2>Add New Book</h2>
      <form onSubmit={handleSubmit} className="add-book-form">
        <div className="form-section">
          <h3>Basic Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="title">Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="author">Author *</label>
              <input
                type="text"
                id="author"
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
              <label htmlFor="status">Status</label>
              <select
                id="status"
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
              <label htmlFor="start_date">Start Date</label>
              <input
                type="date"
                id="start_date"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="end_date">End Date</label>
              <input
                type="date"
                id="end_date"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
              />
            </div>
          </div>
          
          {formData.status === 'dnf' && (
            <div className="form-group">
              <label htmlFor="dnf_percentage">DNF Percentage (%)</label>
              <input
                type="number"
                id="dnf_percentage"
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
            <label htmlFor="laconic_thoughts">Laconic Thoughts</label>
            <textarea
              id="laconic_thoughts"
              name="laconic_thoughts"
              value={formData.laconic_thoughts}
              onChange={handleChange}
              placeholder="Brief, concise thoughts about the book"
              rows="2"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="overall_thoughts">Overall Thoughts</label>
            <textarea
              id="overall_thoughts"
              name="overall_thoughts"
              value={formData.overall_thoughts}
              onChange={handleChange}
              placeholder="Your detailed thoughts and review"
              rows="4"
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="recommended_to">Recommended To</label>
              <input
                type="text"
                id="recommended_to"
                name="recommended_to"
                value={formData.recommended_to}
                onChange={handleChange}
                placeholder="Who would you recommend this to?"
              />
            </div>
            <div className="form-group">
              <label htmlFor="recommended_for">Recommended For</label>
              <input
                type="text"
                id="recommended_for"
                name="recommended_for"
                value={formData.recommended_for}
                onChange={handleChange}
                placeholder="What situations/purposes?"
              />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="how_it_changed_me">How It Changed Me</label>
            <textarea
              id="how_it_changed_me"
              name="how_it_changed_me"
              value={formData.how_it_changed_me}
              onChange={handleChange}
              placeholder="How did this book impact or change you?"
              rows="3"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="key_insights">Key Insights</label>
            <textarea
              id="key_insights"
              name="key_insights"
              value={formData.key_insights}
              onChange={handleChange}
              placeholder="Main takeaways and insights from the book"
              rows="3"
            />
          </div>
        </div>

        <button type="submit" className="submit-btn">Add Book</button>
      </form>
    </div>
  );
};

export default AddBook;