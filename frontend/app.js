const backendURL = 'https://YOUR_BACKEND_URL_HERE'; // replace with your backend URL

// Elements
const balanceEl = document.getElementById('balance');
const emailEl = document.getElementById('email');
const passwordEl = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const scratchBtn = document.getElementById('scratchBtn');
const spinBtn = document.getElementById('spinBtn');
const quizBtn = document.getElementById('quizBtn');
const gameOutput = document.getElementById('gameOutput');
const paypalEl = document.getElementById('paypalEmail');
const cashAmtEl = document.getElementById('cashAmt');
const requestCashBtn = document.getElementById('requestCash');
const pendingList = document.getElementById('pendingList');

let token = null;
let points = 0;

function updateBalance() { 
    balanceEl.textContent = points + ' pts'; 
}

// Login/Register placeholders
loginBtn.addEventListener('click', () => { 
    alert('Backend login to be implemented'); 
});
registerBtn.addEventListener('click', () => { 
    alert('Backend register to be implemented'); 
});

// Cashout placeholder
requestCashBtn.addEventListener('click', () => { 
    alert('Cashout function to be implemented'); 
});

// --- Scratch Card Game ---
scratchBtn.addEventListener('click', () => {
    const earned = Math.floor(Math.random() * 200000) + 50000; // 50K-250K pts
    points += earned;
    gameOutput.textContent = `Scratch Card: You earned ${earned} pts!`;
    updateBalance();
});

// --- Spin Wheel Game ---
spinBtn.addEventListener('click', () => {
    const prizes = [50000, 75000, 100000, 125000, 150000];
    const earned = prizes[Math.floor(Math.random() * prizes.length)];
    points += earned;
    gameOutput.textContent = `Spin Wheel: You won ${earned} pts!`;
    updateBalance();
});

// --- Quiz Game ---
quizBtn.addEventListener('click', () => {
    const questions = [
        { q: "What is 2+2?", a: "4" },
        { q: "Capital of France?", a: "Paris" },
        { q: "What color is the sky?", a: "Blue" }
    ];
    const rand = questions[Math.floor(Math.random() * questions.length)];
    const answer = prompt(rand.q);
    if (answer && answer.toLowerCase() === rand.a.toLowerCase()) {
        const earned = 25000;
        points += earned;
        gameOutput.textContent = `Correct! You earned ${earned} pts.`;
    } else {
        gameOutput.textContent = `Wrong! No points earned.`;
    }
    updateBalance();
});

updateBalance();
