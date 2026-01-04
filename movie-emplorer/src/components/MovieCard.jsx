import { Link } from "react-router-dom";
import { useState } from "react";
import { removeFromFav,addToFav, isFav } from "./fav";
import { toast } from "react-toastify";

function MovieCard({ movie }) {

  const [heart,setHeart]=useState(isFav(movie.id));
   const toggleFav = ()=>{
    if(heart){
        removeFromFav(movie.id)
        toast.info(`${movie.title} Removed From Favorites`)
    } else{
        addToFav(movie);
        toast.success(`${movie.title} Added To Favorites`)
    }
    setHeart(!heart);
  }
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-xl transition overflow-hidden relative h-120">
      <button onClick={toggleFav} className="absolute top-2 right-2 text-3xl ">{heart? "❤️":"🤍"}</button>
      <img
        src={`https://image.tmdb.org/t/p/w300/${movie.poster_path}`}
        alt={movie.title}
        className="w-full h-95 object-cover"
      />
      <div className="p-4">
        <h3 className="text-semibold text-lg truncate">{movie.title}</h3>
        <div className="flex justify-between items-center mt-2">
          <span className="bg-yellow-400 px-2 py-1 rounded text-sm font-bold text-black">
            ⭐{movie.vote_average}
          </span>
          <Link to={`/movie-details/${movie.id}`} className="text-blue-950 font-medium hover:font-bold">View Details 📖</Link>
        </div>
      </div>
    </div>
  );
}
export default MovieCard;
