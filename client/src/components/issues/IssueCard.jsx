import Badge from "../common/Badge";
import { Link } from "react-router-dom";

export default function IssueCard({ issue }) {
  return (
    <div style={{ border: "1px solid gray", padding: 10, marginBottom: 10 }}>
      <h3>{issue.title}</h3>
      <Badge status={issue.status} />
      <p>Priority: {issue.priority}</p>
      <Link to={`/issues/${issue._id}`}>View</Link>
    </div>
  );
}
