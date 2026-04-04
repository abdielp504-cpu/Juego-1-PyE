// State Variables
let stats = {
    total: 0,
    heads: 0,
    tails: 0,
    userHits: 0
};

let userChoice = 'cara'; // Default selection
let isFlipping = false;

// DOM Elements
const coin = document.getElementById('coin');
const tossOnceBtn = document.getElementById('tossOnce');
const tossMultiBtn = document.getElementById('tossMulti');
const historyLog = document.getElementById('historyLog');
const choiceBtns = document.querySelectorAll('.choice-btn');

// Elements for Stats
const totalTossesEl = document.getElementById('totalTosses');
const headsCountEl = document.getElementById('headsCount');
const tailsCountEl = document.getElementById('tailsCount');
const userHitsEl = document.getElementById('userHits');
const accuracyEl = document.getElementById('accuracy');
const headsPercentEl = document.getElementById('headsPercent');
const tailsPercentEl = document.getElementById('tailsPercent');
const probabilityFill = document.getElementById('probabilityFill');

// Choice Selection Logic
choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        choiceBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        userChoice = btn.getAttribute('data-choice');
    });
});

// Single Toss Logic
tossOnceBtn.addEventListener('click', () => {
    if (isFlipping) return;
    performToss(true);
});

// 20x Toss Logic
tossMultiBtn.addEventListener('click', () => {
    if (isFlipping) return;
    
    // Perform 20 tosses rapidly
    let count = 0;
    const interval = setInterval(() => {
        performToss(false); // No animation for batch to keep it fast
        count++;
        if (count >= 20) clearInterval(interval);
    }, 50);
});

function performToss(withAnimation = true) {
    const result = Math.random() < 0.5 ? 'cara' : 'cruz';
    
    if (withAnimation) {
        animateCoin(result);
        // Wait for animation to finish before updating stats for visual sync
        setTimeout(() => updateStats(result), 1000);
    } else {
        updateStats(result);
    }
}

function animateCoin(result) {
    isFlipping = true;
    coin.classList.remove('flipping');
    void coin.offsetWidth; // Trigger reflow
    
    // Calculate rotation: heads = 0 deg, tails = 180 deg
    // We add multiple rotations for the effect
    const rotation = result === 'cara' ? 0 : 180;
    coin.style.setProperty('--rotation', `${1800 + rotation}deg`);
    coin.classList.add('flipping');

    setTimeout(() => {
        isFlipping = false;
    }, 1000);
}

function updateStats(result) {
    stats.total++;
    if (result === 'cara') stats.heads++;
    else stats.tails++;

    if (result === userChoice) {
        stats.userHits++;
    }

    // Update UI
    totalTossesEl.textContent = stats.total;
    headsCountEl.textContent = stats.heads;
    tailsCountEl.textContent = stats.tails;
    userHitsEl.textContent = stats.userHits;

    const accuracy = ((stats.userHits / stats.total) * 100).toFixed(1);
    accuracyEl.textContent = `${accuracy}%`;

    const headsP = ((stats.heads / stats.total) * 100).toFixed(1);
    const tailsP = (100 - headsP).toFixed(1);

    headsPercentEl.textContent = `${headsP}%`;
    tailsPercentEl.textContent = `${tailsP}%`;
    probabilityFill.style.width = `${headsP}%`;

    addToHistory(result);
}

function addToHistory(result) {
    // Remove empty message if it exists
    const emptyMsg = historyLog.querySelector('.empty-msg');
    if (emptyMsg) emptyMsg.remove();

    const item = document.createElement('div');
    item.className = `history-item ${result}`;
    item.textContent = result === 'cara' ? 'H' : 'T';
    
    // Add to start of log
    historyLog.prepend(item);

    // Keep only last 50 for performance
    if (historyLog.children.length > 50) {
        historyLog.removeChild(historyLog.lastChild);
    }
}
