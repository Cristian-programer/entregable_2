import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Status from '../../Components/Status/Status';

const CharacterDetails = () => {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [firstEpisode, setFirstEpisode] = useState('');

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then(res => res.json())
      .then(data => {
        setCharacter(data);

        if (data.episode && data.episode.length > 0) {
          fetch(data.episode[0])
            .then(res => res.json())
            .then(epData => setFirstEpisode(epData.name));
        }
      })
      .catch(error => console.error('Error:', error));
  }, [id]);

  if (!character) {
    return <p className="mensaje">Cargando personaje...</p>;
  }

  return (
    <div className="pagina">
      <Link to="/" className="volver">← Volver</Link>

      <div className="detalle">
        <img src={character.image} alt={character.name} />

        <div className="detalle-info">
          <h2>{character.name}</h2>

          <p>
            <Status status={character.status} />
            <strong>Estado:</strong> {character.status}
          </p>
          <p><strong>Especie:</strong> {character.species}</p>
          <p><strong>Género:</strong> {character.gender}</p>
          <p><strong>Origen:</strong> {character.origin?.name}</p>
          <p><strong>Última ubicación:</strong> {character.location?.name}</p>
          {character.type && (
            <p><strong>Tipo:</strong> {character.type}</p>
          )}
          <p><strong>Primer episodio:</strong> {firstEpisode || 'Cargando...'}</p>
        </div>
      </div>
    </div>
  );
};

export default CharacterDetails;
