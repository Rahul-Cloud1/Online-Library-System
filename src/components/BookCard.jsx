import { Link } from "react-router-dom";

// Reusable book card component
function BookCard({ book }) {
  return (
    <div className="card">
      <h4>{book.title}</h4>
      <p>{book.author}</p>
      <Link to={`/book/${book.id}`}>View Details</Link>
    </div>
  );
}

export default BookCard;
