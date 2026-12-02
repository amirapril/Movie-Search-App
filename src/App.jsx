import { useEffect, useState } from "react";
import MovieCard from "./components/MovieCard";
import MovieModal from "./components/MovieModal";

// ============================================================
// ⚠️ API KEY: replace the value below with YOUR OWN TMDB API key
// 1. Create a free account at https://www.themoviedb.org/
// 2. Go to Settings > API > Create (choose "Developer")
// 3. Copy the "API Key (v3 auth)" and paste it between the quotes
// ============================================================
const API_KEY = "tt3896198&apikey=99b2ada4";

const BASE_URL = "http://www.omdbapi.com/?i=tt3896198&apikey=99b2ada4";

function App() {
  // State: what the user typed in the search box
  const [query, setQuery] = useState("");
  // State: the list of movies we display
  const [movies, setMovies] = useState([]);
  // State: is a request currently running? (shows the spinner)
  const [loading, setLoading] = useState(false);
  // State: error message to show the user, "" means no error
  const [error, setError] = useState("");
  // State: the movie the user clicked on (opens the modal), null = closed
  const [selectedMovie, setSelectedMovie] = useState(null);

  // One helper used for every request: fetches a URL and updates the state
  async function fetchMovies(url) {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(url);
      if (!response.ok) {
        // TMDB returns 401 when the API key is missing/invalid
        throw new Error(
          response.status === 401
            ? "Invalid API key. Please add your own TMDB API key in App.jsx."
            : "Something went wrong. Please try again."
        );
      }
      const data = await response.json();
      setMovies(data.results || []);
    } catch (err) {
      // Network failures land here too (offline, blocked, etc.)
      setError(err.message || "Failed to fetch movies.");
      setMovies([]);
    } finally {
      setLoading(false); // runs whether the request succeeded or failed
    }
  }

  // On first load, show trending movies so the page is not empty
  useEffect(() => {
    fetchMovies(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`);
  }, []);

  // Runs when the user presses Enter or clicks the Search button
  function handleSearch(event) {
    event.preventDefault(); // stops the page from reloading
    const term = query.trim();
    if (!term) return; // don't search for an empty string
    fetchMovies(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
        term
      )}`
    );
  }

  return (
    <div className="container py-4">
      <header className="text-center mb-4">
        <h1 className="fw-bold">🎬 Movie Search</h1>
        <p className="text-secondary">
          Search any movie using The Movie Database (TMDB)
        </p>
      </header>

      {/* Search bar: a plain Bootstrap form, submit = Enter or button click */}
      <form
        onSubmit={handleSearch}
        className="d-flex gap-2 mb-4 mx-auto search-form"
      >
        <input
          type="text"
          className="form-control form-control-lg"
          placeholder="Type a movie name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)} // keep input in sync
        />
        <button type="submit" className="btn btn-primary btn-lg">
          Search
        </button>
      </form>

      {/* Loading state */}
      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2 text-secondary">Loading movies...</p>
        </div>
      )}

      {/* Error state */}
      {!loading && error && (
        <div className="alert alert-danger text-center" role="alert">
          {error}
        </div>
      )}

      {/* No results state */}
      {!loading && !error && movies.length === 0 && (
        <p className="text-center text-secondary py-5 fs-5">
          No movies found. Try another search. 🍿
        </p>
      )}

      {/* Results: responsive grid of cards */}
      {!loading && !error && movies.length > 0 && (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {movies.map((movie) => (
            <div className="col" key={movie.id}>
              <MovieCard movie={movie} onSelect={setSelectedMovie} />
            </div>
          ))}
        </div>
      )}

      {/* Details modal: only rendered when a movie is selected */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      <footer className="text-center text-secondary mt-5 small">
        Data provided by{" "}
        <a
          href="https://omdbapi.com/"
          target="_blank"
          rel="noreferrer"
        >
          TMDB
        </a>
        . This app is not endorsed or certified by TMDB.
      </footer>
    </div>
  );
}

export default App;
