import { useEffect, useState } from "react";
import axios from "../api/axios";

function Drive() {
  const [files, setFiles] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  /* 🔐 Redirect if not logged in */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/";
    }
  }, []);

  /* 📂 Fetch files */
  const fetchFiles = async () => {
    try {
      const res = await axios.get("/files");
      setFiles(res.data.files || []);
    } catch (err) {
      console.error("Fetch files error", err);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  /* 📤 Upload */
  const handleUpload = async () => {
    if (!file) {
      alert("Select a file first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      await axios.post("/files/upload", formData);
      setFile(null);
      fetchFiles();
    } catch (err) {
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  /* 🗑 Delete */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this file?")) return;

    try {
      await axios.delete(`/files/${id}`);
      fetchFiles();
    } catch {
      alert("Delete failed");
    }
  };

  /* 🔓 Logout */
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <h2>📁 My Drive</h2>
          <button onClick={handleLogout} style={styles.logout}>
            Logout
          </button>
        </div>

        {/* Upload box */}
        <div style={styles.uploadBox}>
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <button
            onClick={handleUpload}
            disabled={loading}
            style={styles.uploadBtn}
          >
            {loading ? "Uploading..." : "Upload"}
          </button>
        </div>

        {/* Files */}
        {files.length === 0 ? (
          <p style={{ textAlign: "center" }}>No files uploaded yet.</p>
        ) : (
          <div style={styles.fileGrid}>
            {files.map((f) => (
              <div key={f._id} style={styles.fileCard}>
                <p style={{ fontWeight: "bold" }}>{f.originalName}</p>
                <div style={styles.fileActions}>
                  <a
                    href={`http://localhost:5000/${f.path}`}
                    target="_blank"
                    rel="noreferrer"
                    style={styles.view}
                  >
                    View
                  </a>
                  <button
                    onClick={() => handleDelete(f._id)}
                    style={styles.delete}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* 🎨 Styles */
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "#fff",
    width: "700px",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  logout: {
    background: "#e74c3c",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  uploadBox: {
    border: "2px dashed #ccc",
    padding: "20px",
    borderRadius: "8px",
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    marginBottom: "25px",
  },
  uploadBtn: {
    background: "#667eea",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  fileGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "15px",
  },
  fileCard: {
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "8px",
    background: "#fafafa",
  },
  fileActions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },
  view: {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "bold",
  },
  delete: {
    background: "transparent",
    border: "none",
    color: "#e74c3c",
    cursor: "pointer",
  },
};

export default Drive;
