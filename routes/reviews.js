const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Sample reviews data for testing
const sampleReviews = [
  {
    _id: '1',
    book: '1',
    user: {
      _id: 'user1',
      username: 'john_doe'
    },
    rating: 5,
    comment: 'A true classic that never gets old. Fitzgerald\'s writing is simply masterful.',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '2',
    book: '2',
    user: {
      _id: 'user2',
      username: 'jane_smith'
    },
    rating: 5,
    comment: 'One of the most important American novels ever written. A powerful story about justice and moral growth.',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '3',
    book: '3',
    user: {
      _id: 'user3',
      username: 'bob_wilson'
    },
    rating: 4,
    comment: 'A chilling and prophetic novel. More relevant today than ever.',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// GET /api/reviews/book/:bookId - Get book reviews (Task 5)
router.get('/book/:bookId', (req, res) => {
  try {
    const reviews = sampleReviews.filter(review => review.book === req.params.bookId);
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/reviews - Add a review (Task 8)
router.post('/', (req, res) => {
  try {
    const { bookId, rating, comment } = req.body;
    
    // Check if user already reviewed this book (using a mock user ID)
    const existingReview = sampleReviews.find(review => 
      review.book === bookId && review.user._id === 'current_user'
    );

    if (existingReview) {
      // Modify existing review
      existingReview.rating = rating;
      existingReview.comment = comment;
      existingReview.updatedAt = new Date();
      return res.json(existingReview);
    }

    // Create new review
    const newReview = {
      _id: Date.now().toString(),
      book: bookId,
      user: {
        _id: 'current_user',
        username: 'current_user'
      },
      rating,
      comment,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    sampleReviews.push(newReview);
    res.status(201).json(newReview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/reviews/:reviewId - Delete a review (Task 9)
router.delete('/:reviewId', auth, async (req, res) => {
  try {
    const review = await Review.findOne({
      _id: req.params.reviewId,
      user: req.user._id
    });

    if (!review) {
      return res.status(404).json({ message: 'Review not found or unauthorized' });
    }

    await review.remove();
    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/reviews/:reviewId - Delete a review (Task 9)
router.delete('/:reviewId', (req, res) => {
  try {
    const reviewIndex = sampleReviews.findIndex(review => review._id === req.params.reviewId);
    if (reviewIndex === -1) {
      return res.status(404).json({ message: 'Review not found' });
    }
    sampleReviews.splice(reviewIndex, 1);
    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;