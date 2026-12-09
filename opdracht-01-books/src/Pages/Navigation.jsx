import { Link } from 'react-router';

const Navigation = () => {
  return (
    <header className="site-header">
      <Link to="/" className="brand">
        Boeken
      </Link>
      <nav className="site-navigation" aria-label="Hoofdnavigatie">
        <Link to="/">Start</Link>
        <Link to="/about">Over mij</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
};

export default Navigation;