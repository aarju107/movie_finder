import { useEffect, useCallback, useState } from "react";

import Search from "./components/Search";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";

import { getTrendingMovies } from "./appwrite";

const API_BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

const App = () => {

  const [searchTerm, setSearchTerm] = useState("");

  const [movies, setMovies] = useState([]);
  const [TrendingMovies, setTrendingMovies] = useState([]);

  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Fetch Movies
  const fetchMovies = useCallback(async (query = "") => {

    setIsLoading(true);
    setErrorMessage("");

    try {

      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.results || data.results.length === 0) {

        setErrorMessage("No movies found.");
        setMovies([]);

        return;
      }

      setMovies(data.results);

    } catch (error) {

      console.error("Error fetching movies:", error);

      setErrorMessage("Failed to fetch movies.");

    } finally {

      setIsLoading(false);

    }

  }, []);

  // Load Trending Movies
  const loadTrendingMovies = async () => {

    try {

      const movies = await getTrendingMovies();

      setTrendingMovies(movies);

    } catch (error) {

      console.error(`Error fetching trending movies: ${error}`);

    }

  };

  // Debounced search effect
  useEffect(() => {

    const timer = setTimeout(() => {

      fetchMovies(searchTerm);

    }, 500);

    return () => clearTimeout(timer);

  }, [searchTerm, fetchMovies]);

  // Load Trending Movies
  useEffect(() => {

    loadTrendingMovies();

  }, []);

  return (
    <main className="min-h-screen bg-black text-white">

      <div className="pattern" />

      <div className="wrapper px-5 py-10 max-w-7xl mx-auto">

        <header className="flex flex-col items-center text-center">

          <img
            src="/hero-img.png"
            alt="Hero Banner"
            className="w-full max-w-lg object-contain mb-6"
          />

          <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
            Find{" "}
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              Movies
            </span>{" "}
            You'll Enjoy Without the Hassle
          </h1>

          <div className="w-full max-w-xl mt-8">
            <Search
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
          </div>

        </header>

        {/* Trending Movies */}

        {TrendingMovies.length > 0 && (

          <section className="trending mt-16">

            <h2 className="text-3xl font-bold mb-6">
              Trending Movies
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">

              {TrendingMovies.map((movie, index) => (

                <div
                  key={movie.$id || index}
                  className="relative group"
                >

                  <img
                    src={movie.poster_url || "/no-movie.png"}
                    alt={movie.title}
                    className="rounded-2xl w-full h-[280px] object-cover shadow-lg group-hover:scale-105 transition duration-300"
                  />

                  <div className="absolute top-2 left-2 bg-black/70 px-3 py-1 rounded-full text-sm font-semibold">
                    #{index + 1}
                  </div>

                </div>

              ))}

            </div>

          </section>

        )}

        {/* All Movies */}

        <section className="all-movies mt-16">

          <h2 className="text-3xl font-bold mb-6">
            All Movies
          </h2>

          {isLoading ? (

            <Spinner />

          ) : errorMessage ? (

            <p className="text-red-500">
              {errorMessage}
            </p>

          ) : (

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

              {movies.map((movie) => (

                <MovieCard
                  key={movie.id}
                  movie={movie}
                />

              ))}

            </div>

          )}

        </section>

      </div>

    </main>
  );
};

export default App;