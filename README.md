# 🎬 Movie Search App

A simple movie search app built with **React.js + Bootstrap** (dark theme).

## Features

- Search movies by name (press **Enter** or click **Search**)
- Responsive card grid: poster, title, release year
- Loading spinner, error message and "No movies found" states
- Click a movie card to see details (overview, rating, release date) in a modal

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Add your API key** (required — the app won't work without it)

   - Create a free account at [themoviedb.org](https://www.themoviedb.org/)
   - Go to **Settings → API → Create** (choose "Developer")
   - Copy the **API Key (v3 auth)**
   - Open `src/App.jsx` and replace `YOUR_TMDB_API_KEY_HERE` at the top of the file

3. **Run the app**

   ```bash
   npm run dev
   ```

## Project structure

```
src/
├── App.jsx                  # Main component: search + state + fetch logic
├── main.jsx                 # React entry point
├── index.css                # Dark theme styles
└── components/
    ├── MovieCard.jsx        # One movie card (poster, title, year)
    └── MovieModal.jsx       # Details modal
```

Data provided by [TMDB](https://www.themoviedb.org/). This product uses the TMDB API but is not endorsed or certified by TMDB.
