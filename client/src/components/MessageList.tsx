import type { Message } from "../types";

type MessageListProps = {
  messages: Message[];
  loading: boolean;
};

export function MessageList({ messages, loading }: MessageListProps) {
  return (
    <div>
      {messages.map((message) => (
        <div key={message.id}>
          <strong>{message.role === "user" ? "You" : "Assistant"}:</strong>

          <p>{message.content}</p>
        </div>
      ))}

      {loading && <p>Assistant is thinking...</p>}
    </div>
  );
}
