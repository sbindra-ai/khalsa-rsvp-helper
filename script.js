// Get references to the form and page elements
const rsvpForm = document.getElementById("rsvp-form");
const parentNameInput = document.getElementById("parent-name");
const guestCountInput = document.getElementById("guest-count");
const rsvpButton = document.getElementById("rsvp-button");
const resetButton = document.getElementById("reset-button");
const statusMessage = document.getElementById("status-message");

// Handle RSVP button click (form submit)
rsvpForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const parentName = parentNameInput.value.trim();
  const guestCountText = guestCountInput.value.trim();
  const guestCount = Number(guestCountText);

  // Clear previous message styles
  statusMessage.classList.remove("error", "success");

  // Check if parent name is missing
  if (parentName === "") {
    statusMessage.textContent = "Please enter your name.";
    statusMessage.classList.add("error");
    return;
  }

  // Check if guest count is missing or less than 1
  if (guestCountText === "" || guestCount < 1) {
    statusMessage.textContent = "Please enter number of guests.";
    statusMessage.classList.add("error");
    return;
  }

  // Show success message
  const guestWord = guestCount === 1 ? "guest" : "guests";
  statusMessage.textContent =
    "Thank you, " +
    parentName +
    ". Your RSVP for " +
    guestCount +
    " " +
    guestWord +
    " is recorded for this prototype.";
  statusMessage.classList.add("success");

  // Update button text and disable it after successful RSVP
  rsvpButton.textContent = "RSVP Submitted";
  rsvpButton.disabled = true;
});

// Handle Reset button click
resetButton.addEventListener("click", function () {
  rsvpForm.reset();
  statusMessage.textContent = "";
  statusMessage.classList.remove("error", "success");
  rsvpButton.textContent = "RSVP";
  rsvpButton.disabled = false;
});
