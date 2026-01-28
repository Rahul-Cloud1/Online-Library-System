import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import BookCard from "../components/BookCard";

// Home page
function Home() {
  const books = useSelector(state => state.books.books);

  return (
    <div className="container">
      <h1 style={{ color: '#3730a3', fontWeight: 800, fontSize: '2.2rem', marginBottom: '1.2rem' }}>
        Welcome to the Online Library <span role="img" aria-label="book">📖</span>
      </h1>

      <h3 style={{ color: '#6366f1', marginTop: '2rem' }}>Book Categories</h3>
      <ul style={{ display: 'flex', gap: '1.5rem', listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
        <li><Link to="/books/fiction" style={{ fontWeight: 500, color: '#3b82f6' }}>Fiction</Link></li>
        <li><Link to="/books/non-fiction" style={{ fontWeight: 500, color: '#3b82f6' }}>Non-Fiction</Link></li>
        <li><Link to="/books/sci-fi" style={{ fontWeight: 500, color: '#3b82f6' }}>Sci-Fi</Link></li>
      </ul>

      <h3 style={{ color: '#6366f1', marginTop: '2rem' }}>Popular Books</h3>
      <div className="book-grid">
        {books.slice(0, 3).map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default Home;
