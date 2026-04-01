import { Link } from "react-router-dom";

import "./CharacterCard.css";

export default function CharacterCard({ character }: any) {
  if (!character) return null;

  return (
    <div className="card">
      <img src={character.image} alt={character.name} />
      <h3>{character.name}</h3>
      <p>{character.species}</p>

      <Link to={`/character/${character.id}`}>
        <button>Voir détails</button>
      </Link>
    </div>
  );
}