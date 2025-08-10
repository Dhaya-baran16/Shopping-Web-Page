// Example for adding dynamic notifications
setTimeout(function() {
    alert("Someone just bought Rose Gold Earrings!");
}, 2000);
// Countdown Timer
function countdownTimer() {
    const endTime = new Date().getTime() + 360 * 24 * 60 * 60 * 1000; // 360 Days
    function updateTimer() {
        const now = new Date().getTime();
        const distance = endTime - now;
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
        if (distance < 0) {
            clearInterval(timer);
            document.getElementById('timer').textContent = "EXPIRED";
        }
    }
    updateTimer();
    const timer = setInterval(updateTimer, 1000);
}
countdownTimer();