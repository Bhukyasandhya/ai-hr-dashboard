const Settings = () => {
  return (
    <div>
      <h1>Settings</h1>
      <p>Update system preferences</p>

      <div style={{ marginTop: "30px", width: "400px" }}>
        <label>Company Name</label>
        <input type="text" placeholder="AI HR Pvt Ltd" style={inputStyle} />

        <label>Admin Email</label>
        <input type="email" placeholder="admin@aihr.com" style={inputStyle} />

        <button style={buttonStyle}>Save Settings</button>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "8px",
  marginBottom: "15px",
  border: "1px solid #ccc",
  borderRadius: "6px",
};

const buttonStyle = {
  padding: "12px 20px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default Settings;
