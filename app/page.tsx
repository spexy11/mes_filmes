import Button from "@/app/components/Button";
import MovieEntry from "./components/MovieEntry";
import { getMovies, deleteMovie } from "@/lib/movies";
import Link from "next/link";
import { Suspense } from "react";

async function MovieList() {
  const movies = await getMovies();

  if (movies.length === 0) {
    return <p className="mt-10 text-center">Aucun filme pour le moment.</p>;
  }

  return (
    <ul className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {movies.map((movie) => (
        <li key={movie.id}>
          <Link href={`/movies/new/${movie.id}`} className="block">
            <MovieEntry
              title={movie.title}
              director={movie.director}
              review={movie.review}
            />
          </Link>
          <form
            className="mt-3 flex justify-center"
            action={deleteMovie.bind(null, movie.id)}
          >
            <Button type="submit">supprimer</Button>
          </form>
        </li>
      ))}
    </ul>
  );
}
export default function Home() {
  return (
    <div className="p-5">
      <div className="mx-auto max-w-5xl rounded-t-xl border-2 text-center">
        <h1>Bienvenue dans notre cinema</h1>
      </div>
      <Suspense fallback={<p>Chargement...</p>}>
        <MovieList />
      </Suspense>
    </div>
  );
}
