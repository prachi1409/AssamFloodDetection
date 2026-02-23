async function fetchPrediction() {
  try {
    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        rainfall: 120,
        river_level: 84.2,
        humidity: 92
      })
    });

    const data = await response.json();

    document.getElementById("floodProbability").innerText =
      data.flood_probability + "%";

    document.getElementById("riskLevel").innerText = data.risk;

  } catch (err) {
    console.error("Prediction API error:", err);
  }
}

function updateTime() {
  document.getElementById("time").innerText =
    new Date().toLocaleTimeString();
}

setInterval(updateTime, 1000);
fetchPrediction();
