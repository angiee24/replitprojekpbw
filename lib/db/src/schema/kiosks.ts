import { pgTable, serial, text, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const kiosksTable = pgTable("kiosks", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  businessType: text("business_type").notNull(),
  location: text("location").notNull(),
  description: text("description"),
  contactPhone: text("contact_phone"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertKioskSchema = createInsertSchema(kiosksTable).omit({ id: true, createdAt: true });
export type InsertKiosk = z.infer<typeof insertKioskSchema>;
export type Kiosk = typeof kiosksTable.$inferSelect;
