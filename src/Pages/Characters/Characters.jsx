import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CartaPersonaje from '../../Components/CartaPersonaje/CartaPersonaje';
import Paginacion from '../../Components/Paginacion/Paginacion';

const Characters = () => {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/?page=${page}`)
      .then(response => response.json())
      .then(data => {
        setCharacters(data.results || []);
        setTotalPages(data.info?.pages || 1);
      })
      .catch(error => console.error('Error:', error));
  }, [page]);

  const handleChangePage = (nuevaPagina) => {
    setPage(nuevaPagina);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pagina">
      <h2>Personajes</h2>

      {characters.length === 0 ? (
        <p className="mensaje">Cargando personajes...</p>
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

export default Characters;
