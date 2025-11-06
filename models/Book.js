// In-memory books array
const books = [];

// Book class
class Book {
  constructor(data) {
    this._id = Date.now().toString();
    this.title = data.title;
    this.author = data.author;
    this.isbn = data.isbn;
    this.description = data.description;
    this.publishedDate = data.publishedDate;
    this.price = data.price;
  }

  // Static methods
  static findAll() {
    return books;
  }

  static findById(id) {
    return books.find(book => book._id === id);
  }

  static findByIsbn(isbn) {
    return books.find(book => book.isbn === isbn);
  }

  // Instance methods
  save() {
    books.push(this);
    return this;
  }
}

module.exports = Book;
  price: {
    type: Number,
    required: true
  },
  publishedYear: {
    type: Number
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Book', bookSchema);