
function showError(elementId, messageText) {
    let errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = messageText;
        errorElement.style.display = "block";
    }
}
function clearError(elementId) {
    let errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = "";
        errorElement.style.display = "none";
    }
}
function getSavedUsers() {
    let savedData = localStorage.getItem("appUsers");
    if (savedData) {
        return JSON.parse(savedData);
    } else {
        return [];
    }
}
let signupForm = document.getElementById("signup-form");
if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
        event.preventDefault(); // Stop page from refreshing
        clearError("signup-error");
        let inputIdentity = document.getElementById("signup-identity").value.trim().toLowerCase();
        let inputPassword = document.getElementById("signup-password").value;
        let isLongEnough = inputPassword.length >= 9;
        let hasUppercase = /[A-Z]/.test(inputPassword);
        let hasNumber = /[0-9]/.test(inputPassword);
        if (isLongEnough === false || hasUppercase === false || hasNumber === false) {
            showError("signup-error", "Password must be at least 9 characters long, contain 1 uppercase letter, and 1 number.");
            return; // Stop form submission
        }
        let usersList = getSavedUsers();
        let userAlreadyExists = false;

        for (let i = 0; i < usersList.length; i++) {
            if (usersList[i].identity === inputIdentity) {
                userAlreadyExists = true;
                break;
            }
        }
        if (userAlreadyExists === true) {
            showError("signup-error", "This phone number or email is already registered!");
            return;
        }
        let newUser = {
            identity: inputIdentity,
            password: inputPassword
        };

        usersList.push(newUser);
        localStorage.setItem("appUsers", JSON.stringify(usersList));

        alert("Account created successfully! Redirecting to login...");
        window.location.href = "login.html";
    });
}
let loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault(); // Stop page from refreshing
        clearError("login-error");
        let inputIdentity = document.getElementById("login-identity").value.trim().toLowerCase();
        let inputPassword = document.getElementById("login-password").value;
        let usersList = getSavedUsers();
        let foundUser = null;

        for (let i = 0; i < usersList.length; i++) {
            if (usersList[i].identity === inputIdentity && usersList[i].password === inputPassword) {
                foundUser = usersList[i];
                break;
            }
        }

        if (foundUser !== null) {
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("currentUser", foundUser.identity);
            window.location.href = "home.html";
        } else {
            showError("login-error", "Invalid phone/email or password!");
        }
    });
}


let userDisplay = document.getElementById("user-display");

if (userDisplay) {
    let isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true") {
        window.location.href = "login.html";
    } else {
        let currentUser = localStorage.getItem("currentUser");
        userDisplay.textContent = "User: " + currentUser;
    }

    let logoutButton = document.getElementById("logout-btn");
    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            localStorage.removeItem("isLoggedIn");
            localStorage.removeItem("currentUser");
            window.location.href = "login.html";
        });
    }
}