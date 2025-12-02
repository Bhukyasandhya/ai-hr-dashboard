function StatCard({ title, value }) {
  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        marginBottom: "15px",
        background: "#f9f9f9",
        fontSize: "18px",
      }}
    >
      <strong>{title}:</strong> {value}
    </div>
  );
}

export default StatCard;
