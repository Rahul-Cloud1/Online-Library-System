import { Link, useLocation } from "react-router-dom";

// Page not found
function NotFound() {
  const location = useLocation();

  return (
    <div className="container not-found">
      <h2 style={{ fontSize: '2.5rem', color: '#ef4444', marginBottom: '1rem' }}>404 - Page Not Found</h2>
      <p style={{ color: '#64748b', marginBottom: '2rem' }}>Invalid URL: <span style={{ color: '#334155' }}>{location.pathname}</span></p>
      <Link to="/" className="btn">Go Back Home</Link>
    </div>
  );
}

export default NotFound;
