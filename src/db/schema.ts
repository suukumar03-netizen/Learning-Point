import { pgTable, serial, text, timestamp, varchar, integer, boolean } from "drizzle-orm/pg-core";

export const schedules = pgTable("schedules", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 100 }).notNull(),
  teacher: varchar("teacher", { length: 100 }).notNull(),
  classLevel: varchar("class_level", { length: 20 }).notNull(), // "10", "11", "12"
  board: varchar("board", { length: 50 }).notNull(), // "WB", "CBSE", "ICSE"
  dayOfWeek: varchar("day_of_week", { length: 20 }).notNull(),
  startTime: varchar("start_time", { length: 10 }).notNull(),
  endTime: varchar("end_time", { length: 10 }).notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const updates = pgTable("updates", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  category: varchar("category", { length: 50 }).default("general"),
  isImportant: boolean("is_important").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const notes = pgTable("notes", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  subject: varchar("subject", { length: 100 }).notNull(),
  classLevel: varchar("class_level", { length: 20 }).notNull(),
  board: varchar("board", { length: 50 }).notNull(),
  fileName: varchar("file_name", { length: 255 }).notNull(),
  downloadUrl: text("download_url").notNull(),
  fileSize: varchar("file_size", { length: 50 }),
  downloadCount: integer("download_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const contactInquiries = pgTable("contact_inquiries", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  email: varchar("email", { length: 100 }),
  classLevel: varchar("class_level", { length: 20 }),
  board: varchar("board", { length: 50 }),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});
