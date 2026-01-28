import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook } from "../redux/booksSlice";
import { useNavigate } from "react-router-dom";

// Add new book form
function AddBook() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
    rating: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Form validation
    if (Object.values(book).some(value => value === "")) {
      alert("Please fill all fields");
      return;
    }

    dispatch(addBook({ id: Date.now(), ...book }));
    navigate("/books/all");
  };

  return (
    <div className="container">
      <h2>Add New Book</h2>

      <form onSubmit={handleSubmit} className="form">
        <input placeholder="Title" onChange={e => setBook({...book, title: e.target.value})} />
        <input placeholder="Author" onChange={e => setBook({...book, author: e.target.value})} />
        <input placeholder="Category" onChange={e => setBook({...book, category: e.target.value})} />
        <textarea placeholder="Description" onChange={e => setBook({...book, description: e.target.value})} />
        <input placeholder="Rating" onChange={e => setBook({...book, rating: e.target.value})} />

        <button type="submit">Add Book</button>
      </form>
    </div>
  );
}

export default AddBook;
