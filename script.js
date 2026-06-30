// 年份
document.getElementById("year").textContent = new Date().getFullYear();

// 主题切换(记住用户选择)
const toggle = document.getElementById("themeToggle");
const root = document.documentElement;
const saved = localStorage.getItem("theme");
if (saved) root.setAttribute("data-theme", saved);
updateIcon();

toggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  updateIcon();
});

function updateIcon() {
  toggle.textContent = root.getAttribute("data-theme") === "dark" ? "☀️" : "🌙";
}

// 表单(演示用,不真正发送)
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  msg.textContent = "谢谢!消息已收到(演示)。";
  form.reset();
  setTimeout(() => (msg.textContent = ""), 4000);
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});
