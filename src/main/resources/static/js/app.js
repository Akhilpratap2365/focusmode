
const timerDisplay = document.getElementById("timer");
const timerStatus = document.getElementById("timer-status");
const startButton = document.getElementById("start-btn");
const stopButton = document.getElementById("stop-btn");
const sessionList = document.getElementById("session-list");

const SESSION_DURATION = 25 * 60;

let remainingSeconds = SESSION_DURATION;
let timerInterval = null;
let sessionStartedAt = null;

function updateTimerDisplay() {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function addSession(duration, completed) {
    const emptyMessage = sessionList.querySelector(".empty-state");

    if (sessionList.classList.contains("empty-state")) {
        sessionList.classList.remove("empty-state");
        sessionList.textContent = "";
    }

    const session = document.createElement("div");
    session.className = "policy-row";

    const details = document.createElement("div");
    const title = document.createElement("strong");
    const description = document.createElement("p");

    title.textContent = completed ? "Focus session completed" : "Focus session stopped";
    description.className = "muted";
    description.textContent =
        new Date().toLocaleString() + " · " + Math.floor(duration / 60) + " minutes";

    details.appendChild(title);
    details.appendChild(description);

    const status = document.createElement("span");
    status.className = "policy-status";
    status.textContent = completed ? "Completed" : "Stopped";

    session.appendChild(details);
    session.appendChild(status);

    sessionList.prepend(session);
}

function finishSession(completed) {
    if (timerInterval === null) {
        return;
    }

    clearInterval(timerInterval);
    timerInterval = null;

    const elapsedSeconds = SESSION_DURATION - remainingSeconds;

    if (elapsedSeconds > 0) {
        addSession(elapsedSeconds, completed);
    }

    if (completed) {
        remainingSeconds = 0;
        timerStatus.textContent = "Great work! Focus session completed.";
    } else {
        timerStatus.textContent = "Session stopped. Take a break!";
    }

    startButton.disabled = false;
    startButton.textContent = "Start Focus";

    updateTimerDisplay();
}

function startSession() {
    if (timerInterval !== null) {
        return;
    }

    if (remainingSeconds <= 0) {
        remainingSeconds = SESSION_DURATION;
    }

    sessionStartedAt = Date.now();
    timerStatus.textContent = "Focus session in progress";
    startButton.disabled = true;
    startButton.textContent = "Focusing...";

    timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - sessionStartedAt) / 1000);
        remainingSeconds = Math.max(0, remainingSeconds - (elapsed - (SESSION_DURATION - remainingSeconds)));

        if (remainingSeconds <= 0) {
            finishSession(true);
            return;
        }

        updateTimerDisplay();
    }, 1000);
}

function stopSession() {
    if (timerInterval === null) {
        timerStatus.textContent = "No active focus session";
        return;
    }

    finishSession(false);
}

startButton.addEventListener("click", startSession);
stopButton.addEventListener("click", stopSession);

updateTimerDisplay();
