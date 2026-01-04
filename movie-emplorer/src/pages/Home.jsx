import { useState, useEffect } from "react";
import { getTrendingMovies } from "../services/apiService";
import { Link } from "react-router-dom";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTrendingMovies() //async func gives a promise
      .then((data) => {
        console.log(data);
        setMovies(data.slice(0, 4));
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <h2 className="p-4">Loading Movies...</h2>;
  }

  return (
    <div className="p-6">
      <div className="transition-transform duration-300 hover:scale-101 bg-gray-900 text-white p-10 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold ">Welcome To Movies Explorer</h1>
        <p>Discover Trending and Thrilling Movies</p>

        <Link
          to="/movies"
          className=" inline-block mt-4 bg-red-600 px-4 py-3 rounded font-bold"
        >
          Explore Movies
        </Link>
      </div>
      <h2 className="text-2xl font-bold mt-8 mb-4 text-center">
        Trending Movies
      </h2>
      <div className="grid grid-cols-4 gap-4">
        {movies.map((movie) => (
          <div key={movie.id} className="shadow-xl rounded-xl p-4 text-center">
            <img
              className="rounded "
              src={`https://image.tmdb.org/t/p/w300/${movie.poster_path}`}
              alt={movie.title}
            />
            <h3 className="font-semibold mt-3 text-xl text-center">
              {movie.title}
            </h3>
            <Link
              to={`/movie-details/${movie.id}`}
              className="text-blue-950 font-medium"
            >
              View Details 📖
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Home;
