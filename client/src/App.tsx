import { useChat } from "./api/hooks/useChat";
import { MessageList } from "./components/MessageList";
import { ChatForm } from "./components/ChatForm";

function App() {
  const { messages, loading, error, sendMessage } = useChat();

  return (
    <div>
      <h1>Neighbourhood Tool Library</h1>
      <p>The chat assistant gets built here on Day 4.</p>

      <MessageList messages={messages} loading={loading} />

      {error && <p role="alert">{error}</p>}

      <ChatForm onSend={sendMessage} loading={loading} />
    </div>
  );
}

export default App;
