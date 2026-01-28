import { Link } from "react-router-dom";

// Reusable book card component
function BookCard({ book }) {
  return (
    <div className="card">
      {book.cover && (
        <img src={book.cover} alt={book.title} className="book-cover" />
      )}
      <div className="book-title">{book.title}</div>
      <div className="book-author">by {book.author}</div>
      {book.description && (
        <div className="book-description">{book.description.slice(0, 80)}{book.description.length > 80 ? '...' : ''}</div>
      )}
      <Link to={`/book/${book.id}`} className="btn" style={{ marginTop: '0.5rem', display: 'inline-block' }}>
        View Details
      </Link>
    </div>
  );
}

export default BookCard;
