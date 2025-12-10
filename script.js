// REPLACE THIS WITH YOUR PHONE NUMBER (No + sign)
const myPhoneNumber = "2348147723014";

function startScan() {
  document.getElementById("screen-1").classList.add("hidden");
  document.getElementById("screen-2").classList.remove("hidden");

  let width = 0;
  const bar = document.getElementById("progress");
  const log = document.getElementById("log-text");

  const interval = setInterval(() => {
    if (width >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        document.getElementById("screen-2").classList.add("hidden");
        document.getElementById("screen-3").classList.remove("hidden");
      }, 500);
    } else {
      width++;
      bar.style.width = width + "%";
      if (width === 20) log.innerText = "Checking WhatsApp API...";
      if (width === 50) log.innerText = "Analyzing response times...";
      if (width === 80) log.innerText = "Detecting mood swings...";
    }
  }, 30);
}

function resolve(reason) {
  document.getElementById("screen-3").classList.add("hidden");
  document.getElementById("screen-4").classList.remove("hidden");
  const resText = document.getElementById("resolution-text");

  let message = "";
  let diagnosis = "";

  if (reason === "busy") {
    diagnosis = "Diagnosis: School Stress Overload";
    message =
      "Official Report: I'm choosing Option A. ICAN stress kidnapped me, but I'm back now. 🏳️";
    resText.innerHTML =
      "Submitting Report...<br><strong>Opening WhatsApp...</strong>";
  } else if (reason === "forgot") {
    diagnosis = "Diagnosis: Memory Glitch";
    message =
      "Official Report: I'm choosing Option B. I actually saw the text and forgot. Forgive me. 😅";
    resText.innerHTML =
      "Submitting Report...<br><strong>Opening WhatsApp...</strong>";
  } else {
    diagnosis = "Diagnosis: Ghosting Protocol";
    message =
      "Official Report: I'm choosing Option C. I was intentionally ignoring you. I have no excuse. 👻";
    resText.innerHTML =
      "Submitting Report...<br><strong>Opening WhatsApp...</strong>";
  }

  // This delay makes it look like the system is "processing" before opening WhatsApp
  setTimeout(() => {
    const url = `https://wa.me/${myPhoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.location.href = url;
  }, 1500);
}
