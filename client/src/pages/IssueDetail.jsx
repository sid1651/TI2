import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getIssues } from "../api/issue.api";
import { getMessages } from "../api/message.api";
import { getAuditLogs } from "../api/audit.api";

import IssueStatusActions from "../components/issues/IssueStatusActions";
import MessageList from "../components/messages/MessageList";
import MessageInput from "../components/messages/MessageInput";
import AuditTimeline from "../components/audit/AuditTimeline";

export default function IssueDetail() {
  const { id } = useParams();
  const [issue, setIssue] = useState(null);
  const [messages, setMessages] = useState([]);
  const [logs, setLogs] = useState([]);

  const load = async () => {
    const issues = await getIssues();
    setIssue(issues.data.find((i) => i._id === id));
    setMessages((await getMessages(id)).data);
    setLogs((await getAuditLogs(id)).data);
  };

  useEffect(() => {
    load();
  }, []);

  if (!issue) return <p className="loading-text">Loading issue...</p>;

  return (
    <div className="issue-detail-container">
      {/* Header */}
      <div className="issue-header">
        <h2 className="issue-title">{issue.title}</h2>
        <p className="issue-status">Status: {issue.status}</p>
      </div>

      {/* Status Actions */}
      <div className="issue-actions">
        <IssueStatusActions issue={issue} refresh={load} />
      </div>

      {/* Messages */}
      <section className="issue-section">
        <h3 className="section-title">Messages</h3>
        <div className="message-box">
          <MessageList messages={messages} />
        </div>
        <MessageInput issueId={id} refresh={load} />
      </section>

      {/* Audit */}
      <section className="issue-section">
        <h3 className="section-title">Audit Trail</h3>
        <div className="audit-box">
          <AuditTimeline logs={logs} />
        </div>
      </section>
    </div>
  );
}
