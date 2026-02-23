document.addEventListener("DOMContentLoaded", () => {
  const forecast = [
    { day: "Mon", rain: 85 },
    { day: "Tue", rain: 120 },
    { day: "Wed", rain: 95 },
    { day: "Thu", rain: 65 },
    { day: "Fri", rain: 45 },
    { day: "Sat", rain: 30 },
    { day: "Sun", rain: 25 }
  ];

  const container = document.getElementById("forecastCards");

  forecast.forEach(f => {
    const div = document.createElement("div");
    div.className = "forecast-card";
    div.innerHTML = `
      <h4>${f.day}</h4>
      <p>${f.rain} mm</p>
      ${f.rain >= 100 ? "<span class='badge high'>High</span>" : ""}
    `;
    container.appendChild(div);
  });
});
