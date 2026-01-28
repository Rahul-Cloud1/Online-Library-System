import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";

// Browse books with category filter & search
function BrowseBooks() {
  const { category } = useParams();
  const books = useSelector(state => state.books.books);
  const [search, setSearch] = useState("");

  const filteredBooks = books.filter(book =>
    (category === "all" || book.category === category) &&
    (book.title.toLowerCase().includes(search.toLowerCase()) ||
     book.author.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="container">
      <h2>Browse Books</h2>

      <input
        className="search"
        placeholder="Search by title or author"
        onChange={e => setSearch(e.target.value)}
      />

      {filteredBooks.map(book => (
        <div key={book.id} className="list-item">
          <strong>{book.title}</strong> - {book.author}
          <Link to={`/book/${book.id}`}> View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default BrowseBooks;
