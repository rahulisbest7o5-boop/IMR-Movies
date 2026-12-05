"use client";

import { useEffect, useState } from "react";
import type { Movie } from "../components/MovieCard";
import MovieForm, { type MovieInput } from "../components/MovieForm";
import MovieGrid from "../components/MovieGrid";
import SearchBar from "../components/SearchBar";
import { getSupabaseClient } from "../utils/client";

const movieFields =
  "id, title, release_year, poster_url, rating, actors, genre";

export default function Home() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [mutationError, setMutationError] = useState("");
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [isAddingMovie, setIsAddingMovie] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingMovieId, setDeletingMovieId] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadMovies() {
      try {
        const supabase = getSupabaseClient();

        const { data, error } = await supabase
          .from("movies")
          .select("id, title, release_year, poster_url, rating, actors, genre")
          .order("id")
          .abortSignal(controller.signal);

        if (controller.signal.aborted) return;
        if (error) throw new Error(error.message);

        setMovies(data ?? []);
      } catch (error) {
        if (!controller.signal.aborted) {
          setErrorMessage(
            error instanceof Error ? error.message : "Try refreshing the page.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadMovies();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    function openAddMovie() {
      setMutationError("");
      setEditingMovie(null);
      setIsAddingMovie(true);
    }

    window.addEventListener("imr:open-add-movie", openAddMovie);

    if (new URLSearchParams(window.location.search).get("addMovie") === "1") {
      openAddMovie();
      window.history.replaceState(null, "", "/#movies");
    }

    return () => window.removeEventListener("imr:open-add-movie", openAddMovie);
  }, []);

  useEffect(() => {
    function openAddMovie() {
      setMutationError("");
      setEditingMovie(null);
      setIsAddingMovie(true);
    }

    window.addEventListener("imr:open-add-movie", openAddMovie);

    if (new URLSearchParams(window.location.search).get("addMovie") === "1") {
      openAddMovie();
      window.history.replaceState(null, "", "/#movies");
    }

    return () => window.removeEventListener("imr:open-add-movie", openAddMovie);
  }, []);

  const query = search.trim().toLowerCase();
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(query),
  );

  async function saveMovie(input: MovieInput): Promise<boolean> {
    setIsSaving(true);
    setMutationError("");

    try {
      const supabase = getSupabaseClient();
      if (editingMovie) {
        const { data, error } = await supabase
          .from("movies")
          .update(input)
          .eq("id", editingMovie.id)
          .select(movieFields)
          .single();

        if (error) throw new Error(error.message);
        setMovies((current) =>
          current.map((movie) => (movie.id === data.id ? data : movie)),
        );
      } else {
        const { data, error } = await supabase
          .from("movies")
          .insert(input)
          .select(movieFields)
          .single();

        if (error) throw new Error(error.message);
        setMovies((current) => [...current, data].sort((a, b) => a.id - b.id));
      }

      return true;
    } catch (error) {
      setMutationError(
        error instanceof Error ? error.message : "Could not save this movie.",
      );
      return false;
    } finally {
      setIsSaving(false);
    }
  }

  async function deleteMovie(movie: Movie) {
    if (!window.confirm(`Delete "${movie.title}"? This cannot be undone.`)) {
      return;
    }

    setDeletingMovieId(movie.id);
    setMutationError("");

    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase
        .from("movies")
        .delete()
        .eq("id", movie.id)
        .select("id")
        .maybeSingle();

      if (error) throw new Error(error.message);
      if (!data) {
        throw new Error("Movie was not found or could not be deleted.");
      }

      setMovies((current) => current.filter((item) => item.id !== movie.id));
    } catch (error) {
      setMutationError(
        error instanceof Error ? error.message : "Could not delete this movie.",
      );
    } finally {
      setDeletingMovieId(null);
    }
  }

  function openEditor(movie: Movie) {
    setMutationError("");
    setEditingMovie(movie);
    setIsAddingMovie(false);
  }

  function closeForm() {
    setEditingMovie(null);
    setIsAddingMovie(false);
    setMutationError("");
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <section className="bg-linear-to-br from-zinc-950 via-zinc-900 to-yellow-950 px-6 py-24 text-center">
        <h1 className="mb-6 text-4xl font-bold md:text-6xl">
          Welcome to <span className="text-yellow-400">IMR</span>
        </h1>

        <p className="mx-auto mb-8 max-w-3xl text-lg text-gray-400">
          Explore movies and find your next favorite.
        </p>

        <a
          href="#movies"
          className="inline-block rounded-lg bg-yellow-400 px-8 py-4 font-bold text-black transition hover:scale-105 hover:bg-yellow-300"
        >
          Explore Movies
        </a>
      </section>

      <section
        id="movies"
        className="mx-auto max-w-[1600px] scroll-mt-20 px-6 py-14"
      >
        <div className="mb-8 grid gap-5 md:grid-cols-2 md:items-center">
          <h2 className="text-3xl font-bold">
            {query ? "Search Results" : "Movies"}
          </h2>

          <div className="flex flex-col gap-3 sm:flex-row md:justify-self-end">
            <SearchBar search={search} onSearchChange={setSearch} />
          </div>
        </div>

        {loading && <p role="status">Loading movies…</p>}

        {mutationError && !editingMovie && !isAddingMovie && (
          <p role="alert" className="mb-5 text-red-400">
            {mutationError}
          </p>
        )}

        {errorMessage && (
          <p role="alert" className="text-red-400">
            Could not load movies. {errorMessage}
          </p>
        )}

        {!loading && !errorMessage && (
          <>
            <p className="mb-6 text-sm text-gray-400">
              {filteredMovies.length}{" "}
              {filteredMovies.length === 1 ? "movie" : "movies"} found
            </p>
            <MovieGrid
              movies={filteredMovies}
              onEdit={openEditor}
              onDelete={deleteMovie}
            />
          </>
        )}
      </section>

      {(isAddingMovie || editingMovie) && (
        <MovieForm
          key={editingMovie?.id ?? "new"}
          movie={editingMovie}
          isSaving={isSaving}
          errorMessage={mutationError}
          onSave={saveMovie}
          onCancel={closeForm}
        />
      )}

      {deletingMovieId !== null && (
        <p role="status" className="sr-only">
          Deleting movie {deletingMovieId}
        </p>
      )}
    </main>
  );
}
