import React, { useState, useEffect } from "react";

function App() {
  const [dogImage, setDogImage] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchDogImage = async () => {
    setLoading(true);

    try {
      const response = await fetch(
        "https://dog.ceo/api/breeds/image/random"
      );
      const data = await response.json();
      setDogImage(data.message);
    } catch (error) {
      console.error("Error fetching dog image:", error);
    }

    setLoading(false);
  };

  // Runs once when component loads
  useEffect(() => {
    fetchDogImage();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Random Dog Generator 🐶</h1>

      {loading && <p>Loading...</p>}

      {!loading && dogImage && (
        <img
          src={dogImage}
          alt="Random Dog"
          style={{ width: "300px", borderRadius: "10px" }}
        />
      )}

      <br />

      <button
        onClick={fetchDogImage}
        disabled={loading}
        style={{ marginTop: "20px", padding: "10px 20px" }}
      >
        {loading ? "Fetching..." : "Get New Dog"}
      </button>
    </div>
  );
}

export default App;