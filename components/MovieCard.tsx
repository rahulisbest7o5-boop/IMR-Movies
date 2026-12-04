"use client";

import { useAuth } from "../context/AuthContext";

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

export default function MovieCard({
  movie,
  onEdit,
  onDelete,
}: MovieCardProps) {

  // Check authentication and admin permissions.
  const { isAdmin, loading } = useAuth();

  return (
    <div
      className="group relative overflow-hidden
                 rounded-xl border border-zinc-800 bg-zinc-900
                 transition-all duration-300 ease-out
                 hover:z-10 hover:-translate-y-2 hover:scale-105
                 hover:border-yellow-400 hover:shadow-xl
                 hover:shadow-yellow-500/20"
    >

      {/* Admin-only movie actions */}
      {!loading && isAdmin && (
        <details
          className="absolute right-3 top-3 z-20"
          onClick={(event) => {
            if (
              event.target instanceof Element &&
              event.target.closest("button")
            ) {
              event.currentTarget.open = false;
            }
          }}
        >
          <summary
            aria-label={`Actions for ${movie.title}`}
            title="Movie actions"
            className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full bg-black/50 text-white shadow-lg ring-2 ring-white/20 backdrop-blur-sm transition hover:bg-black/75 hover:text-yellow-300 focus-visible:outline-2 focus-visible:outline-yellow-400 [&::-webkit-details-marker]:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-5 fill-current"
            >
              <circle cx="5" cy="12" r="1.8" />
              <circle cx="12" cy="12" r="1.8" />
              <circle cx="19" cy="12" r="1.8" />
            </svg>
          </summary>

          <div className="absolute right-0 top-full mt-2 w-max overflow-hidden rounded-xl border border-white/10 bg-zinc-950/95 p-2 shadow-2xl shadow-black/50 ring-1 ring-black/30 backdrop-blur-md">

            {/* Edit Movie */}
            <button
              type="button"
              onClick={() => onEdit(movie)}
              className="flex w-full items-center gap-3 rounded-lg pl-3.5 pr-6 py-2.5 text-left text-[15px] leading-5 text-zinc-200 transition-colors hover:bg-zinc-800 hover:text-yellow-300 focus-visible:outline-2 focus-visible:outline-yellow-400"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="size-4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m13.5 3.5 3 3M4 16l3.5-.8L16 6.7a2.1 2.1 0 0 0-3-3L4.5 12.2 4 16Z"
                />
              </svg>

              <span>Edit</span>
            </button>

            {/* Delete Movie */}
            <button
              type="button"
              onClick={() => onDelete(movie)}
              className="flex w-full items-center gap-3 rounded-lg pl-3.5 pr-6 py-2.5 text-left text-[15px] leading-5 text-red-300 transition-colors hover:bg-red-950/70 hover:text-red-200 focus-visible:outline-2 focus-visible:outline-red-400"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="size-4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h12M8 6V4h4v2m2 0-.7 10H6.7L6 6m2.5 3v4m3-4v4"
                />
              </svg>

              <span>Delete</span>
            </button>
          </div>
        </details>
      )}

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
          {[movie.release_year, movie.genre]
            .filter(Boolean)
            .join(" · ")}
        </p>

        {movie.actors && movie.actors.length > 0 && (
          <p className="mt-2 text-sm text-gray-300">
            Cast: {movie.actors.join(", ")}
          </p>
        )}

        {movie.rating !== null && (
          <div className="mt-3 flex items-center gap-2">
            <span
              className="text-yellow-400"
              aria-hidden="true"
            >
              ★
            </span>

            <span className="text-sm text-gray-300">
              {movie.rating}/10
            </span>
          </div>
        )}
      </div>
    </div>
  );
}