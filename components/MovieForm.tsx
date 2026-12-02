"use client";

import { useState, type FormEvent } from "react";
import type { Movie } from "./MovieCard";

export type MovieInput = Omit<Movie, "id">;

interface MovieFormProps {
  movie: Movie | null;
  isSaving: boolean;
  errorMessage: string;
  onSave: (movie: MovieInput) => Promise<boolean>;
  onCancel: () => void;
}

export default function MovieForm({
  movie,
  isSaving,
  errorMessage,
  onSave,
  onCancel,
}: MovieFormProps) {
  const [title, setTitle] = useState(movie?.title ?? "");
  const [releaseYear, setReleaseYear] = useState(
    movie?.release_year?.toString() ?? "",
  );
  const [posterUrl, setPosterUrl] = useState(movie?.poster_url ?? "");
  const [rating, setRating] = useState(movie?.rating?.toString() ?? "");
  const [actors, setActors] = useState(movie?.actors?.join(", ") ?? "");
  const [genre, setGenre] = useState(movie?.genre ?? "");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const saved = await onSave({
      title: title.trim(),
      release_year: releaseYear ? Number(releaseYear) : null,
      poster_url: posterUrl.trim() || null,
      rating: rating ? Number(rating) : null,
      actors: actors.trim()
        ? actors
            .split(",")
            .map((actor) => actor.trim())
            .filter(Boolean)
        : null,
      genre: genre.trim() || null,
    });

    if (saved) onCancel();
  }

  const inputClassName =
    "mt-1 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-white outline-none focus:border-yellow-400";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSaving) onCancel();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="movie-form-title"
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl"
      >
        <h2 id="movie-form-title" className="mb-5 text-2xl font-bold">
          {movie ? "Edit movie" : "Add a movie"}
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <label className="sm:col-span-2">
            <span className="text-sm text-gray-300">Title *</span>
            <input
              required
              maxLength={200}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className={inputClassName}
            />
          </label>

          <label>
            <span className="text-sm text-gray-300">Release year *</span>
            <input
              type="number"
              min="1888"
              max="2200"
              value={releaseYear}
              onChange={(event) => setReleaseYear(event.target.value)}
              className={inputClassName}
            />
          </label>

          <label>
            <span className="text-sm text-gray-300">Rating (0–10)</span>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={rating}
              onChange={(event) => setRating(event.target.value)}
              className={inputClassName}
            />
          </label>

          <label className="sm:col-span-2">
            <span className="text-sm text-gray-300">Poster URL</span>
            <input
              type="url"
              value={posterUrl}
              onChange={(event) => setPosterUrl(event.target.value)}
              className={inputClassName}
            />
          </label>

          <label>
            <span className="text-sm text-gray-300">Genre</span>
            <input
              value={genre}
              onChange={(event) => setGenre(event.target.value)}
              className={inputClassName}
            />
          </label>

          <label>
            <span className="text-sm text-gray-300">
              Actors (comma-separated) *
            </span>
            <input
              value={actors}
              onChange={(event) => setActors(event.target.value)}
              className={inputClassName}
            />
          </label>

          {errorMessage && (
            <p role="alert" className="text-sm text-red-400 sm:col-span-2">
              {errorMessage}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2 sm:col-span-2">
            <button
              type="button"
              onClick={onCancel}
              disabled={isSaving}
              className="rounded-md border border-zinc-700 px-4 py-2 transition hover:border-zinc-500 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-md bg-yellow-400 px-4 py-2 font-semibold text-black transition hover:bg-yellow-300 disabled:opacity-50"
            >
              {isSaving ? "Saving…" : movie ? "Save changes" : "Add movie"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
