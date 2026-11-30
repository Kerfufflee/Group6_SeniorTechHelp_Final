// Member 2: Simple appointment form. No data is sent or stored.
const form = document.getElementById("appointment-form");
const nameInput = document.getElementById("customer-name");
const membershipIdInput = document.getElementById("membership-id");
const phoneInput = document.getElementById("phone");
const meetingInput = document.getElementById("meeting-type");
const addressInput = document.getElementById("address");
const emailInput = document.getElementById("email");
const dateInput = document.getElementById("appointment-date");
const timeInput = document.getElementById("appointment-time");
const problemInput = document.getElementById("problem");
const statusMessage = document.getElementById("appointment-status");
const confirmation = document.getElementById("confirmation");

// Use the device's local date, rather than a date in a different time zone.
function todayString() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return today.getFullYear() + "-" + month + "-" + day;
}

function clearConfirmation() {
  confirmation.hidden = true;
  statusMessage.textContent = "";
  statusMessage.className = "message";
  const summaryIds = ["summary-name", "summary-membership-id", "summary-phone", "summary-type", "summary-address", "summary-email", "summary-date", "summary-time", "summary-problem", "next-step"];
  for (const id of summaryIds) {
    document.getElementById(id).textContent = "";
  }
}

function clearValidation() {
  for (const input of [nameInput, phoneInput, addressInput, dateInput, problemInput]) {
    input.setCustomValidity("");
  }
}

function updateMeetingFields() {
  const isInPerson = meetingInput.value === "in-person";
  const isVideo = meetingInput.value === "video";
  document.getElementById("address-field").hidden = !isInPerson;
  addressInput.required = isInPerson;
  addressInput.disabled = !isInPerson;
  document.getElementById("email-field").hidden = !isVideo;
  emailInput.required = isVideo;
  emailInput.disabled = !isVideo;

  let help = "Choose the option that is most comfortable for you.";
  if (meetingInput.value === "in-person") {
    help = "Enter the address where you would like to meet. This demo does not arrange a visit.";
  } else if (meetingInput.value === "phone") {
    help = "Choose this for help by phone. You do not need a camera or video-call account.";
  } else if (isVideo) {
    help = "Enter an example email address below for your online meeting request.";
  }
  document.getElementById("meeting-help").textContent = help;
  clearConfirmation();
}

function showError(text, input) {
  confirmation.hidden = true;
  // Show the explanation beside the field as well as below the form.
  input.setCustomValidity(text);
  input.reportValidity();
  statusMessage.textContent = text;
  statusMessage.className = "message error";
  input.focus();
}

meetingInput.addEventListener("change", updateMeetingFields);
form.addEventListener("input", function () {
  clearValidation();
  clearConfirmation();
});
form.addEventListener("change", function () {
  clearValidation();
  clearConfirmation();
});

// The browser checks required fields and email formatting before submission.
form.addEventListener("invalid", function () {
  confirmation.hidden = true;
  statusMessage.textContent = "Please check the required fields.";
  statusMessage.className = "message error";
}, true);

form.addEventListener("submit", function (event) {
  event.preventDefault(); // Keep entered details on this page.
  clearConfirmation();
  dateInput.min = todayString();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  if (nameInput.value.trim() === "") {
    showError("Please enter your name, not just spaces.", nameInput);
    return;
  }
  if (/[0-9]/.test(nameInput.value)) {
    showError("Please enter a name without numbers.", nameInput);
    return;
  }
  const phoneDigits = phoneInput.value.replace(/\D/g, "");
  if (phoneDigits.length < 7 || phoneDigits.length > 15 || /[^0-9+().\s-]/.test(phoneInput.value)) {
    showError("Please enter a phone number with 7 to 15 digits. Spaces, +, parentheses, and hyphens are allowed.", phoneInput);
    return;
  }
  if (problemInput.value.trim() === "") {
    showError("Please tell us what you need help with.", problemInput);
    return;
  }
  if (meetingInput.value === "in-person" && addressInput.value.trim() === "") {
    showError("Please enter the meeting address, not just spaces.", addressInput);
    return;
  }

  // A same-day time must also be in the future.
  const requestedDate = new Date(dateInput.value + "T" + timeInput.value + ":00");
  if (dateInput.value < todayString() || !Number.isFinite(requestedDate.getTime()) || requestedDate <= new Date()) {
    showError("Please choose a date and time in the future.", dateInput);
    return;
  }

  const meetingNames = {
    "in-person": "In person",
    "phone": "Phone call",
    "video": "Online video meeting"
  };
  // textContent displays typed information as plain text, not HTML.
  document.getElementById("summary-name").textContent = nameInput.value.trim();
  const membershipId = membershipIdInput.value.trim();
  document.getElementById("summary-membership-id-label").hidden = membershipId === "";
  document.getElementById("summary-membership-id").hidden = membershipId === "";
  document.getElementById("summary-membership-id").textContent = membershipId;
  document.getElementById("summary-phone").textContent = phoneInput.value.trim();
  document.getElementById("summary-type").textContent = meetingNames[meetingInput.value];
  document.getElementById("summary-address-label").hidden = meetingInput.value !== "in-person";
  document.getElementById("summary-address").hidden = meetingInput.value !== "in-person";
  document.getElementById("summary-address").textContent = meetingInput.value === "in-person" ? addressInput.value.trim() : "";
  document.getElementById("summary-email-label").hidden = meetingInput.value !== "video";
  document.getElementById("summary-email").hidden = meetingInput.value !== "video";
  document.getElementById("summary-email").textContent = meetingInput.value === "video" ? emailInput.value.trim() : "";
  document.getElementById("summary-date").textContent = requestedDate.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  document.getElementById("summary-time").textContent = timeInput.options[timeInput.selectedIndex].text + " (your device's local time)";
  document.getElementById("summary-problem").textContent = problemInput.value.trim();

  let nextStep = "For a real phone appointment, the team would call the number you provided.";
  if (meetingInput.value === "in-person") {
    nextStep = "For a real in-person appointment, the team would contact you to agree on a meeting location.";
  } else if (meetingInput.value === "video") {
    nextStep = "For a real online appointment, the team would send meeting instructions to your email address.";
  }
  document.getElementById("next-step").textContent = nextStep;
  statusMessage.textContent = "Your demo request is ready below. Nothing has been sent or booked.";
  confirmation.hidden = false;
  confirmation.focus();
});

function resetPage() {
  form.reset();
  clearValidation();
  dateInput.min = todayString();
  updateMeetingFields();
}

document.getElementById("clear-form").addEventListener("click", function () {
  resetPage();
  nameInput.focus();
});

// Reset on reload or when returning with the browser's Back button.
window.addEventListener("pageshow", resetPage);
dateInput.min = todayString();
document.getElementById("submit-request").disabled = false;
