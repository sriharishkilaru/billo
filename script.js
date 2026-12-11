
// TWO LIVE LOVE TIMERS ❤️

// Dates use local browser time (India time if opened in India).

const firstMet = new Date(2025, 10, 20, 0, 0, 0);
const startedDating = new Date(2026, 9, 1, 0, 0, 0);

function updateTimer(elementId, startDate) {

    const now = new Date();

    let difference = Math.max(0, now - startDate);

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    const values = [
        days,
        String(hours).padStart(2, '0'),
        String(minutes).padStart(2, '0'),
        String(seconds).padStart(2, '0')
    ];

    const timer = document.getElementById(elementId);

    timer.querySelectorAll('.time-unit strong')
        .forEach((number, index) => {
            number.textContent = values[index];
        });
}

function updateBothTimers() {

    updateTimer('meetingTimer', firstMet);

    updateTimer('datingTimer', startedDating);

}

// Update immediately and every second.

updateBothTimers();

setInterval(updateBothTimers, 1000);
