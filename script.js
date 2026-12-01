// ==========================================
// 1. Button Changes Content
// ==========================================
const funFactBtn = document.getElementById("funFactBtn");
const welcomeHeading = document.getElementById("welcomeHeading");
const welcomeText = document.getElementById("welcomeText");

let showingFact = false;

funFactBtn.addEventListener("click", () => {
  showingFact = !showingFact;

  if (showingFact) {
    welcomeHeading.textContent = "Did you know?";
    welcomeText.textContent =
      "Insomniac Games developed both Marvel's Spider-Man and Marvel's Wolverine!";
    funFactBtn.textContent = "Back to Welcome Message";
  } else {
    welcomeHeading.textContent = "Welcome to my webpage!";
    welcomeText.textContent = "Here are a few things I enjoy doing in my free time.";
    funFactBtn.textContent = "Show Gaming Fun Fact";
  }
});

// ==========================================
// 2. Style Changes in Real Time on Input
// ==========================================
const aboutCard = document.getElementById("about");
const cardColorInput = document.getElementById("cardColorInput");

cardColorInput.addEventListener("input", (event) => {
  const chosenColor = event.target.value.trim();

  // Updates the card's background color in real time as the user types
  aboutCard.style.backgroundColor = chosenColor;
});

// ==========================================
// 3. Dynamic List (Add & Bonus Remove)
// ==========================================
const hobbiesList = document.getElementById("hobbiesList");
const newHobbyInput = document.getElementById("newHobbyInput");
const addHobbyBtn = document.getElementById("addHobbyBtn");

// Attach remove functionality to the 3 starter hobbies
const initialRemoveButtons = document.querySelectorAll(".remove-hobby-btn");
initialRemoveButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const listItem = button.parentElement;
    hobbiesList.removeChild(listItem);
  });
});

// Function to create and append a new hobby item
function addNewHobby() {
  const hobbyText = newHobbyInput.value.trim();

  // Prevent adding blank items
  if (hobbyText === "") {
    return;
  }

  // Create elements using createElement
  const listItem = document.createElement("li");
  const hobbySpan = document.createElement("span");
  const removeBtn = document.createElement("button");

  hobbySpan.textContent = hobbyText;
  removeBtn.textContent = "Remove";
  removeBtn.type = "button";
  removeBtn.classList.add("remove-hobby-btn");

  // Bonus: Allow removing the newly added item
  removeBtn.addEventListener("click", () => {
    hobbiesList.removeChild(listItem);
  });

  // Assemble and append to the list using appendChild
  listItem.appendChild(hobbySpan);
  listItem.appendChild(removeBtn);
  hobbiesList.appendChild(listItem);

  // Clear input and keep focus for quick entry
  newHobbyInput.value = "";
  newHobbyInput.focus();
}

addHobbyBtn.addEventListener("click", addNewHobby);

// Allow pressing "Enter" inside the input field to add a hobby
newHobbyInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addNewHobby();
  }
});

// ==========================================
// 4. Accessible contact form validation
// ==========================================
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const requiredFields = [
  {
    input: document.getElementById("contactName"),
    error: document.getElementById("contactNameError"),
    label: "Name",
  },
  {
    input: document.getElementById("contactEmail"),
    error: document.getElementById("contactEmailError"),
    label: "Email",
  },
  {
    input: document.getElementById("contactSubject"),
    error: document.getElementById("contactSubjectError"),
    label: "Favorite game or hobby",
  },
  {
    input: document.getElementById("contactMessage"),
    error: document.getElementById("contactMessageError"),
    label: "Message",
  },
];

function showFieldError(field, message) {
  field.error.textContent = message;
  field.input.setAttribute("aria-invalid", "true");
}

function clearFieldError(field) {
  field.error.textContent = "";
  field.input.removeAttribute("aria-invalid");
}

// Clear the visible error as soon as the user starts correcting that field.
requiredFields.forEach((field) => {
  field.input.addEventListener("input", () => {
    clearFieldError(field);
    formStatus.textContent = "";
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  let firstInvalidField = null;

  requiredFields.forEach((field) => {
    const value = field.input.value.trim();
    if (!value) {
      showFieldError(field, `${field.label} is required.`);
      firstInvalidField ??= field.input;
    } else if (field.input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      showFieldError(field, "Enter a valid email address, such as name@example.com.");
      firstInvalidField ??= field.input;
    } else {
      clearFieldError(field);
    }
  });

  if (firstInvalidField) {
    formStatus.textContent = "Please correct the highlighted fields.";
    firstInvalidField.focus();
    return;
  }

  formStatus.textContent = "Thanks! Your message is ready to send.";
  contactForm.reset();
});

// ==========================================
// 5. Bonus: Fetch a public random-fact API
// ==========================================
const factBtn = document.getElementById("factBtn");
const factResult = document.getElementById("factResult");

factBtn.addEventListener("click", async () => {
  factBtn.disabled = true;
  factResult.textContent = "Loading a fun fact…";

  try {
    const response = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random?language=en");
    if (!response.ok) {
      throw new Error(`Request failed (${response.status}).`);
    }

    const data = await response.json();
    factResult.textContent = data.text || "No fact was returned. Please try again.";
  } catch (error) {
    factResult.textContent = "Sorry, the fun fact could not be loaded. Please try again later.";
    console.error("Fun fact request failed:", error);
  } finally {
    factBtn.disabled = false;
  }
});
