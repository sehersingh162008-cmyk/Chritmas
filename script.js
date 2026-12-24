// Show one screen at a time
function showScreen(screenId) {
  const screens = [
    "welcome",
    "giftReveal",
    "wishlist",
    "choices",
    "final"
  ];

  screens.forEach(function(id) {
    document.getElementById(id).classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");
}


// Open stocking
let stockingOpened = false;

function openStocking() {
  if (stockingOpened) return;

  stockingOpened = true;

  const stocking = document.querySelector(".stocking-wrap");
  stocking.classList.add("opened");

  setTimeout(function() {
    showScreen("giftReveal");
  }, 700);
}


// Show wishlist
function showWishlist() {
  showScreen("wishlist");
}


// Audio files
const santaAudio = new Audio(
  "https://raw.githubusercontent.com/sehersingh162008-cmyk/Chritmas/main/all.mp3"
);

const bellsAudio = new Audio(
  "https://github.com/sehersingh162008-cmyk/Chritmas/raw/refs/heads/main/bell.mp3"
);

const chimeAudio = new Audio(
  "https://raw.githubusercontent.com/sehersingh162008-cmyk/Chritmas/main/1.mp3"
);
santaAudio.preload = "auto";
bellsAudio.preload = "auto";
chimeAudio.preload = "auto";


// Play selected audio
function playAudio(audio) {
  [santaAudio, bellsAudio, chimeAudio].forEach(function(sound) {
    sound.pause();
    sound.currentTime = 0;
  });

  audio.load();

  const playPromise = audio.play();

  if (playPromise !== undefined) {
    playPromise.catch(function(error) {
      alert("Audio error: " + error.message);
    });
  }
}


// Santa reaction according to approved wishes
function playSantaReaction(count) {
  if (count === 4) {
    playAudio(santaAudio);
  } 
  else if (count === 2 || count === 3) {
    playAudio(bellsAudio);
  } 
  else if (count === 1) {
    playAudio(chimeAudio);
  }
}


// Approve all wishes
function approveAll() {
  showScreen("final");

  playSantaReaction(4);

  document.getElementById("resultTitle").innerText =
    "Santa Approved Everything! 🎉";

  document.getElementById("resultMessage").innerText =
    "HO HO HO! All your Christmas wishes have been approved. You must have been very good this year! ❤️";

  document.getElementById("approvedList").innerHTML =
    "<h3>Approved wishes 🎁</h3>" +
    "<div class='approved-item'>🎁 All 4 wishes approved!</div>";
}


// Reject popup
function denyAll() {
  document.getElementById("popup").classList.remove("hidden");
}

function closePopup() {
  document.getElementById("popup").classList.add("hidden");
}


// Show choices
function showChoices() {
  showScreen("choices");
}

function backToWishlist() {
  showScreen("wishlist");
}


// Confirm selected wishes
function confirmChoices() {
  const checkboxes = document.querySelectorAll(
    "#choices input[type='checkbox']"
  );

  const approved = [];
  const rejected = [];

  checkboxes.forEach(function(box) {
    if (box.checked) {
      approved.push(box.value);
    } else {
      rejected.push(box.value);
    }
  });

  if (approved.length === 0) {
    alert("Santa! You have to approve at least one wish! 😂");
    return;
  }

  showScreen("final");

  playSantaReaction(approved.length);

  document.getElementById("resultTitle").innerText =
    "Santa's Final Decision! 🎅";

  let finalMessage = "";

  if (approved.length === 4) {
    finalMessage = "HO HO HO! YOU'RE THE BEST SANTA EVER! 🎅❤️";
  } 
  else if (approved.length === 3) {
    finalMessage = "Not bad, Santa! You're pretty generous! 🎄";
  } 
  else if (approved.length === 2) {
    finalMessage = "Hmm... I'll take that, Santa! 😏";
  } 
  else if (approved.length === 1) {
    finalMessage = "JUST ONE?! Santa, we need to talk! 😂";
  }

  document.getElementById("resultMessage").innerText =
    finalMessage;

  const list = document.getElementById("approvedList");

  list.innerHTML = "<h3>Approved wishes 🎁</h3>";

  approved.forEach(function(item) {
    const div = document.createElement("div");
    div.className = "approved-item";
    div.innerText = "✅ " + item;
    list.appendChild(div);
  });

  const heading = document.createElement("h3");
  heading.innerText = "Not approved this time 🤭";
  list.appendChild(heading);

  rejected.forEach(function(item) {
    const div = document.createElement("div");
    div.className = "approved-item";
    div.innerText = "❌ " + item;
    list.appendChild(div);
  });
}


// Snowfall
function createSnowfall() {
  const snow = document.getElementById("snow");

  if (!snow) return;

  for (let i = 0; i < 35; i++) {
    const flake = document.createElement("div");

    flake.className = "snowflake";
    flake.innerHTML = "❄";

    flake.style.left = Math.random() * 100 + "%";
    flake.style.animationDuration =
      (Math.random() * 5 + 5) + "s";

    flake.style.animationDelay =
      Math.random() * 5 + "s";

    flake.style.fontSize =
      (Math.random() * 10 + 10) + "px";

    snow.appendChild(flake);
  }
}

createSnowfall();
