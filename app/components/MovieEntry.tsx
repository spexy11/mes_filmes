import type { ReactNode } from "react";

type movieEntryProps = {
  title: string;
  director: string;
  review: string;
  children?: ReactNode;
};

export default function MovieEntry({
  title,
  director,
  review,
  children,
}: movieEntryProps) {
  return (
    <article className="rounded-lg border border-slate-300 bg-slate-100 p-4 dark:border-slate-700 dark:bg-slate-800">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="text-slate-600 dark:text-slate-300">{director}</p>
      <p className="mt-2 line-clamp-3">{review}</p>
      {children}
    </article>
  );
}
