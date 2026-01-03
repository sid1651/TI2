import Button from "../common/Button";
import { ISSUE_TRANSITIONS } from "../../utils/issueTransitions";
import { updateIssueStatus } from "../../api/issue.api";

export default function IssueStatusActions({ issue, refresh }) {
  const actions = ISSUE_TRANSITIONS[issue.status];

  const handleAction = async (nextStatus) => {
    await updateIssueStatus(issue._id, {
      nextStatus,
      actionBy: "admin",
    });
    refresh();
  };

  return (
    <div>
      {actions.map((state) => (
        <Button key={state} onClick={() => handleAction(state)}>
          {state}
        </Button>
      ))}
    </div>
  );
}
