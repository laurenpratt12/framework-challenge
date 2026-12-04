
// Get the settings form
const form = document.getElementById("settingsForm");

// Save button
form.addEventListener("submit", function(event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Show a message
    alert("Your settings have been saved!");

});

// Reset button
form.addEventListener("reset", function() {

    // Show a message
    alert("Your settings have been reset!");

});


// Light and dark mode

// Get the theme button and its elements
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");

// Get the HTML page
const page = document.documentElement;

// Check if a theme was saved before
const savedTheme = localStorage.getItem("ironHouseTheme");

// Use the saved theme, or light mode if there isn't one
page.setAttribute("data-theme", savedTheme || "light");


// Update the theme button
function updateThemeButton() {

    // Check if dark mode is currently on
    const darkModeIsOn = page.getAttribute("data-theme") === "dark";

    if (darkModeIsOn) {

        // Change button to light mode
        themeIcon.className = "bi bi-sun";
        themeText.textContent = "Light mode";

        themeToggle.setAttribute("aria-label", "Switch to light mode");
        themeToggle.setAttribute("title", "Switch to light mode");

    } else {

        // Change button to dark mode
        themeIcon.className = "bi bi-moon-stars";
        themeText.textContent = "Dark mode";

        themeToggle.setAttribute("aria-label", "Switch to dark mode");
        themeToggle.setAttribute("title", "Switch to dark mode");

    }
}


// Set the button when the page first loads
updateThemeButton();


// Switch between light and dark mode when clicked
themeToggle.addEventListener("click", function() {

    // Get the current theme
    const currentTheme = page.getAttribute("data-theme");

    // Switch to the opposite theme
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    // Apply the new theme
    page.setAttribute("data-theme", newTheme);

    // Save the theme so it stays after refreshing
    localStorage.setItem("ironHouseTheme", newTheme);

    // Update the button
    updateThemeButton();

});
