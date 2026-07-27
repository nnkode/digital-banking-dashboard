// Check if script.js is loading. Alert creates a pop-up
alert("script.js loaded");

// Find the canvas element in the HTML
const canvas = document.getElementById("spendingChart");

// Draw a customized monthly spending line chart
new Chart(canvas, {
    type: "line",

    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],

        datasets: [{
            label: "Spending ($)",
            data: [450, 620, 510, 700, 580, 640],
            borderColor: "#1f3c88",
            backgroundColor: "rgba(31, 60, 136, 0.2)",
            borderWidth: 3,
            fill: true
        }]
    }
});

// Find the bell button and the notification count
const notificationButton = document.getElementById("notificationButton");
const notificationCount = document.getElementById("notificationCount");

// Store the current notification count
let count = 3;

// Change the notification count when the bell is clicked
notificationButton.addEventListener("click", function () {

    // Decrease the count by 1 (no negatives)
    if (count > 0) {
        count = count - 1;
    }

    // Show the value stored in the variable count
    notificationCount.textContent = count;
});

// Find the dark mode button
const darkModeButton = document.getElementById("darkModeButton");

// Toggle dark mode when clicked (works like a light switch)
darkModeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});




// Show/log/print a message on Console when the page finishes loading
console.log("Dashboard Loaded!");