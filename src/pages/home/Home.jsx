import React, { useState } from "react";
import { fetchBooksByTitle } from "../../services/bookService";
import BookCard from "../../components/bookCard/BookCard";
import "./Home.css";

function Home() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setBooks([]);

    if (!query.trim()) {
      setError("Please enter a book title.");
      return;
    }

    try {
      const results = await fetchBooksByTitle(query);
      if (results && results.length > 0) {
        setBooks(results);
      } else {
        setError("No books found.");
      }
    } catch (err) {
      setError("Failed to fetch books. Try again later.");
    }
  };

  return (
    <div className="home-container">
      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for a book..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}

      <div className="books-grid">
        {books.map((book, index) => (
          <BookCard key={index} book={book} />
        ))}
      </div>
    </div>
  );
}

export default Home;
