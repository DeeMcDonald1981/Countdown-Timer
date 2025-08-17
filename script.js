const mainForm = document.getElementById('main-form');
const timeInput = document.getElementById('delay'); // Assuming 'delay' ID is now for countdown time
const outputDisplay = document.getElementById('output');
const countdownElement = document.getElementById('countdown');
const errorElement = document.getElementById('error-message');

let countdownTimerId = null;

// --- Core Functions ---

function startCountdown(seconds) {
    let remainingTime = seconds;
    countdownElement.textContent = remainingTime;

    countdownTimerId = setInterval(() => {
        remainingTime--;
        countdownElement.textContent = Math.max(0, remainingTime);

        if (remainingTime <= 0) {
            clearInterval(countdownTimerId);
            countdownTimerId = null;

            const completeMsg = document.createElement('div');
            completeMsg.textContent = 'Countdown Finished!';
            outputDisplay.appendChild(completeMsg);
        }
    }, 1000);
}

function resetTimersAndDisplay() {
    if (countdownTimerId) {
        clearInterval(countdownTimerId);
        countdownTimerId = null;
    }

    outputDisplay.innerHTML = '';
    countdownElement.textContent = '';

    if (errorElement) {
        errorElement.textContent = '';
    }
}

// --- Event Handler ---

function handleFormSubmit(e) {
    e.preventDefault();
    resetTimersAndDisplay();

    const durationSeconds = parseInt(timeInput.value, 10);

    if (isNaN(durationSeconds) || durationSeconds <= 0) {
        if (errorElement) {
            errorElement.textContent = 'Please enter a valid positive number for the duration.';
        } else {
            alert('Please enter a valid positive number for the duration.');
        }
        return;
    }

    startCountdown(durationSeconds);
}

// --- Event Listener ---

mainForm.addEventListener('submit', handleFormSubmit);
