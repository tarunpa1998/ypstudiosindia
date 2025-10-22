import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate request body
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      
      // Create submission in storage
      const submission = await storage.createContactSubmission(validatedData);
      
      // Return success response
      res.status(201).json({
        success: true,
        message: "Thank you for contacting us! We'll get back to you within 24 hours.",
        submissionId: submission.id,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Validation error
        res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: error.errors,
        });
      } else {
        // Server error
        console.error("Error creating contact submission:", error);
        res.status(500).json({
          success: false,
          message: "Failed to submit contact form. Please try again.",
        });
      }
    }
  });

  // Get all contact submissions (admin endpoint - could add auth later)
  app.get("/api/contact/submissions", async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json({
        success: true,
        submissions,
      });
    } catch (error) {
      console.error("Error fetching contact submissions:", error);
      res.status(500).json({
        success: false,
        message: "Failed to fetch submissions",
      });
    }
  });

  // Get single contact submission by ID
  app.get("/api/contact/submissions/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const submission = await storage.getContactSubmission(id);
      
      if (!submission) {
        res.status(404).json({
          success: false,
          message: "Submission not found",
        });
        return;
      }
      
      res.json({
        success: true,
        submission,
      });
    } catch (error) {
      console.error("Error fetching contact submission:", error);
      res.status(500).json({
        success: false,
        message: "Failed to fetch submission",
      });
    }
  });

  // Portfolio endpoints
  app.get("/api/portfolio", async (req, res) => {
    try {
      const images = await storage.getPortfolioImages();
      res.json({
        success: true,
        images,
      });
    } catch (error) {
      console.error("Error fetching portfolio images:", error);
      res.status(500).json({
        success: false,
        message: "Failed to fetch portfolio images",
      });
    }
  });

  app.get("/api/portfolio/couple/:coupleName", async (req, res) => {
    try {
      const { coupleName } = req.params;
      const images = await storage.getPortfolioImagesByCouple(coupleName);
      res.json({
        success: true,
        images,
      });
    } catch (error) {
      console.error("Error fetching couple portfolio:", error);
      res.status(500).json({
        success: false,
        message: "Failed to fetch couple portfolio",
      });
    }
  });

  app.get("/api/portfolio/category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const images = await storage.getPortfolioImagesByCategory(category);
      res.json({
        success: true,
        images,
      });
    } catch (error) {
      console.error("Error fetching category portfolio:", error);
      res.status(500).json({
        success: false,
        message: "Failed to fetch category portfolio",
      });
    }
  });

  // Team members endpoint
  app.get("/api/team", async (req, res) => {
    try {
      const members = await storage.getTeamMembers();
      res.json({
        success: true,
        members,
      });
    } catch (error) {
      console.error("Error fetching team members:", error);
      res.status(500).json({
        success: false,
        message: "Failed to fetch team members",
      });
    }
  });

  // Testimonials endpoint
  app.get("/api/testimonials", async (req, res) => {
    try {
      const testimonials = await storage.getTestimonials();
      res.json({
        success: true,
        testimonials,
      });
    } catch (error) {
      console.error("Error fetching testimonials:", error);
      res.status(500).json({
        success: false,
        message: "Failed to fetch testimonials",
      });
    }
  });

  // Chatbot FAQ endpoint
  app.get("/api/chatbot/faq", async (req, res) => {
    try {
      const faq = await storage.getChatbotFAQ();
      res.json({
        success: true,
        faq,
      });
    } catch (error) {
      console.error("Error fetching chatbot FAQ:", error);
      res.status(500).json({
        success: false,
        message: "Failed to fetch FAQ",
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
