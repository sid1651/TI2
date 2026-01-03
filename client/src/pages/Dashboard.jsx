import IssueCard from "../components/issues/IssueCard";
import CreateIssueForm from "../components/issues/CreateIssueForm";
import useIssues from "../hooks/useIssues";

export default function Dashboard() {
  const { issues, loading, refreshIssues } = useIssues();

  if (loading) return <p className="loading-text">Loading...</p>;

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Issue Dashboard</h1>

      <div className="create-issue-section">
        <CreateIssueForm refresh={refreshIssues} />
      </div>

      <div className="issue-list">
        {issues.map((i) => (
          <IssueCard key={i._id} issue={i} />
        ))}
      </div>
    </div>
  );
}
