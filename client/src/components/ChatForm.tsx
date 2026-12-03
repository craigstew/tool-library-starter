import { useState } from "react";

type ChatFormProps = {
  onSend: (question: string) => void;
  loading: boolean;
};

export function ChatForm({ onSend, loading }: ChatFormProps) {
  const [question, setQuestion] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!question.trim() || loading) return;

    onSend(question);
    setQuestion("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask something..."
        disabled={loading}
      />

      <button type="submit" disabled={loading || !question.trim()}>
        Send
      </button>
    </form>
  );
}
