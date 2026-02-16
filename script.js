const coin = document.getElementById('coin');
const statusText = document.getElementById('status');
const resultText = document.getElementById('result-text');
const tossBtn = document.getElementById('toss-btn');
const mewQuote = document.getElementById('mew-quote');

// Intro Elements
const introOverlay = document.getElementById('intro-overlay');
const welcomeStep = document.getElementById('welcome-step');
const rulesStep = document.getElementById('rules-step');
const nextBtn = document.getElementById('next-to-rules');
const startBtn = document.getElementById('start-game-btn');
const mainGame = document.getElementById('main-game');

// Handle Intro Navigation
nextBtn.addEventListener('click', () => {
    welcomeStep.classList.remove('active');
    rulesStep.classList.add('active');
});

startBtn.addEventListener('click', () => {
    introOverlay.classList.add('hidden');
    setTimeout(() => {
        introOverlay.style.display = 'none';
        mainGame.style.display = 'block';
        // Trigger a small animation for the game entrance
        mainGame.style.animation = 'fadeInIntro 0.8s ease forwards';
    }, 800);
});

const flipCoin = () => {
    return new Promise((resolve, reject) => {
        // Mew's mystical announcement
        console.log("1. Mew: 'Mew-mew! (The mystical coin is swirling in the air!)'");
        mewQuote.textContent = "Mew-mew! (The winds are swirling! Who will it be?!)";
        statusText.textContent = "1. Coin is in the air...";
        resultText.textContent = "";

        // Random outcome: 0.5 chance for each
        const isPikachu = Math.random() > 0.5;

        tossBtn.disabled = true;
        coin.classList.remove('animate-heads', 'animate-tails');
        void coin.offsetWidth;

        if (isPikachu) {
            coin.classList.add('animate-heads');
        } else {
            coin.classList.add('animate-tails');
        }

        setTimeout(() => {
            if (isPikachu) {
                mewQuote.textContent = "Mew! (Pikachu's energy is shining through! Victory!) ⚡️";
                resolve("It's Pikachu! You Win!");
            } else {
                mewQuote.textContent = "Mew-mew! (Eevee's transformation is complete! Victory!) 🦊";
                reject("It's Eevee! You Win!");
            }
        }, 3000);
    });
};

tossBtn.addEventListener('click', () => {
    flipCoin()
        .then((successMessage) => {
            statusText.textContent = "2. Outcome: Match Complete!";
            resultText.style.color = "#ffde00";
            resultText.textContent = successMessage;
            console.log("2. Mew:", successMessage);
        })
        .catch((errorMessage) => {
            statusText.textContent = "2. Outcome: Match Complete!";
            resultText.style.color = "#ffb88c";
            resultText.textContent = errorMessage;
            console.log("2. Mew:", errorMessage);
        })
        .finally(() => {
            console.log("3. Mew: 'Mew! (That was magical! Let's do it again!)'");
            tossBtn.disabled = false;
            tossBtn.textContent = "Toss Again!";
        });
});
