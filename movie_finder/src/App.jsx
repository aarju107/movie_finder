import { useEffect, useState } from "react";
import Search from "./components/search";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";

const API_BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmMDVmNjM1MTQ0MTVmNDc0NjZjNTc3MTQxYWM4ZjVkYyIsIm5iZiI6MTc0ODE1NDM1My41Miwic3ViIjoiNjgzMmI3ZjEyZDYxNmI5MGNhYjZiMGEwIiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.oONofOWUFFqvV628tSLofY2IIoP_wRCkKn2wElXUnK0";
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
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {

    const fetchMovies = async () => {

      setIsLoading(true);
      setErrorMessage("");

      try {

        const endpoint = searchTerm
          ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(searchTerm)}`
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
    };

    fetchMovies();

  }, [searchTerm]);

  return (
    <main>

      <div className="pattern" />

      <div className="wrapper">

        <header>

          <img src="./hero-img.png" alt="Hero Banner" />

          <h1>
            Find <span className="text-gradient">Movies</span>
            You'll Enjoy Without the Hassle
          </h1>

          <Search
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />

        </header>

        <section className="all-movies">

          <h2>All Movies</h2>

          {isLoading ? (

            <Spinner />

          ) : errorMessage ? (

            <p className="text-red-500">
              {errorMessage}
            </p>

          ) : (

            <div className="movies-grid">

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