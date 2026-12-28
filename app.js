const clock = document.querySelector("#clock");
const signature = document.querySelector("#signature");
const easterEgg = document.querySelector("#easter-egg");
const systemStatus = document.querySelector("#system-status");
const jellyfinLink = document.querySelector(".click-box");

function updateClock() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  const formattedTime = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "America/Edmonton",
    timeZoneName: "short"
  }).format(now);
  clock.textContent = formattedTime + " (My time)";
}

updateClock();
window.setInterval(updateClock, 1000);

const statusMessages = [
  "SYSTEM ONLINE",
  "Scanning the horizon...",
  "All systems nominal",
  "Standing by for updates"
];
systemStatus.textContent =
  statusMessages[Math.floor(Math.random() * statusMessages.length)];

signature.addEventListener("click", function () {
  easterEgg.hidden = !easterEgg.hidden;
  signature.setAttribute("aria-expanded", String(!easterEgg.hidden));
});

let isLaunching = false;
jellyfinLink.addEventListener("click", function (event) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    isLaunching
  ) {
    return;
  }

  event.preventDefault();
  isLaunching = true;
  jellyfinLink.classList.add("is-launching");
  window.setTimeout(function () {
    window.location.assign(jellyfinLink.href);
  }, 220);
});
