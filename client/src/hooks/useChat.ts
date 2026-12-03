import { useState } from "react";
import { askQuestion } from "../api/ask";
import type { Message } from "../types";

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(question: string) {
    const trimmedQuestion = question.trim();

    // Prevent empty messages
    if (!trimmedQuestion) return;

    // Prevent sending while another request is running
    if (loading) return;

    setLoading(true);
    setError("");

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: trimmedQuestion,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await askQuestion(trimmedQuestion);

      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content: response.answer,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";

      setError(errorMessage);

      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content: `Error: ${errorMessage}`,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } finally {
      setLoading(false);
    }
  }

  return {
    messages,
    loading,
    error,
    sendMessage,
  };
}
