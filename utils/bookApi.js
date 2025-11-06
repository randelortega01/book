const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

// Task 10: Get all books - Using async/await
async function getAllBooks() {
  try {
    const response = await axios.get(`${API_URL}/books`);
    return response.data;
  } catch (error) {
    console.error('Error fetching books:', error.message);
    throw error;
  }
}

// Task 11: Search by ISBN - Using Promises
function searchByISBN(isbn) {
  return axios.get(`${API_URL}/books/isbn/${isbn}`)
    .then(response => response.data)
    .catch(error => {
      console.error('Error searching by ISBN:', error.message);
      throw error;
    });
}

// Task 12: Search by Author - Using async/await
async function searchByAuthor(author) {
  try {
    const response = await axios.get(`${API_URL}/books/author/${author}`);
    return response.data;
  } catch (error) {
    console.error('Error searching by author:', error.message);
    throw error;
  }
}

// Task 13: Search by Title - Using async/await
async function searchByTitle(title) {
  try {
    const response = await axios.get(`${API_URL}/books/title/${title}`);
    return response.data;
  } catch (error) {
    console.error('Error searching by title:', error.message);
    throw error;
  }
}

module.exports = {
  getAllBooks,
  searchByISBN,
  searchByAuthor,
  searchByTitle
};