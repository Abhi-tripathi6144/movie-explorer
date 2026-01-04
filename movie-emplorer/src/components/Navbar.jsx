import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-black text-white shadow-md ">
      <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-13">
          <div className="flex justify-center items-center"> 
            <h1 className="text-3xl">🍿</h1>
          <Link
            to="/"
            className="text-2xl font-bold text-blue-500 hover:text-sky-400 "
          >
            Movie Explorer
          </Link>
          </div>
          <div className="flex space-x-6">
            <Link className=" font-semibold hover:text-blue-400" to="/">Home</Link>
            <Link className=" font-semibold hover:text-blue-400" to="/movies">Movies</Link>
            <Link className=" font-semibold hover:text-blue-400" to="/fav">Favourites</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
