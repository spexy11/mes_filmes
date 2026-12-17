"use server";

import { db } from "@/db";
import { TableMovies } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// Lit les 3 champs du formulaire (mêmes "name" que dans MovieForm)
function readMovieForm(form: FormData) {
  return {
    title: String(form.get("title") ?? "").trim(),
    director: String(form.get("director") ?? "").trim(),
    review: String(form.get("review") ?? "").trim(),
  };
}

// READ : tous les films, du plus récent au plus ancien
export async function getMovies() {
  return await db
    .select()
    .from(TableMovies)
    .orderBy(desc(TableMovies.createdAt));
}

// READ : un film
export async function getMovie(id: number) {
  const movies = await db
    .select()
    .from(TableMovies)
    .where(eq(TableMovies.id, id));
  return movies[0];
}

// CREATE
export async function createMovie(form: FormData) {
  const movie = readMovieForm(form);
  if (!movie.title || !movie.director || !movie.review) {
    redirect("/movies/new");
  }
  await db.insert(TableMovies).values(movie);
  revalidatePath("/");
  redirect("/");
}

// UPDATE (l'id est fixé avec .bind dans la page)
export async function updateMovie(id: number, form: FormData) {
  const movie = readMovieForm(form);
  if (movie.title && movie.director && movie.review) {
    await db.update(TableMovies).set(movie).where(eq(TableMovies.id, id));
    revalidatePath("/");
    revalidatePath(`/movies/${id}`);
  }
  redirect(`/movies/${id}`);
}

// DELETE
export async function deleteMovie(id: number) {
  await db.delete(TableMovies).where(eq(TableMovies.id, id));
  revalidatePath("/");
  redirect("/");
}
