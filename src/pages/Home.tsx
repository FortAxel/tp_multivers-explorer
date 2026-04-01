import { useEffect, useState } from "react";
import { fetchCharacters } from "../services/api";
import type { ApiResponse } from "../types/character";
import CharacterGrid from "../components/CharacterGrid";
import Pagination from "../components/Pagination";

export default function Home() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [url, setUrl] = useState(
    "https://rickandmortyapi.com/api/character"
  );

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetchCharacters(url)
      .then((res) => {
        setData(res);
      })
      .catch(() => {
        setError("Une erreur est survenue");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [url]);

  return (
    <div className="container">
      <h1>Personnages</h1>

      {loading && <p>Chargement...</p>}
      {error && <p>{error}</p>}

      {data && (
        <>
          <CharacterGrid characters={data.results || []} />
          <Pagination
            next={data.info?.next || null}
            prev={data.info?.prev || null}
            setUrl={setUrl}
          />
        </>
      )}
    </div>
  );
}