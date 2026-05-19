import { Link } from 'react-router-dom';

const Nav = () => {
  return (
    <nav className="nav">
      <Link to="/">Personajes</Link>
      <Link to="/characters-filter">Filtrar Personajes</Link>
    </nav>
  );
};

export default Nav;
