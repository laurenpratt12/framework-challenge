
// Get the settings form
let form = document.getElementById("settingsForm");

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
