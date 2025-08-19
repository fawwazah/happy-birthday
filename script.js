const surprise = document.getElementById('surprise');
const surpriseContent = document.getElementById('surprise-content');
const confettiCanvas = document.getElementById('confetti');
const ctx = confettiCanvas.getContext('2d');
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

function openGift(num) {
  let giftText = "";
  if(num === 1) giftText = "🚗 Kamu dapat mobil-mobilan!";
  if(num === 2) giftText = "🍫 Kamu dapat snack favorit!";
  if(num === 3) giftText = "🎩 Kamu dapat topi ulang tahun!";
  if(num === 4) giftText = "🍬 Kamu dapat banyak permen!";
  surpriseContent.textContent = giftText;
  surprise.classList.remove('hidden');
  startConfetti();
}

function closeSurprise() {
  surprise.classList.add('hidden');
  stopConfetti();
}

// Confetti
let confetti = [];
function startConfetti() {
  confetti = Array.from({length: 150}, () => ({
    x: Math.random() * confettiCanvas.width,
    y: Math.random() * confettiCanvas.height - confettiCanvas.height,
    r: Math.random() * 6 + 4,
    d: Math.random() * 100,
    color: `hsl(${Math.random()*360}, 100%, 50%)`,
    tilt: Math.floor(Math.random() * 10) - 10
  }));
  animateConfetti();
}

let animationFrame;
function animateConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confetti.forEach(c => {
    ctx.beginPath();
    ctx.fillStyle = c.color;
    ctx.arc(c.x, c.y, c.r, 0, Math.PI*2, true);
    ctx.fill();
    c.y += 2;
    c.x += Math.sin(c.d);
    if(c.y > confettiCanvas.height) {
      c.y = -10;
      c.x = Math.random() * confettiCanvas.width;
    }
  });
  animationFrame = requestAnimationFrame(animateConfetti);
}

function stopConfetti() {
  cancelAnimationFrame(animationFrame);
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
}
