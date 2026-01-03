export default function MessageList({ messages }) {
  return (
    <div>
      {messages.map((m) => (
        <p key={m._id}>
          <b>{m.sender}:</b> {m.text}
        </p>
      ))}
    </div>
  );
}
