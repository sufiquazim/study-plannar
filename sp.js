// 🔐 Login
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user.length > 2 && pass.length > 2) {
    localStorage.setItem("user", user);
    window.location.href = "dashboard.html";
  } else {
    alert("Enter valid details");
  }
}

// 🎥 Page load animation
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// Only run dashboard code if exists
if (document.getElementById("barChart")) {

  // 👤 User
  const user = localStorage.getItem("user");
  if (user) {
    document.getElementById("welcomeUser").innerText = "Welcome, " + user;
  }

  // 🌤 Greeting
  const h = new Date().getHours();
  document.getElementById("greeting").innerText =
    h < 12 ? "Good Morning ☀️" :
    h < 18 ? "Good Afternoon 🌤" :
             "Good Evening 🌙";

  // 📅 Date
  document.getElementById("date").innerText =
    new Date().toDateString();

  // ⏰ Clock
  setInterval(() => {
    document.getElementById("clock").innerText =
      new Date().toLocaleTimeString();
  }, 1000);

  // 🧠 Smart stats
  function generateStats() {
    let data = {
      hours: Math.floor(Math.random()*150)+50,
      performance: Math.floor(Math.random()*40)+60,
      attendance: Math.floor(Math.random()*20)+80
    };
    localStorage.setItem("stats", JSON.stringify(data));
    return data;
  }

  let stats = JSON.parse(localStorage.getItem("stats")) || generateStats();

  // Animate numbers
  function animate(id, value) {
    let i = 0;
    let int = setInterval(() => {
      i++;
      document.getElementById(id).innerText =
        id === "hours" ? i : i + "%";
      if (i >= value) clearInterval(int);
    }, 10);
  }

  animate("hours", stats.hours);
  animate("performance", stats.performance);
  animate("attendance", stats.attendance);

  // 📊 Charts
  new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
      labels: ["Mon","Tue","Wed","Thu","Fri"],
      datasets: [{ data: [3,6,4,8,5] }]
    }
  });

  new Chart(document.getElementById("donutChart"), {
    type: "doughnut",
    data: {
      labels: ["Done","Left"],
      datasets: [{ data: [70,30] }]
    }
  });

  // 📅 Calendar
  const cal = document.getElementById("calendar");
  const today = new Date().getDate();

  for (let i = 1; i <= 30; i++) {
    let d = document.createElement("div");
    d.className = "day";
    if (i === today) d.classList.add("today");
    d.innerText = i;
    cal.appendChild(d);
  }
}