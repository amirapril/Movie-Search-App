// A single movie card: poster, title and release year.
// `onSelect` is passed down from App so clicking a card opens the modal.
function MovieCard({ movie, onSelect }) {
  // TMDB gives us a poster path, we combine it with the image base URL
  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  // Release date looks like "2024-05-15" → we only show the year
  const year = movie.release_date?.slice(0, 4) || "Unknown";

  return (
    <div
      className="card h-100 movie-card"
      onClick={() => onSelect(movie)}
      role="button" // makes it keyboard/click friendly
    >
      {poster ? (
        <img src={poster} alt={movie.title} className="card-img-top" />
      ) : (
        // Fallback when a movie has no poster
        <div className="poster-placeholder">No poster</div>
      )}

      <div className="card-body">
        <h5 className="card-title text-truncate" title={movie.title}>
          {movie.title}
        </h5>
        <span className="badge bg-secondary">{year}</span>
      </div>
    </div>
  );
}

export default MovieCard;
