let is24Hour = true; // default format 24-hour

function updateClock() {
  const now = new Date();
  let h = now.getHours();
  let m = now.getMinutes();
  let s = now.getSeconds();
  let ampm = "";

  if (!is24Hour) {   // agar 12-hour format select ho
    ampm = h >= 12 ? " PM" : " AM";
    h = h % 12 || 12; // 0 ko 12 me convert karo
  }

  h = h.toString().padStart(2, "0");
  m = m.toString().padStart(2, "0");
  s = s.toString().padStart(2, "0");

  document.getElementById("hours").textContent = h;
  document.getElementById("minutes").textContent = m;
  document.getElementById("seconds").textContent = s + ampm;
}

// ye function button ke onclick par chalega
function toggleFormat() {
  is24Hour = !is24Hour;
  document.getElementById("toggleFormat").textContent = is24Hour
    ? "Switch to 12 Hour"
    : "Switch to 24 Hour";
  updateClock(); // turant update
}

setInterval(updateClock, 1000);
updateClock();
