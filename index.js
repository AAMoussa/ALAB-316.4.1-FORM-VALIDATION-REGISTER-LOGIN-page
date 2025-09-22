// cache the form elements

const regForm = document.getElementById("registration");
const loginForm = document.getElementById("login");
const errorDisplay = document.getElementById("errorDisplay");


// Define the necessary functions

function showError(el, msg) {
    errorDisplay.className = "";
    errorDisplay.style.display = "block";
    errorDisplay.textContent = msg;
    el.focus();
}

function showSuccess(msg) {
    errorDisplay.className = "success";
    errorDisplay.style.display = "block";
    errorDisplay.textContent = msg;
}

function clearError() {
    errorDisplay.className = "";
    errorDisplay.style.display = "none";
    errorDisplay.textContent = "";
}

function getUsers() {
    return JSON.parse(localStorage.getItem("users") || "[]");
}

function saveUsers(user) {
    const users = getUsers();
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
}
// FIRST EVENT LISTENER......................................
// Create and attach an event listener to the Register button

regForm.addEventListener("submit", function (e) {
    e.preventDefault(); //stops the browser from actually submitting the form and reloading the page (so we can validate first).
    clearError();  //function that will remove any previous errors messages.

    const usernameEl = regForm.elements["username"]; // this gets the input element with the name username.
    const emailEl = regForm.elements["email"]; // gets the input element with the name email.
    const passwordEl = regForm.elements["password"];
    const passwordCheckEl = regForm.elements["passwordCheck"];
    const termsEl = regForm.elements["terms"];

    const username = usernameEl.value.trim();
    const email = emailEl.value.trim().toLowerCase();
    const password = passwordEl.value;
    const passwordCheck = passwordCheckEl.value;

    // Username validation
    if (!username) {
         return showError(usernameEl, "Username cannot be blank.");
    }
    if (username.length < 4){
         return showError(usernameEl, "Username must ne at least 4 characters.");
    }
    if (new Set(username).size < 2) { 
        return showError(usernameEl, "Username must be atleast 4 characters.");
    }
    if (/[^a-zA-Z0-9]/.test(username)){
        return showError(usernameEl, "Username must not contain special characters or whitespace.");
    }

    const users = getUsers();
    if (users.some( u => u.username === username.toLowerCase())) {
        return showError(usernameEl, "That username is already taken.");
    }

    ////////////////////////
    
    // Email validation

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        return showError(emailEl, "Email must be valid.");
    }
    if (email.endsWith("@example.com")) {
    return showError(emailEl, "Email must not be from example.com.");
    }

    // Password validation
    if (password.length < 12){
        return showError(passwordEl, "Password must be at least 12 characters.");
    }
    if (!/[a-z]/.test(password) || !/[A-Z]/.test(password)) {
        return showError(passwordEl, "Password must include uppercase and lowercase letters.");
    }
    if (!/\d/.test(password)) {
        return showError(passwordEl, "Password must include a number.");
    }
    if (!/[!@#$%^&*(),.?\":{}|<>]/.test(password)) {
        return showError(passwordEl, "Password must include a special character.");
    }
    if (/password/i.test(password)) {
        return showError(passwordEl, 'Password cannot contain the word "password".');
    }
    if (password.toLowerCase().includes(username.toLowerCase())) {
        return showError(passwordEl, "Password cannot contain the username.");
    }
    if (password !== passwordCheck) {
        return showError(passwordCheckEl, "Passwords must match.");
    }

    if (!termsEl.checked) {
        return showError(termsEl, "You must accept the terms and conditions.");
    }

    const newUser = {
        username: username.toLowerCase(),
        email: email,
        password: password
    };

    saveUsers(newUser);
    regForm.reset();
    showSuccess("Registration successful!");

});

// SECOND EVENT LISTENER......................................
// Create and attach an event listener to the login button

loginForm.addEventListener("submit", function (e) {
    e.preventDefault(); //stops the browser from actually submitting the form and reloading the page (so we can validate first).
    clearError();

    const usernameEl = loginForm.elements["username"]; // this gets the input element with the name username.
    const passwordEl = loginForm.elements["password"];
    const persistEl = loginForm.elements["persist"];

    const username = usernameEl.value.trim().toLowerCase();
    const password = passwordEl.value;

    if (!username) {
        return showError(usernameEl, "Username cannot be blank.");
    }
    if (!password) {
        return showError(passwordEl, "password cannot be blank.");
    }

    const users = getUsers();
    const user = users.find( u => u.username === username);

    if (!user) {
        return showError(usernameEl, "Username does not exist.");
    }
    if (user.password !== password) {
        return showError(passwordEl, "Incorrect password.");
    }
    // Debugging the persist checkbox value
    console.log('Persist checkbox checked BEFORE RESET:', persistEl.checked); // <-- Debug here

    showSuccess(persistEl.checked ? "Login successful!!! (Hey You will stay logged in)" : "Login successful!");
    loginForm.reset();
    // Debugging the persist checkbox value
    console.log('Persist checkbox checked AFTER RESET:', persistEl.checked); // <-- Debug here
    // showSuccess(persistEl.checked ? "Login successful!!! (You will stay logged in)" : "Login successful!"); moved this line up before reset
});