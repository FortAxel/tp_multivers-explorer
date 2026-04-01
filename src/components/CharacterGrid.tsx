import CharacterCard from "./CharacterCard";

import "./CharacterGrid.css";

export default function CharacterGrid({ characters }: any) {
  if (!characters?.length) return <p>Aucun personnage</p>;

  return (
    <div className="grid">
      {characters.map((c: any) => (
        <CharacterCard key={c.id} character={c} />
      ))}
    </div>
  );
}