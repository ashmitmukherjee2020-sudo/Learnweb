// This variable stores the current number of clicks.
let clicks = 0;

// Find the HTML elements we want JavaScript to control.
const counter = document.getElementById("counter");
const addButton = document.getElementById("add-button");
const resetButton = document.getElementById("reset-button");

// Update the number shown on the page.
function updateCounter() {
    counter.textContent = clicks;
}

// When the Add one button is clicked, increase the number.
addButton.addEventListener("click", function () {
    clicks = clicks + 1;
    updateCounter();
});

// When Reset is clicked, set the number back to zero.
resetButton.addEventListener("click", function () {
    clicks = 0;
    updateCounter();
});
