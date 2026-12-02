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
  onEdit: (movie: Movie) => void;
  onDelete: (movie: Movie) => void;
}

export default function MovieCard({ movie, onEdit, onDelete }: MovieCardProps) {
  return (
    <div
      className="group relative overflow-hidden
                 rounded-xl border border-zinc-800 bg-zinc-900
                 transition-all duration-300 ease-out
                 hover:z-10 hover:-translate-y-2 hover:scale-105
                 hover:border-yellow-400 hover:shadow-xl
                 hover:shadow-yellow-500/20"
    >
      <details
        className="absolute right-3 top-3 z-20"
        onClick={(event) => {
          if (event.target instanceof HTMLButtonElement) {
            event.currentTarget.open = false;
          }
        }}
      >
        <summary
          aria-label={`Actions for ${movie.title}`}
          title="Movie actions"
          className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full bg-black/75 text-white shadow transition hover:bg-black focus-visible:outline-2 focus-visible:outline-yellow-400 [&::-webkit-details-marker]:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-5 fill-current"
          >
            <circle cx="12" cy="5" r="1.8" />
            <circle cx="12" cy="12" r="1.8" />
            <circle cx="12" cy="19" r="1.8" />
          </svg>
        </summary>
        <div className="absolute right-0 top-full mt-2 min-w-32 overflow-hidden rounded-lg border border-zinc-700 bg-zinc-950 p-1 shadow-xl">
          <button
            type="button"
            onClick={() => onEdit(movie)}
            className="block w-full rounded-md px-3 py-2 text-left text-sm transition hover:bg-zinc-800 hover:text-yellow-400"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(movie)}
            className="block w-full rounded-md px-3 py-2 text-left text-sm text-red-300 transition hover:bg-red-950 hover:text-red-200"
          >
            Delete
          </button>
        </div>
      </details>

      {/* Movie poster */}
      <div className="relative aspect-2/3 overflow-hidden bg-zinc-800">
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
