import { useEffect, useState } from "react";
import { getMessages } from "../api/message.api";

export default function useMessages(issueId) {
  const [messages, setMessages] = useState([]);

  const fetchMessages = async () => {
    const res = await getMessages(issueId);
    setMessages(res.data);
  };

  useEffect(() => {
    if (issueId) fetchMessages();
  }, [issueId]);

  return {
    messages,
    refreshMessages: fetchMessages,
  };
}
