import React, { useState } from "react";
import axios from "axios";
import "./App.css"; 
function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);
    setError(null);
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:7777/api/shorten", {
        url: url.trim(),
      });
      setResult(response.data.shortUrl);
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError("Something went wrong. Try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "50px auto", textAlign: "center" }}>
      <h1>URL Shortener</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="url"
          placeholder="Enter your long URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
          style={{ width: "80%", padding: "10px", fontSize: "16px" }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            marginLeft: "10px",
            padding: "10px 20px",
            fontSize: "16px",
          }}
        >
          {loading ? "Shortening..." : "Shorten"}
        </button>
      </form>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <p>
            Short URL:{" "}
            <a href={result} target="_blank" rel="noopener noreferrer">
              {result}
            </a>
          </p>
        </div>
      )}

      {error && (
        <div style={{ marginTop: "20px", color: "red" }}>
          <p>Error: {error}</p>
        </div>
      )}
    </div>
  );
}

export default App;
