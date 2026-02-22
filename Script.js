const timersDiv = document.getElementById("timers");
const emptyText = document.getElementById("emptyText");
const setBtn = document.getElementById("setBtn");

const alarm = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg");

setBtn.addEventListener("click", () => {
  const hh = Number(document.getElementById("hh").value) || 0;
  const mm = Number(document.getElementById("mm").value) || 0;
  const ss = Number(document.getElementById("ss").value) || 0;

  const totalSeconds = hh * 3600 + mm * 60 + ss;

  if (totalSeconds <= 0) return;

  emptyText.style.display = "none";
  createTimer(totalSeconds);
});

function createTimer(seconds) {
  const timerEl = document.createElement("div");
  timerEl.className = "timer";

  const timeText = document.createElement("span");
  const btn = document.createElement("button");
  btn.textContent = "Delete";

  timerEl.append(timeText, btn);
  timersDiv.appendChild(timerEl);

  let remaining = seconds;

  updateTime();

  const interval = setInterval(() => {
    remaining--;
    if (remaining < 0) {
      clearInterval(interval);
      timerEl.classList.add("timer-ended");
      timeText.textContent = "Timer is Up!";
      btn.textContent = "Stop";
      alarm.play();
      return;
    }
    updateTime();
  }, 1000);

  btn.addEventListener("click", () => {
    clearInterval(interval);
    timerEl.remove();
    if (!timersDiv.children.length) {
      emptyText.style.display = "block";
    }
  });

  function updateTime() {
    const h = String(Math.floor(remaining / 3600)).padStart(2, "0");
    const m = String(Math.floor((remaining % 3600) / 60)).padStart(2, "0");
    const s = String(remaining % 60).padStart(2, "0");
    timeText.textContent = `Time Left : ${h} : ${m} : ${s}`;
  }
}