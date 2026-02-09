import { useState } from "react";
import axios from "axios";

const API = "http://localhost:3000";

export default function App() {
  const [email, setEmail] = useState("admin@test.com");
  const [password, setPassword] = useState("admin123");
  const [token, setToken] = useState("");
  const [me, setMe] = useState(null);
  const [error, setError] = useState("");

  const login = async (e) => {
    e.preventDefault();
    setError("");
    setMe(null);

    try {
      const res = await axios.post(`${API}/auth/login`, { email, password });
      setToken(res.data.access_token);

      const meRes = await axios.get(`${API}/auth/me`, {
        headers: { Authorization: `Bearer ${res.data.access_token}` },
      });
      setMe(meRes.data);
    } catch (err) {
      setError(err?.response?.data?.message || err.message);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 16 }}>
      <div style={{ width: "100%", maxWidth: 420, border: "1px solid #ddd", borderRadius: 12, padding: 16 }}>
        <h2 style={{ marginTop: 0 }}>Login</h2>

        <form onSubmit={login} style={{ display: "grid", gap: 10 }}>
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
          />
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
          />
          <button style={{ padding: 10, borderRadius: 8, border: "1px solid #ccc", cursor: "pointer" }}>
            Sign in
          </button>
        </form>

        {error && <p style={{ marginTop: 12, color: "crimson" }}>❌ {String(error)}</p>}

        {token && (
          <p style={{ marginTop: 12, wordBreak: "break-all", fontSize: 12 }}>
            ✅ Token saved: {token.slice(0, 25)}...
          </p>
        )}

        {me && (
          <div style={{ marginTop: 12, padding: 10, borderRadius: 8, background: "#f7f7f7" }}>
            <div><b>ID:</b> {me.id}</div>
            <div><b>Email:</b> {me.email}</div>
            <div><b>Name:</b> {me.name}</div>
          </div>
        )}

        <p style={{ marginTop: 12, fontSize: 12, color: "#666" }}>
          Note: backend must be running on <code>localhost:3000</code>
        </p>
      </div>
    </div>
  );
}
