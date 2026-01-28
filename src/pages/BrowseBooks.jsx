import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";
import BookCard from "../components/BookCard";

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
      <h2 style={{ marginBottom: '1.5rem', color: '#3730a3' }}>Browse Books</h2>
      <input
        className="search"
        style={{
          width: '100%',
          maxWidth: 400,
          padding: '0.7em 1em',
          borderRadius: 8,
          border: '1px solid #c7d2fe',
          marginBottom: '2rem',
          fontSize: '1rem',
          boxShadow: '0 1px 4px rgba(59,130,246,0.06)'
        }}
        placeholder="Search by title or author"
        onChange={e => setSearch(e.target.value)}
      />
      <div className="book-grid">
        {filteredBooks.length === 0 ? (
          <div style={{ color: '#ef4444', fontSize: '1.2rem', marginTop: '2rem' }}>No books found.</div>
        ) : (
          filteredBooks.map(book => (
            <BookCard key={book.id} book={book} />
          ))
        )}
      </div>
    </div>
  );
}

export default BrowseBooks;
