import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import { ToastContainer } from "react-toastify";
import Favourite from "./pages/Favourite";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/movies" element={<Movies/>}/>
        <Route path="/movie-details/:id" element={<MovieDetails/>} /> {/*:id means for this id details*/}
        <Route path="/fav" element={<Favourite/>}/>
      </Routes>
      <ToastContainer/>
    </BrowserRouter>
  );
}
export default App;
