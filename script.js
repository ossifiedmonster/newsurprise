// ---------- SECTION NAVIGATION ----------
let current = 0;
const sections = document.querySelectorAll(".section");

function nextSection(num) {
  sections[current].classList.remove("active");
  sections[num].classList.add("active");
  current = num;
}

// ---------- QUIZ DATA ----------
const quizData = [
  { q: "What’s my favorite kind of flower?", options: ["Rose","Jasmine","Mogra","Sunflower"], correct: 3 },
  { q: "Favorite food?", options: ["Pizza","Biryani","Pani puri","mutton"], correct: 3 },
  { q: "Our 1st local trip?", options: ["jhamar","Sarojani market","Hanumantaal","Temple"], correct: 1 },
  { q: "What's my favorite activity to do with you?", options: ["Longdrive","Listinging music","Talking","playing games"], correct: 0 },
  { q: "1st meeting?", options: ["10April","8April","11April","25april"], correct: 1 },
  { q: "My birthday?", options: ["19aug","19oct","18aug","12aug"], correct: 0 },
  { q: "1st alcohol brand we drink?", options: ["old monk","magic moment","bacardi","Non of these"], correct: 1 },
  { q: "Where was I born?", options: ["Begusrai","Patna","Munger","Samstipur"], correct: 0 },
  { q: "How many roses are there in your 1st bouquet?", options: ["3","4","6","2"], correct: 0 },
  { q: "where i wanna go with you?", options: ["Madhmaheshwer","Wayanad","North east","leh"], correct: 0 },
];

let score = 0;
let attempted = 0;
let quizBuilt = false;
let resultDisplayed = false;
const quizContainer = document.getElementById("quiz");

// ---------- BUILD QUIZ ----------
function buildQuiz() {
  if (quizBuilt) return;
  quizContainer.innerHTML = "";
  score = 0;
  attempted = 0;
  resultDisplayed = false;

  quizData.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "quiz-card";
    card.setAttribute("data-id", idx);
    const questionP = document.createElement("p");
    questionP.innerHTML = `<i class="fas fa-question-circle"></i> ${item.q}`;
    card.appendChild(questionP);

    const optionsDiv = document.createElement("div");
    optionsDiv.className = "options";

    item.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.innerText = opt;
      btn.classList.add("quiz-btn");
      btn.setAttribute("data-opt", i);

      btn.onclick = (e) => {
        e.stopPropagation();
        if (card.classList.contains("done")) return;

        attempted++;
        if (i === item.correct) {
          btn.classList.add("correct");
          score++;
        } else {
          btn.classList.add("wrong");
          const allBtns = card.querySelectorAll(".quiz-btn");
          allBtns.forEach((b, idxBtn) => {
            if (idxBtn === item.correct) b.classList.add("correct");
          });
        }

        card.classList.add("done");
        const allBtns = card.querySelectorAll(".quiz-btn");
        allBtns.forEach(b => b.disabled = true);

        if (attempted === quizData.length && !resultDisplayed) {
          showFinalResult();
        }
      };

      optionsDiv.appendChild(btn);
    });
    card.appendChild(optionsDiv);
    quizContainer.appendChild(card);
  });
  quizBuilt = true;
}

// ---------- SHOW FINAL RESULT ----------
function showFinalResult() {
  if (resultDisplayed) return;
  resultDisplayed = true;
  const resultDiv = document.createElement("div");
  resultDiv.className = "result-box";
  let msg = "";
  if (score >= 8) {
    msg = "🎉 PERFECT! You know me so well 🎉";
  } else if (score >= 1) {
    msg = "💕 Aww so close! You're special 💕";
  } else {
    msg = "😊 Thoda aur jaan na padega mujhe 😜";
  }
  resultDiv.innerHTML = `<h3>Your Score: ${score} / 10 ❤️</h3><p>${msg}</p>`;
  quizContainer.appendChild(resultDiv);

  if (score >= 8) {
    showSurprise();
  } else {
    const retryMsg = document.createElement("p");
    retryMsg.innerHTML = "<i class='fas fa-redo-alt'></i> Want to try again? Click 'Restart Quiz' above!";
    retryMsg.style.marginTop = "12px";
    retryMsg.style.fontSize = "0.9rem";
    resultDiv.appendChild(retryMsg);
  }
}

// ---------- RESET QUIZ ----------
function resetQuiz() {
  score = 0;
  attempted = 0;
  resultDisplayed = false;
  quizBuilt = false;
  const surpriseDiv = document.getElementById("surprise");
  if (!surpriseDiv.classList.contains("hidden")) surpriseDiv.classList.add("hidden");
  document.body.classList.remove("blur");
  document.querySelector(".container").classList.remove("blur");
  const popup = document.getElementById("popup");
  if (!popup.classList.contains("hidden")) popup.classList.add("hidden");
  buildQuiz();
}

// ---------- SURPRISE & GIFT LOGIC ----------
function showSurprise() {
  const container = document.querySelector(".container");
  container.classList.add("blur");
  const surpriseBox = document.getElementById("surprise");
  surpriseBox.classList.remove("hidden");
  surpriseBox.style.position = "fixed";
  surpriseBox.style.bottom = "20%";
  surpriseBox.style.left = "50%";
  surpriseBox.style.transform = "translateX(-50%)";
  surpriseBox.style.backgroundColor = "rgba(255,240,245,0.95)";
  surpriseBox.style.padding = "20px 30px";
  surpriseBox.style.borderRadius = "60px";
  surpriseBox.style.boxShadow = "0 20px 30px rgba(0,0,0,0.2)";
  surpriseBox.style.zIndex = "200";
  surpriseBox.style.textAlign = "center";
  surpriseBox.style.backdropFilter = "blur(8px)";
  document.body.appendChild(surpriseBox);
  observeGiftClick();
}

function showGift() {
  const popup = document.getElementById("popup");
  popup.classList.remove("hidden");
  const container = document.querySelector(".container");
  container.classList.remove("blur");
  const surpriseDiv = document.getElementById("surprise");
  if (surpriseDiv) surpriseDiv.classList.add("hidden");
}

function closePopup() {
  document.getElementById("popup").classList.add("hidden");
  const container = document.querySelector(".container");
  container.classList.remove("blur");
}

function observeGiftClick() {
  const giftImg = document.querySelector("#surprise .gift");
  if (giftImg) {
    giftImg.onclick = (e) => {
      e.stopPropagation();
      showGift();
    };
  }
}

// ---------- SMART MUSIC AUTOPLAY (TEACHING EXAMPLE) ----------
const audio = new Audio();
audio.src = "assets/music.mp3";
audio.loop = true;
audio.volume = 0.5;
let musicPlaying = false;

const musicToggleBtn = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const musicStatusSpan = document.getElementById("musicStatus");

function startMusic() {
  if (musicPlaying) return;
  audio.play().then(() => {
    musicPlaying = true;
    musicIcon.className = "fas fa-stop-circle";
    musicStatusSpan.innerText = "Stop";
    document.removeEventListener("click", startMusic);
    const hint = document.getElementById("autoplayHint");
    if (hint) hint.remove();
  }).catch(err => console.log("Play failed:", err));
}

// Try autoplay
audio.play().then(() => {
  musicPlaying = true;
  musicIcon.className = "fas fa-stop-circle";
  musicStatusSpan.innerText = "Stop";
}).catch(() => {
  musicStatusSpan.innerText = "Tap to play";
  const hint = document.createElement("div");
  hint.id = "autoplayHint";
  hint.innerText = "🎵 Click anywhere to start music 🎵";
  hint.style.position = "fixed";
  hint.style.bottom = "80px";
  hint.style.right = "20px";
  hint.style.background = "#ff99bbcc";
  hint.style.padding = "8px 15px";
  hint.style.borderRadius = "40px";
  hint.style.fontSize = "12px";
  hint.style.backdropFilter = "blur(4px)";
  hint.style.zIndex = "100";
  hint.style.cursor = "pointer";
  document.body.appendChild(hint);
  document.addEventListener("click", startMusic, { once: true });
});

function toggleMusic() {
  if (musicPlaying) {
    audio.pause();
    musicPlaying = false;
    musicIcon.className = "fas fa-music";
    musicStatusSpan.innerText = "Play";
  } else {
    audio.play().then(() => {
      musicPlaying = true;
      musicIcon.className = "fas fa-stop-circle";
      musicStatusSpan.innerText = "Stop";
    }).catch(err => console.log("Play error:", err));
  }
}

musicToggleBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleMusic();
});

audio.addEventListener("error", () => {
  musicToggleBtn.style.opacity = "0.6";
  musicStatusSpan.innerText = "No file";
});

// ---------- EVENT LISTENERS ----------
document.getElementById("resetQuizBtn").addEventListener("click", resetQuiz);

// ---------- INITIALIZE ----------
buildQuiz();

// Video fallback
const videoElem = document.getElementById("memoryVideo");
if(videoElem) {
  videoElem.addEventListener("error", () => {
    videoElem.poster = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23ffc0cb'/%3E%3Ctext x='50%25' y='50%25' font-size='12' fill='%23993366' text-anchor='middle' dy='.3em'%3E💕 Sweet memories 💕%3C/text%3E%3C/svg%3E";
  });
}

// Expose functions globally
window.nextSection = nextSection;
window.closePopup = closePopup;
window.showGift = showGift;