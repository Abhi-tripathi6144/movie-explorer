import { getFav } from "../components/fav";
import MovieCard from "../components/MovieCard";

function Favourite(){
    const favs = getFav();
    if(favs.length === 0){
        return <div>
               <h2 className="text-center text-xl mt-10 font-semibold animate-bounce">No Favorite Movies Yet....💔</h2>
            </div>
    }

    return(
        <div className="min-h-screen bg-gray-100 py-8">
            <h1 className="text-3xl font-bold animate-bounce text-center mb-2">My Favourite Movies</h1>

            <div className="max-w-9xl mx-auto px-4 grid gap-6 grid-cols-1 sm-grid-cols-2 
            md-:grid-cols-3 lg:grid-cols-4">
                {favs.map((movie)=>(
                    <MovieCard key={movie.id} movie={movie}/>
                ))}
            </div>
        </div>
    )
}
export default Favourite;