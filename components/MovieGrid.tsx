/*
 * File: components/MovieGrid.tsx
 * Authors: Rahul Thakur (grid layout), Henry Nguyen (edit and delete props)
 * Documentation: Aman Kumar
 * Date: November 26, 2026 (comments added December 3, 2026)
 * Description: MovieGrid draws the list of movies on the home page.
 * Its inputs are three props from app/page.tsx: movies (the movies to show,
 * already filtered by the search box), onEdit and onDelete.
 * If the list is empty it shows a "No movies found." message; otherwise it
 * uses .map() to create one MovieCard per movie, keyed by the movie's id, and
 * passes onEdit and onDelete down so each card can ask the page to change it.
 * Its output is a responsive grid of movie cards: two columns on phones and
 * up to five on very wide screens.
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
  //  Empty list 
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