import React, { useState } from "react";

export default function GithubUserFinder() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");

  const search = async () => {
    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) throw new Error("User not found!");
      const data = await response.json();
      setUserData(data);
      setError("");
    } catch (err) {
      setError(err.message);
      setUserData(null);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>GitHub User Finder</h2>
      <input
        type="text"
        placeholder="Enter GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ padding: "8px", fontSize: "16px", marginRight: "10px" }}
      />
      <button onClick={search} style={{ padding: "8px 16px", fontSize: "16px" }}>
        Search
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {userData && (
        <div
          style={{
            marginTop: "30px",
            display: "inline-block",
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            width: "300px",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          }}
        >
          <img
            src={userData.avatar_url}
            alt={userData.login}
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              marginBottom: "15px",
            }}
          />
          <h3>{userData.login}</h3>
          <p>{userData.bio || "No bio available"}</p>
          <p>Followers: {userData.followers}</p>
          <p>Following: {userData.following}</p>
          <a href={userData.html_url} target="_blank" rel="noreferrer">
            View Profile
          </a>
        </div>
      )}
    </div>
  );
}
