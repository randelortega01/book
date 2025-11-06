import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { API_URL } from '../config';
import './BookDetails.css';

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchBookAndReviews = async () => {
      try {
        const [bookRes, reviewsRes] = await Promise.all([
          axios.get(`${API_URL}/books/${id}`),
          axios.get(`${API_URL}/reviews/book/${id}`)
        ]);
        setBook(bookRes.data);
        setReviews(reviewsRes.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchBookAndReviews();
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${API_URL}/reviews`,
        { ...newReview, bookId: id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewReview({ rating: 5, comment: '' });
      // Refresh reviews
      const reviewsRes = await axios.get(`${API_URL}/reviews/book/${id}`);
      setReviews(reviewsRes.data);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await axios.delete(`${API_URL}/reviews/${reviewId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Refresh reviews
      const reviewsRes = await axios.get(`${API_URL}/reviews/book/${id}`);
      setReviews(reviewsRes.data);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!book) return <div>Book not found</div>;

  return (
    <div className="book-details">
      <h1>{book.title}</h1>
      <div className="book-info">
        <p><strong>Author:</strong> {book.author}</p>
        <p><strong>ISBN:</strong> {book.isbn}</p>
        <p><strong>Description:</strong> {book.description}</p>
        <p><strong>Price:</strong> ${book.price}</p>
      </div>

      <div className="reviews-section">
        <h2>Reviews</h2>
        {token && (
          <form onSubmit={handleReviewSubmit} className="review-form">
            <select
              value={newReview.rating}
              onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
            >
              {[5, 4, 3, 2, 1].map((num) => (
                <option key={num} value={num}>{num} Stars</option>
              ))}
            </select>
            <textarea
              value={newReview.comment}
              onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
              placeholder="Write your review..."
              required
            />
            <button type="submit">Submit Review</button>
          </form>
        )}

        <div className="reviews-list">
          {reviews.map((review) => (
            <div key={review._id} className="review-card">
              <div className="review-header">
                <span>⭐ {review.rating}</span>
                <span>By: {review.user.username}</span>
              </div>
              <p>{review.comment}</p>
              {token && review.user._id === JSON.parse(localStorage.getItem('user'))?.id && (
                <button onClick={() => handleDeleteReview(review._id)}>
                  Delete Review
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BookDetails;