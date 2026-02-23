document.addEventListener("DOMContentLoaded", () => {
  const alerts = [
    { area: "Dhubri", risk: "HIGH", prob: 92, status: "Active" },
    { area: "Goalpara", risk: "HIGH", prob: 85, status: "Active" },
    { area: "Barpeta", risk: "HIGH", prob: 78, status: "Active" },
    { area: "Morigaon", risk: "MEDIUM", prob: 65, status: "Monitoring" }
  ];

  const container = document.getElementById("activeAlerts");

  alerts.forEach(a => {
    const div = document.createElement("div");
    div.className = `alert-box ${a.risk.toLowerCase()}`;
    div.innerHTML = `
      <h3>${a.area}</h3>
      <p>Flood Probability: <b>${a.prob}%</b></p>
      <span class="badge ${a.risk.toLowerCase()}">${a.risk}</span>
      <small>Status: ${a.status}</small>
    `;
    container.appendChild(div);
  });
});
