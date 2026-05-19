import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CartaPersonaje from '../../Components/CartaPersonaje/CartaPersonaje';
import Paginacion from '../../Components/Paginacion/Paginacion';

const CharactersFilter = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/?species=${searchTerm}&page=${page}`)
      .then(response => response.json())
      .then(data => {
        setCharacters(data.results || []);
        setTotalPages(data.info?.pages || 1);
      })
      .catch(error => {
        console.error('Error:', error);
        setCharacters([]);
      });
  }, [searchTerm, page]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setPage(1);
  };

  const handleChangePage = (nuevaPagina) => {
    setPage(nuevaPagina);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pagina">
      <h2>Filtrar Personajes</h2>

  <select
  className="filtro-input"
  value={searchTerm}
  onChange={handleSearchChange}
>
  <option value="">Todas las especies</option>
  <option value="Human">Human</option>
  <option value="Alien">Alien</option>
  <option value="Robot">Robot</option>
  <option value="Animal">Animal</option>
  <option value="Mythological Creature">Mythological Creature</option>
</select>

      {characters.length === 0 ? (
        <p className="mensaje">No se encontraron personajes.</p>
      ) : (
        <div className="lista-cartas">
          {characters.map(character => (
            <Link to={`/character/${character.id}`} key={character.id}>
              <CartaPersonaje character={character} />
            </Link>
          ))}
        </div>
      )}

      {characters.length > 0 && (
        <Paginacion
          page={page}
          totalPages={totalPages}
          onChange={handleChangePage}
        />
      )}
    </div>
  );
};

export default CharactersFilter;
