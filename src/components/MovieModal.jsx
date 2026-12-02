// Details modal shown when a movie card is clicked.
// We build the Bootstrap modal manually (with React state) instead of
// using Bootstrap's JS, so React stays in control of when it opens/closes.
function MovieModal({ movie, onClose }) {
  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <>
      {/* Dim background behind the modal, click it to close */}
      <div className="modal-backdrop fade show" onClick={onClose}></div>

      <div
        className="modal fade show d-block"
        tabIndex="-1"
        onClick={(e) => {
          // Close only if the user clicked the modal itself (not inside it)
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{movie.title}</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body">
              <div className="row g-3">
                <div className="col-4">
                  {poster ? (
                    <img
                      src={poster}
                      alt={movie.title}
                      className="img-fluid rounded"
                    />
                  ) : (
                    <div className="poster-placeholder">No poster</div>
                  )}
                </div>
                <div className="col-8">
                  {/* Movie rating (TMDB gives 0–10) */}
                  <p className="mb-1">
                    <strong>⭐ Rating:</strong>{" "}
                    {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
                    /10
                  </p>
                  <p className="mb-1">
                    <strong>📅 Release date:</strong>{" "}
                    {movie.release_date || "Unknown"}
                  </p>
                  <p className="mb-1">
                    <strong>🗳️ Votes:</strong> {movie.vote_count || 0}
                  </p>
                </div>
              </div>

              <hr />
              <h6>Overview</h6>
              <p className="mb-0">
                {movie.overview || "No description available."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MovieModal;
