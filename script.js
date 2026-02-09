console.log("Escape Room Loaded");

// Helper to safe-get element and warn if missing
function $(selector) {
    const el = document.querySelector(selector);
    if (!el) console.warn('Missing element for selector:', selector);
    return el;
}

// LeBron Easter Egg
const lebronFlash = $('#lebron-flash');
const lebronSound = $('#lebron-sound');

if (lebronFlash && lebronSound) {
    lebronFlash.addEventListener('click', function() {
        lebronSound.play();
        lebronFlash.classList.remove('show');
    });
}

// Show LeBron on room image click
const roomImage = $('#room-image');
if (roomImage && lebronFlash && lebronSound) {
    roomImage.addEventListener('click', function() {
        lebronFlash.classList.add('show');
        lebronSound.currentTime = 0;
        lebronSound.play().catch(error => console.log('Sound playback error:', error));
    });
}

const firstClue = $('.clue');
const secretMessage = $('#secret-message');
if (firstClue && secretMessage) {
    firstClue.addEventListener('click', function() {
        secretMessage.style.display = "block";
    });
}

const submitButton = $('#submit-code');
const doorCodeInput = $('#door-code');
const codeResult = $('#code-result');

const SECRET_CODE = "1234";

function checkCode() {
    if (!doorCodeInput || !codeResult) return;
    const code = doorCodeInput.value.trim();

    if (code === SECRET_CODE) {
        codeResult.textContent = "Click! The door unlocks. You're free... for now.";
        codeResult.style.color = "limegreen";
    } else {
        codeResult.textContent = "The lock buzzes. Wrong code.";
        codeResult.style.color = "red";
    }
}

if (submitButton) {
    submitButton.addEventListener('click', checkCode);
}

// Allow pressing Enter in the input to submit the code
if (doorCodeInput) {
    doorCodeInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            // prevent any unexpected form submission behavior
            e.preventDefault();
            if (submitButton) submitButton.click();
            else checkCode();
        }
    });
}