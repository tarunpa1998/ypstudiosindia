import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Portfolio Image Schema
export const portfolioImages = pgTable("portfolio_images", {
  id: varchar("id").primaryKey(),
  coupleName: text("couple_name").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(), // "bride", "groom", "both"
  weddingDate: text("wedding_date"),
  isCover: text("is_cover").notNull().default("false"), // "true" or "false"
});

export const insertPortfolioImageSchema = createInsertSchema(portfolioImages).omit({ id: true });
export type InsertPortfolioImage = z.infer<typeof insertPortfolioImageSchema>;
export type PortfolioImage = typeof portfolioImages.$inferSelect;

// Team Member Schema
export const teamMembers = pgTable("team_members", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  bio: text("bio").notNull(),
  imageUrl: text("image_url").notNull(),
  order: text("order").notNull().default("0"),
});

export const insertTeamMemberSchema = createInsertSchema(teamMembers).omit({ id: true });
export type InsertTeamMember = z.infer<typeof insertTeamMemberSchema>;
export type TeamMember = typeof teamMembers.$inferSelect;

// Testimonial Schema
export const testimonials = pgTable("testimonials", {
  id: varchar("id").primaryKey(),
  clientName: text("client_name").notNull(),
  clientImage: text("client_image"),
  quote: text("quote").notNull(),
  rating: text("rating").notNull().default("5"),
  weddingDate: text("wedding_date"),
});

export const insertTestimonialSchema = createInsertSchema(testimonials).omit({ id: true });
export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;
export type Testimonial = typeof testimonials.$inferSelect;

// Contact Form Schema
export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  message: text("message").notNull(),
  weddingDate: text("wedding_date"),
  createdAt: text("created_at").notNull(),
});

export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({ 
  id: true, 
  createdAt: true 
}).extend({
  email: z.string().email("Please enter a valid email address"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;

// Chatbot FAQ type (no database storage needed)
export type ChatMessage = {
  id: string;
  question: string;
  answer: string;
  category?: string;
};
