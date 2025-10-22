import type { ChatMessage } from "@shared/schema";

export const chatbotFAQData: ChatMessage[] = [
  {
    id: "1",
    question: "What packages do you offer?",
    answer: "We offer comprehensive wedding photography packages including pre-wedding shoots, full day coverage, candid photography, traditional shots, and albums. Contact us for customized packages tailored to your needs.",
    category: "packages",
  },
  {
    id: "2",
    question: "How far in advance should I book?",
    answer: "We recommend booking at least 6-8 months in advance to ensure availability for your wedding date, especially during peak wedding season (October to March).",
    category: "booking",
  },
  {
    id: "3",
    question: "Do you travel for destination weddings?",
    answer: "Yes! We love destination weddings and have covered weddings across India and internationally. Travel and accommodation costs are discussed as part of the package.",
    category: "travel",
  },
  {
    id: "4",
    question: "When will we receive our photos?",
    answer: "You'll receive edited highlights within 2 weeks and the complete edited collection within 6-8 weeks after your wedding. We deliver all photos via a secure online gallery.",
    category: "delivery",
  },
  {
    id: "5",
    question: "Can we request specific shots?",
    answer: "Absolutely! We encourage you to share your shot list and any special moments you want captured. We'll work with you to ensure all your important memories are documented.",
    category: "customization",
  },
  {
    id: "6",
    question: "Do you provide videography?",
    answer: "Yes, we offer professional videography services including cinematic highlights, full ceremony coverage, and drone footage. These can be added to any photography package.",
    category: "services",
  },
];
