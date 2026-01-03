export default function Button({ children, ...props }) {
  return (
    <button
      style={{ padding: "6px 12px", marginRight: "8px" }}
      {...props}
    >
      {children}
    </button>
  );
}
