/*
 * Authors: Rahul Thakur (grid layout), Henry Nguyen (edit and delete props)
 * Documentation: Aman Kumar
 */

import MovieCard from "./MovieCard";
import type { Movie } from "./MovieCard";

//  Props 
interface MovieGridProps {
  movies: Movie[];
  onEdit: (movie: Movie) => void;
  onDelete: (movie: Movie) => void;
}

//  MovieGrid 
export default function MovieGrid({ movies, onEdit, onDelete }: MovieGridProps) {
  // ----- Empty list -----
  if (movies.length === 0) {
    return (
      <div className="py-20 text-center text-gray-400">
        No movies found.
      </div>
    );
  }

  //  Grid of movie cards 
  return (
    <div
      className="grid grid-cols-2 gap-6
                 sm:grid-cols-3
                 lg:grid-cols-4
                 xl:grid-cols-5"
    >
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}