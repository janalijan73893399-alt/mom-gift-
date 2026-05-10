let userName = '';

// Page Navigation
function goToPage1() {
    showPage('page1');
    document.getElementById('nameInput').value = '';
}

function goToPage2() {
    userName = document.getElementById('nameInput').value.trim();
    if(userName === '') {
        alert('Naam likhna zaruri hai bhi! 😊');
        return;
    }
    document.getElementById('welcomeText').innerText = `${userName}, Aap Ke Liye Gift!`;
    showPage('page2');
    playMusic();
}

function goToPage3() {
    document.getElementById('finalName').innerText = `Pyare ${userName}`;
    document.getElementById('giftMessage').innerText = `${userName}, Long Life & Lots of Happiness!`;
    showPage('page3');
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0,0);
}

// Gift Box Confetti
function openGift() {
    confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#e73c7e', '#23a6d5', '#ffd700', '#ff69b4']
    });
    setTimeout(() => {
        alert('Surprise! Teddy aap se milne ko betab hai 💝');
    }, 300);
}

// Teddy Voice
function speakMessage() {
    const msg = new SpeechSynthesisUtterance(`Dear ${userName}, Allah aap ko lambi zindagi aur dher saari khushiyan de. Teddy loves you!`);
    msg.lang = 'en-IN';
    msg.rate = 0.9;
    speechSynthesis.speak(msg);
}

// Background Music
function playMusic() {
    try { 
        document.getElementById('bgMusic').play(); 
    } catch(e) {
        console.log('Music autoplay blocked by browser');
    }
}

// Enter key se bhi submit ho jaye
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('nameInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            goToPage2();
        }
    });
});