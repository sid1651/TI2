import { useState } from "react";
import { addMessage } from "../../api/message.api";

export default function MessageInput({ issueId, refresh }) {
  const [text, setText] = useState("");

  const send = async () => {
    await addMessage({ issueId, sender: "admin", text });
    setText("");
    refresh();
  };

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={send}>Send</button>
    </div>
  );
}
