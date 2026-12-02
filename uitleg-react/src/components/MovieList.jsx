import { useState } from "react";
import Movie from "./movie";
import data from './data.js'

const MovieList = () => {
    const [movie, setMovies] = useState(data);
    return ( 
        <section className='movieList'>
{movie.map((movie) => (
    <Movie title = {movie.title} author = {movie.author}/>
))}
        </section>
     );
}
 
export default MovieList;