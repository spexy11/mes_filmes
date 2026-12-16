import MovieForm from "@/app/components/MovieForm";
import { createMovie } from "@/lib/movies";

export default function NewMoviePage() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Ajouter un film</h1>
      <MovieForm action={createMovie} submitLabel="Ajouter" />
    </>
  );
}
