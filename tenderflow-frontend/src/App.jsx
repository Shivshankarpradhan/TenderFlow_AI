import { useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/rfps";
const RFP_ID = "694021c12b4ab9d6b75a9484"; // your RFP ID

function App() {
  const [output, setOutput] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("Idle");

  const scanRFP = async () => {
    setLoading(true);
    setStatus("Scanning RFPs...");
    const res = await axios.get(`${API_BASE}/scan`);
    setOutput(res.data);
    setStatus("RFP Scanned");
    setLoading(false);
  };

  const runFullProcess = async () => {
    setLoading(true);
    setStatus("Running Agentic Flow...");
    const res = await axios.get(`${API_BASE}/${RFP_ID}/run`);
    setOutput(res.data);
    setStatus("Bid Ready");
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>TenderFlow AI</h1>
      <p style={styles.subtitle}>
        Agentic AI Prototype for Automated B2B RFP Responses
      </p>

      <div style={styles.card}>
        <div style={styles.buttonRow}>
          <button style={styles.scanBtn} onClick={scanRFP}>
            Scan RFP
          </button>
          <button style={styles.runBtn} onClick={runFullProcess}>
            Run Full Agentic Flow
          </button>
        </div>

        <p style={styles.status}>
          <strong>Status:</strong> {status}
        </p>

        {loading && <p>Processing...</p>}

        {output && (
          <div style={styles.outputBox}>
            <h3>Agent Output</h3>
            <pre>{JSON.stringify(output, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    background: "#f5f7fa",
    minHeight: "100vh"
  },
  title: {
    marginBottom: "5px"
  },
  subtitle: {
    color: "#555",
    marginBottom: "30px"
  },
  card: {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "8px",
    maxWidth: "900px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  buttonRow: {
    marginBottom: "20px"
  },
  scanBtn: {
    padding: "10px 16px",
    marginRight: "10px",
    background: "#1976d2",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  },
  runBtn: {
    padding: "10px 16px",
    background: "#2e7d32",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  },
  status: {
    marginBottom: "15px",
    color: "#333"
  },
  outputBox: {
    background: "#f0f0f0",
    padding: "15px",
    borderRadius: "6px",
    maxHeight: "400px",
    overflow: "auto"
  }
};

export default App;
