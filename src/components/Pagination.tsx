import "./Pagination.css";

export default function Pagination({ next, prev, setUrl }: any) {
  return (
    <div className="pagination">
      <button disabled={!prev} onClick={() => prev && setUrl(prev)}>
        Précédent
      </button>

      <button disabled={!next} onClick={() => next && setUrl(next)}>
        Suivant
      </button>
    </div>
  );
}