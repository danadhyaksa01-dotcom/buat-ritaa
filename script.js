// Constants
const HEARTS_COUNT = 3;
const GAME_SUCCESS_DELAY = 800;
const TYPING_SPEED = 35;
const LOVE_MESSAGE = `haloo ritaa.

aku iseng bikin coding lagii kaya gini, ntah kenapa aku jadi kemotivasi buat inii wkwkwk. aku pilih lagu ini karna cutee bangett dan klo nyetel ini aku langsung mikir kamuu, gatau kenapaa

kaloo sukaa nanti aku bikinin lagi yaa
🤍`;

const SURPRISE_MESSAGES = {
  1: "yahh bukan iniii",
  2: "inimah bukan hatikuu",
  3: "ini juga hatinya orang lainnn",
  4: "INI DIAAA!! 🤍",
};


let correctHeart = 4;
let clickedHearts = new Set();


function initGame() {
  correctHeart = 4;
  clickedHearts.clear();
  document.querySelector(".heart-fourth")?.classList.add("hidden");
}

function unlock() {
  const lock = document.getElementById("lock");
  const game = document.getElementById("game");
  const bgMusic = document.getElementById("bgMusic");

  lock?.classList.add("hidden");
  game?.classList.remove("hidden");
  
  // Create sparkles on lock screen
  if (lock) {
    createSparkles(lock, 15);
  }
  
  if (bgMusic) {
    bgMusic.muted = false;
    bgMusic.play().catch((err) => {
      console.log("Play error:", err);
    });
  }

  initGame();
}

function checkHeart(num) {
  const gameMsg = document.getElementById("gameMsg");
  const gameHint = document.getElementById("gameHint");
  const heartElement = document.querySelector(`[data-heart="${num}"]`);

  // Play animation
  if (heartElement) {
    playHeartAnimation(heartElement);
    for (let i = 0; i < 6; i++) {
      createConfetti(heartElement);
    }
    createSparkles(heartElement, 10);
  }

  clickedHearts.add(num);

  if (num === correctHeart) {
    // Correct heart found! (Hati ke 4)
    gameMsg.innerText = "yeayyy 🤍 " + SURPRISE_MESSAGES[num];
    gameHint.innerText = "i think this for uu >~<";
    gameHint.classList.add("success-hint");
    
    setTimeout(() => {
      document.getElementById("game")?.classList.add("hidden");
      document.getElementById("app")?.classList.remove("hidden");
    }, GAME_SUCCESS_DELAY);
  } else if (num <= 3) {
    // Wrong heart - first 3 are always wrong
    gameMsg.innerText = SURPRISE_MESSAGES[num];
    gameHint.innerText = "coba yang lain.";
    gameHint.classList.remove("success-hint");
    
    // Show fourth heart if all 3 are clicked
    if (clickedHearts.size === 3) {
      setTimeout(() => {
        showFourthHeart();
      }, 600);
    }
  }
}

function showFourthHeart() {
  const gameMsg = document.getElementById("gameMsg");
  const gameHint = document.getElementById("gameHint");
  const fourthHeart = document.querySelector(".heart-fourth");
  
  gameMsg.innerText = "yeayyy ini hati kuu 🤍";
  gameHint.innerText = "pilih hati kuuu yaa";
  
  if (fourthHeart) {
    fourthHeart.classList.remove("hidden");
    fourthHeart.classList.add("heart-appear");    
    // Create sparkles around the appearing heart
    setTimeout(() => {
      createSparkles(fourthHeart, 12);
    }, 300);  }
}

function createConfetti(element) {
  const confetti = document.createElement("div");
  confetti.className = "confetti";
  confetti.style.left = Math.random() * 100 + "%";
  confetti.style.animation = `fall ${2 + Math.random()}s linear forwards`;
  element.appendChild(confetti);
  setTimeout(() => confetti.remove(), 2000);
}

function createSparkles(element, count = 8) {
  const rect = element.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  
  for (let i = 0; i < count; i++) {
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";
    sparkle.textContent = "✨";
    
    const angle = (Math.PI * 2 * i) / count;
    const distance = 50;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;
    
    sparkle.style.left = centerX + "px";
    sparkle.style.top = centerY + "px";
    sparkle.style.setProperty("--tx", tx + "px");
    sparkle.style.setProperty("--ty", ty + "px");
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => sparkle.classList.add("active"), 10);
    setTimeout(() => sparkle.remove(), 1100);
  }
}

function playHeartAnimation(heartElement) {
  heartElement.classList.add("heart-selected");
  setTimeout(() => heartElement.classList.remove("heart-selected"), 600);
}

function typeText(element, text, speed, callback) {
  let index = 0;
  element.innerHTML = "";

  function type() {
    if (index < text.length) {
      element.innerHTML += text.charAt(index);
      index++;
      setTimeout(type, speed);
    } else if (callback) {
      callback();
    }
  }

  type();
}

function openLetter() {
  const letter = document.getElementById("letter");
  const loveText = document.getElementById("loveText");
  const letterBtn = document.getElementById("letterBtn");

  letter?.classList.toggle("open");

  if (letter?.classList.contains("open")) {
    if (letterBtn) {
      createSparkles(letterBtn, 8);
    }
    typeText(loveText, LOVE_MESSAGE, TYPING_SPEED);
  }
}

// Event Listeners Setup
function setupEventListeners() {
  // Lock screen click
  const lock = document.getElementById("lock");
  if (lock) {
    lock.addEventListener("click", unlock);
  }

  // Hearts click handlers
  const hearts = document.querySelectorAll(".heart");
  hearts.forEach((heart) => {
    heart.addEventListener("click", function () {
      const heartNum = parseInt(this.dataset.heart);
      checkHeart(heartNum);
    });
  });

  // Letter button click
  const letterBtn = document.getElementById("letterBtn");
  if (letterBtn) {
    letterBtn.addEventListener("click", openLetter);
  }
}

// Initialize on page load
window.addEventListener("DOMContentLoaded", () => {
  initGame();
  setupEventListeners();
  
  // Play background music
  const bgMusic = document.getElementById("bgMusic");
  if (bgMusic) {
    bgMusic.play().catch(() => {
      // Autoplay blocked by browser - user will need to interact first
      console.log("Autoplay blocked - music will play after first interaction");
    });
  }
});