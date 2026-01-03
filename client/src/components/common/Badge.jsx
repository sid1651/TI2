export default function Badge({ status }) {
  return (
    <span style={{ padding: "4px 8px", border: "1px solid black" }}>
      {status}
    </span>
  );
}
