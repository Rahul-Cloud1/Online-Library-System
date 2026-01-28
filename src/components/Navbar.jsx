import { Link } from "react-router-dom";

// Navigation bar component
function Navbar() {
  return (
    <nav className="navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
        <span style={{ fontSize: '2rem', marginRight: '0.3rem' }}>📚</span>
        <h2 style={{ margin: 0, fontWeight: 700, letterSpacing: '1px', fontSize: '1.5rem' }}>Online Library</h2>
      </div>
      <div>
        <Link to="/">Home</Link>
        <Link to="/books/all">Browse Books</Link>
        <Link to="/add-book">Add Book</Link>
      </div>
    </nav>
  );
}

export default Navbar;
