import { 
  type ContactSubmission, 
  type InsertContactSubmission,
  type PortfolioImage,
  type TeamMember,
  type Testimonial,
  type ChatMessage,
} from "@shared/schema";
import { randomUUID } from "crypto";
import { portfolioData } from "./data/portfolio";
import { teamData } from "./data/team";
import { testimonialsData } from "./data/testimonials";
import { chatbotFAQData } from "./data/chatbot";

export interface IStorage {
  // Contact submissions
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
  getContactSubmission(id: string): Promise<ContactSubmission | undefined>;
  
  // Portfolio
  getPortfolioImages(): Promise<PortfolioImage[]>;
  getPortfolioImagesByCouple(coupleName: string): Promise<PortfolioImage[]>;
  getPortfolioImagesByCategory(category: string): Promise<PortfolioImage[]>;
  
  // Team
  getTeamMembers(): Promise<TeamMember[]>;
  
  // Testimonials
  getTestimonials(): Promise<Testimonial[]>;
  
  // Chatbot FAQ
  getChatbotFAQ(): Promise<ChatMessage[]>;
}

export class MemStorage implements IStorage {
  private contactSubmissions: Map<string, ContactSubmission>;
  private portfolioImages: PortfolioImage[];
  private teamMembers: TeamMember[];
  private testimonials: Testimonial[];
  private chatbotFAQ: ChatMessage[];

  constructor() {
    this.contactSubmissions = new Map();
    this.portfolioImages = portfolioData;
    this.teamMembers = teamData;
    this.testimonials = testimonialsData;
    this.chatbotFAQ = chatbotFAQData;
  }

  // Contact Submissions
  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const createdAt = new Date().toISOString();
    const submission: ContactSubmission = { 
      ...insertSubmission, 
      id, 
      createdAt 
    };
    this.contactSubmissions.set(id, submission);
    return submission;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }

  async getContactSubmission(id: string): Promise<ContactSubmission | undefined> {
    return this.contactSubmissions.get(id);
  }

  // Portfolio
  async getPortfolioImages(): Promise<PortfolioImage[]> {
    return this.portfolioImages;
  }

  async getPortfolioImagesByCouple(coupleName: string): Promise<PortfolioImage[]> {
    return this.portfolioImages.filter((img) => img.coupleName === coupleName);
  }

  async getPortfolioImagesByCategory(category: string): Promise<PortfolioImage[]> {
    return this.portfolioImages.filter(
      (img) => img.category === category || img.category === "both"
    );
  }

  // Team
  async getTeamMembers(): Promise<TeamMember[]> {
    return this.teamMembers.sort((a, b) => parseInt(a.order) - parseInt(b.order));
  }

  // Testimonials
  async getTestimonials(): Promise<Testimonial[]> {
    return this.testimonials;
  }

  // Chatbot FAQ
  async getChatbotFAQ(): Promise<ChatMessage[]> {
    return this.chatbotFAQ;
  }
}

export const storage = new MemStorage();
