import Status from '../Status/Status';

const CartaPersonaje = ({ character }) => {
  return (
    <div className="carta">
      <img src={character.image} alt={character.name} />
      <div className="carta-info">
        <h3>{character.name}</h3>
        <p>
          <Status status={character.status} />
          {character.status} - {character.species}
        </p>
        <p>📍 {character.location?.name || 'Desconocido'}</p>
      </div>
    </div>
  );
};

export default CartaPersonaje;
