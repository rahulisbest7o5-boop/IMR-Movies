"use client";

import { useEffect, useState } from "react";
import type { Movie } from "../components/MovieCard";
import MovieGrid from "../components/MovieGrid";
import SearchBar from "../components/SearchBar";
import { getSupabaseClient } from "../utils/client";

export default function Home() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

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

  const query = search.trim().toLowerCase();
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(query),
  );

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <section className="bg-gradient-to-br from-zinc-950 via-zinc-900 to-yellow-950 px-6 py-24 text-center">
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

          <div className="md:justify-self-end">
            <SearchBar search={search} onSearchChange={setSearch} />
          </div>
        </div>

        {loading && <p role="status">Loading movies…</p>}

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
            <MovieGrid movies={filteredMovies} />
          </>
        )}
      </section>
    </main>
  );
}
