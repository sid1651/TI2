import { formatDate } from "../../utils/formatDate";

export default function AuditTimeline({ logs }) {
  return (
    <ul>
      {logs.map((log) => (
        <li key={log._id}>
          {log.fromState} → {log.toState} ({formatDate(log.createdAt)})
        </li>
      ))}
    </ul>
  );
}
