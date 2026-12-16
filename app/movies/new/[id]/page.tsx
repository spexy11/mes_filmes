import Button from "@/app/components/Button";
import { updateMovie, deleteMovie, getMovie } from "@/lib/movies";
import { Suspense } from "react";
import MovieForm from "@/app/components/MovieForm";
type EditTaskPageProps = {
  params: Promise<{ id: number }>;
};

export default function EditPage(props: EditTaskPageProps) {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Modifier le filme</h1>

      <Suspense fallback={<p>Chargement…</p>}>
        <EditForm params={props.params} />
      </Suspense>
    </>
  );
}
async function EditForm(props: EditTaskPageProps) {
  const id = (await props.params).id;
  const movie = await getMovie(id);
  if (!movie) {
    return <p>filme introuvable!</p>;
  }
  return (
    <>
      <MovieForm
        action={updateMovie.bind(null, movie.id)}
        movie={movie}
        submitLabel="Enregistrer"
      />
      <form
        action={deleteMovie.bind(null, movie.id)}
        className="mt-4 flex justify-center"
      >
        <Button type="submit">supprimer</Button>
      </form>
    </>
  );
}
