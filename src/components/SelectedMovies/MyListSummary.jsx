import { getAverage } from "../../Helpers";

export default function MyListSummary({ selectedmovies }) {
  const avgRating = getAverage(selectedmovies.map((m) => m.vote_average));

  const avgUserRating = getAverage(selectedmovies.map((m) => m.userRating));

  const avgDuration = getAverage(selectedmovies.map((m) => m.runtime));

  return (
    <div className="card mb-2">
      <div className="card-body">
        <h5>Listeye {[selectedmovies.length]} film eklendi..</h5>
        <div className="d-flex justify-content-between">
          <p>
            <i className="bi bi-star-fill text-warning me-1"></i>
            <span>{avgRating.toFixed(2)} </span>
          </p>
          <p>
            <i className="bi bi-stars text-warning me-1"></i>
            <span>{avgUserRating.toFixed(2)} </span>
          </p>
          <p>
            <i className="bi bi-hourglass-split text-warning me-1"></i>
            <span>{avgDuration.toFixed(1)} Dk</span>
          </p>
        </div>
      </div>
    </div>
  );
}
