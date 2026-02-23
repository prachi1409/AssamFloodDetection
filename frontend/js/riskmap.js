document.addEventListener("DOMContentLoaded", () => {
  const districts = [
    { name: "Dhubri", risk: "HIGH" },
    { name: "Goalpara", risk: "HIGH" },
    { name: "Barpeta", risk: "HIGH" },
    { name: "Morigaon", risk: "MEDIUM" },
    { name: "Nagaon", risk: "MEDIUM" },
    { name: "Jorhat", risk: "LOW" }
  ];

  const map = document.getElementById("riskMap");

  districts.forEach(d => {
    const div = document.createElement("div");
    div.className = `district ${d.risk.toLowerCase()}`;
    div.innerText = d.name;
    map.appendChild(div);
  });
});
