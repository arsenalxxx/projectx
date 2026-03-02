/* CLOCK */
function updateClock() {
  const d = new Date();
  let h = d.getHours();
  const m = d.getMinutes().toString().padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  document.getElementById("clock").textContent = `${h}:${m} ${ampm}`;
}
updateClock();
setInterval(updateClock, 1000);

/* BATTERY */
const batteryEl = document.getElementById("battery");

if ("getBattery" in navigator) {
  navigator.getBattery().then(battery => {
    function updateBattery() {
      const percent = Math.round(battery.level * 100);
      batteryEl.textContent = percent + "%";
      batteryEl.style.color = percent <= 15 ? "#ff5555" : "var(--accent)";
    }
    updateBattery();
    battery.addEventListener("levelchange", updateBattery);
    battery.addEventListener("chargingchange", updateBattery);
  });
} else {
  batteryEl.textContent = "N/A";
}

/* STATS (TODAY + WEEK + ALL) */
function updateStats() {
  const todayEl = document.getElementById("vis-today");
  const weekEl = document.getElementById("vis-week");
  const allEl = document.getElementById("vis-all");

  const todayKey = new Date().toISOString().split("T")[0];

  const weekNumber = (() => {
    const d = new Date();
    const start = new Date(d.getFullYear(), 0, 1);
    return Math.ceil((((d - start) / 86400000) + start.getDay() + 1) / 7);
  })();

  let all = Number(localStorage.getItem("px_all") || 0);
  let today = Number(localStorage.getItem("px_today_" + todayKey) || 0);
  let week = Number(localStorage.getItem("px_week_" + weekNumber) || 0);

  if (!sessionStorage.getItem("px_counted")) {
    sessionStorage.setItem("px_counted", "1");

    all++;
    today++;
    week++;

    localStorage.setItem("px_all", all);
    localStorage.setItem("px_today_" + todayKey, today);
    localStorage.setItem("px_week_" + weekNumber, week);
  }

  todayEl.textContent = today;
  weekEl.textContent = week;
  allEl.textContent = all;
}

updateStats();
