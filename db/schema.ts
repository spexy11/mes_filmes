import { timestamp, pgTable, text, integer } from "drizzle-orm/pg-core";

export const TableMovies = pgTable("movies", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: text().notNull(),
  director: text().notNull(),
  review: text().notNull(),
  createdAt: timestamp().defaultNow().notNull(),
});
