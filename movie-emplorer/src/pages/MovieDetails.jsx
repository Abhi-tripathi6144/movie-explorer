import { getMovieDetails } from "../services/apiService";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { addToFav, removeFromFav, isFav } from "../components/fav";
import {toast} from "react-toastify"

function MovieDetails() {
  //useParems -> your route has dynamic segments like an id, username, or slug, useParams helps you extract those values inside the component
  const { id } = useParams(); //extracting id
  const [movie, setMovie] = useState(null);
  const [fav, setFav] = useState(false);

  useEffect(() => {
    getMovieDetails(id) //using id for identification
      .then((data) => {
        console.log(data);
        setMovie(data);
        setFav(isFav(data.id));         //so that it remains added or removed once we make changes
      })
      .catch((err) => {
        console.log(err);
      })
      
  }, []);

  if (!movie) {
    return (<div className="min-h-screen flex items-center justify-center">
      <h2 className="text-xl font-semibold animate-pulse">
        Loading Movies Details...
      </h2>
    </div>);
  }

  const toggleFav = ()=>{
    if(fav){
        removeFromFav(movie.id)
        toast.info(`${movie.title} Removed From Favorites`)
    } else{
        addToFav(movie);
        toast.success(`${movie.title} Added To Favorites`)
    }
    setFav(!fav);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden md:flex">
        <img
          src={`https://image.tmdb.org/t/p/w300/${movie.poster_path}`}
          alt={movie.title}
          className="md:w-1/3 object-cover"
        />
        <div className="p-6 md:w-2/3">
          <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
          <h2 className="text-lg mb-2">{movie.tagline}</h2>
          <p className="text-gray-800 mb-4">{movie.overview}</p>
          <p className="mb-2 font-semibold">⭐ Rating: {movie.vote_average}</p>
          <p className="mb-2">📅 Release Date: {movie.release_date}</p>
          <button onClick={toggleFav} className="px-4 py-2 bg-red-600 rounded text-white hover:bg-red-700">
            {fav ? "Remove From Favourites ❤️" : "Add to Favourites 🤍"}
          </button>
        </div>
      </div>
    </div>
  );
}
export default MovieDetails;
