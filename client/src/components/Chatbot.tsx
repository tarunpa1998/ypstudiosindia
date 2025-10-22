import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import type { ChatMessage as FAQ } from "@shared/schema";

type ChatMessage = {
  id: string;
  type: "bot" | "user";
  text: string;
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      type: "bot",
      text: "Hello! Welcome to YP Studios. How can I help you today? Click on any question below:",
    },
  ]);
  const [showQuestions, setShowQuestions] = useState(true);

  const { data: faqResponse } = useQuery<{ success: boolean; faq: FAQ[] }>({
    queryKey: ["/api/chatbot/faq"],
  });

  const FAQ_DATA = faqResponse?.faq || [];

  const handleQuestionClick = (question: string, answer: string) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), type: "user", text: question },
      { id: (Date.now() + 1).toString(), type: "bot", text: answer },
    ]);
    setShowQuestions(false);
    setTimeout(() => setShowQuestions(true), 500);
  };

  const handleReset = () => {
    setMessages([
      {
        id: "welcome",
        type: "bot",
        text: "Hello! Welcome to YP Studios. How can I help you today? Click on any question below:",
      },
    ]);
    setShowQuestions(true);
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed bottom-8 right-8 z-50"
          >
            <Button
              size="icon"
              onClick={() => setIsOpen(true)}
              data-testid="button-chatbot-open"
              className="h-14 w-14 rounded-full shadow-2xl bg-primary text-primary-foreground"
            >
              <MessageCircle className="h-6 w-6" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-8 right-8 z-50 w-[90vw] md:w-96 h-[600px] max-h-[80vh]"
          >
            <Card className="flex flex-col h-full overflow-hidden shadow-2xl border-2">
              {/* Header */}
              <div className="flex items-center justify-between p-4 bg-primary text-primary-foreground border-b">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">YP Studios Chat</h3>
                    <p className="text-xs opacity-90">Usually replies instantly</p>
                  </div>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setIsOpen(false)}
                  data-testid="button-chatbot-close"
                  className="text-primary-foreground no-default-hover-elevate no-default-active-elevate"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-accent/20" data-testid="chatbot-messages">
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                    data-testid={`message-${message.type}-${index}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                        message.type === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-card border border-card-border text-card-foreground"
                      }`}
                      data-testid={`message-content-${message.id}`}
                    >
                      <p className="text-sm leading-relaxed" data-testid={`message-text-${message.id}`}>{message.text}</p>
                    </div>
                  </motion.div>
                ))}

                {/* FAQ Questions */}
                {showQuestions && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-2 pt-2"
                    data-testid="faq-questions-list"
                  >
                    {FAQ_DATA.map((faq) => (
                      <Button
                        key={faq.id}
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuestionClick(faq.question, faq.answer)}
                        data-testid={`button-faq-${faq.id}`}
                        className="w-full justify-start text-left h-auto py-3 px-4 whitespace-normal"
                      >
                        <span className="text-xs" data-testid={`faq-question-${faq.id}`}>{faq.question}</span>
                      </Button>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 border-t bg-card">
                <div className="flex gap-2 items-center">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleReset}
                    data-testid="button-chatbot-reset"
                    className="flex-shrink-0"
                  >
                    Reset
                  </Button>
                  <div className="flex-1 text-xs text-muted-foreground">
                    Click a question to see the answer
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
