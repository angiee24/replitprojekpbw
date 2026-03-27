import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const visitorsTable = pgTable("visitors", {
  id: serial("id").primaryKey(),
  page: text("page").notNull(),
  visitedAt: timestamp("visited_at").defaultNow().notNull(),
});

export type Visitor = typeof visitorsTable.$inferSelect;
