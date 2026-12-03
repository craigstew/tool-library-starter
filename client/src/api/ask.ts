import { apiPost } from "./client";

export async function askQuestion(question: string) {
  const response = await apiPost<{ answer: string }>("/api/ask", { question });

  return response;
}
