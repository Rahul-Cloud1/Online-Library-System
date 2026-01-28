import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import BookCard from "../components/BookCard";

// Home page
function Home() {
  const books = useSelector(state => state.books.books);

  return (
    <div className="container">
      <h1>Welcome to the Online Library 📖</h1>

      <h3>Book Categories</h3>
      <ul className="categories">
        <li><Link to="/books/fiction">Fiction</Link></li>
        <li><Link to="/books/non-fiction">Non-Fiction</Link></li>
        <li><Link to="/books/sci-fi">Sci-Fi</Link></li>
      </ul>

      <h3>Popular Books</h3>
      <div className="card-grid">
        {books.slice(0, 3).map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default Home;
