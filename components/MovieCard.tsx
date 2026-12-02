export interface Movie {
  id: number;
  title: string;
  release_year: number | null;
  poster_url: string | null;
  rating: number | null;
  actors: string[] | null;
  genre: string | null;
}

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <div
      className="group relative overflow-hidden
                 rounded-xl border border-zinc-800 bg-zinc-900
                 transition-all duration-300 ease-out
                 hover:z-10 hover:-translate-y-2 hover:scale-105
                 hover:border-yellow-400 hover:shadow-xl
                 hover:shadow-yellow-500/20"
    >
      {/* Movie poster */}
      <div className="relative aspect-[2/3] overflow-hidden bg-zinc-800">
        {movie.poster_url ? (
          <img
            src={movie.poster_url}
            alt={`${movie.title} poster`}
            className="h-full w-full object-cover transition-transform
                       duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-500">
            Movie Poster
          </div>
        )}
      </div>

      {/* Movie information */}
      <div className="p-4">
        <h3 className="text-lg font-semibold group-hover:text-yellow-400">
          {movie.title}
        </h3>

        <p className="mt-1 text-sm text-gray-400">
          {[movie.release_year, movie.genre].filter(Boolean).join(" · ")}
        </p>

        {movie.actors && movie.actors.length > 0 && (
          <p className="mt-2 text-sm text-gray-300">
            Cast: {movie.actors.join(", ")}
          </p>
        )}

        {movie.rating !== null && (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-yellow-400" aria-hidden="true">
              ★
            </span>
            <span className="text-sm text-gray-300">{movie.rating}/10</span>
          </div>
        )}
      </div>
    </div>
  );
}
