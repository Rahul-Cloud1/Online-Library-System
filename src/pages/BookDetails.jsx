import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

// Book details page
function BookDetails() {
  const { id } = useParams();
  const book = useSelector(state =>
    state.books.books.find(b => b.id === Number(id))
  );

  if (!book) return <p>Book not found</p>;

  return (
    <div className="container">
      <h2>{book.title}</h2>
      <p><b>Author:</b> {book.author}</p>
      <p><b>Description:</b> {book.description}</p>
      <p><b>Rating:</b> {book.rating}</p>

      <Link to="/books/all">⬅ Back to Browse</Link>
    </div>
  );
}

export default BookDetails;
