import { useState } from "react";
import { createIssue } from "../../api/issue.api";

export default function CreateIssueForm({ refresh }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("MEDIUM");

  const submit = async () => {
    await createIssue({ title, description, priority });
    setTitle("");
    setDescription("");
    refresh();
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <h3>Create Issue</h3>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option>LOW</option>
        <option>MEDIUM</option>
        <option>HIGH</option>
      </select>

      <br />
      <button onClick={submit}>Create</button>
    </div>
  );
}
