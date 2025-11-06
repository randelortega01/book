import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { API_URL } from '../config';
import './Books.css';

function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchType, setSearchType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await axios.get(`${API_URL}/books`);
      setBooks(response.data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      let url = `${API_URL}/books`;
      
      if (searchTerm) {
        switch (searchType) {
          case 'isbn':
            url = `${API_URL}/books/isbn/${searchTerm}`;
            break;
          case 'author':
            url = `${API_URL}/books/author/${searchTerm}`;
            break;
          case 'title':
            url = `${API_URL}/books/title/${searchTerm}`;
            break;
          default:
            url = `${API_URL}/books`;
        }
      }

      const response = await axios.get(url);
      setBooks(Array.isArray(response.data) ? response.data : [response.data]);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="books-page">
      <h1>Books</h1>
      <div className="search-section">
        <select
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
        >
          <option value="all">All Books</option>
          <option value="isbn">Search by ISBN</option>
          <option value="author">Search by Author</option>
          <option value="title">Search by Title</option>
        </select>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Enter search term..."
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <div className="books-grid">
        {books.map((book) => (
          <div key={book._id} className="book-card">
            <h3>{book.title}</h3>
            <p>Author: {book.author}</p>
            <p>ISBN: {book.isbn}</p>
            <Link to={`/books/${book._id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Books;