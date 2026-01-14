// ===============================
// SET NAMA TAMU (AUTOMATIS)
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const guestName = document.getElementById("guestName");
  if (guestName) {
    guestName.innerText = "M. Jehan Syahidin Amrillah";
  }
});


// ===============================
// OPENING GATE → MAIN INVITATION
// ===============================
function openGate() {
  const gate = document.getElementById("gate");
  const content = document.getElementById("content");

  if (gate && content) {
    gate.classList.add("hidden");
    content.classList.remove("hidden");
    content.classList.add("fade-in");
  }
}



// ===============================
// BUTTON: ACCEPT INVITATION
// PINDAH KE HALAMAN RESPONSE
// ===============================
function goToResponse() {
  document.body.classList.add("fade-out");

  setTimeout(() => {
    window.location.href = "response.html";
  }, 600);
}



// ===============================
// HALAMAN RESPONSE
// PILIHAN JAWABAN
// ===============================
function selectResponse(choice) {
  const msg = document.getElementById("finalMessage");
  if (!msg) return;

  let waMessage = "";

  if (choice === "yes") {
    msg.innerText =
      "Sometimes, the simplest moments turn into the most meaningful ones. ☕";
    waMessage = "Hi, I would love to accept your invitation ☕";
  } 
  else if (choice === "maybe") {
    msg.innerText =
      "Take your time. Good things never rush, and sincerity always waits.";
    waMessage = "Hi, I need a little time to check my schedule.";
  } 
  else {
    msg.innerText =
      "Thank you for your honesty. Even a kind response is meaningful.";
    waMessage = "Hi, thank you for the invitation. I truly appreciate it.";
  }

  msg.classList.remove("hidden");

  // ⏳ delay agar terasa natural
  setTimeout(() => {
    window.location.href =
      "https://wa.me/6282141413725?text=" +
      encodeURIComponent(waMessage);
  }, 2000);
}



function selectResponse(answer) {
  const message = document.getElementById("finalMessage");

  message.classList.remove("hidden");

  if (answer === "yes") {
    message.innerText =
      "Sometimes, the simplest moments turn into the most beautiful memories. I’m looking forward to it.";
  }

  if (answer === "maybe") {
    message.innerText =
      "Take your time. Good things never rush, and sincerity always waits patiently.";
  }

  if (answer === "no") {
    message.innerText =
      "Thank you for your honesty. Even a kind response is already meaningful.";
  }
}
