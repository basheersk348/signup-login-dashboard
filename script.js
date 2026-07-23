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
        event.preventDefault(); // Stop form from re-loading page
        clearError("signup-error");

        let inputEmail = document.getElementById("signup-email").value.trim().toLowerCase();
        let inputPassword = document.getElementById("signup-password").value;
        let confirmPassword = document.getElementById("signup-confirm-password").value;

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailPattern.test(inputEmail) === false) {
            showError("signup-error", "Please enter a valid email address (e.g. user@gmail.com).");
            return;
        }
        function showError(elementId, messageText) {
            let errorElement = document.getElementById(elementId);
            if (errorElement) {
                errorElement.textContent = messageText;
                errorElement.style.color = "#e11d48"; 
                errorElement.style.display = "block";
            }
        }
        function showError(elementId, messageText) {
            let errorElement = document.getElementById(elementId);
            if (errorElement) {
                errorElement.textContent = messageText;
                errorElement.style.color = "#dc2626";
                errorElement.style.display = "block";
                errorElement.classList.remove("shake-error");
                void errorElement.offsetWidth;
                errorElement.classList.add("shake-error");
            }
        }
        let isLongEnough = inputPassword.length >= 8;
        let hasUppercase = /[A-Z]/.test(inputPassword);
        let hasNumber = /[0-9]/.test(inputPassword);

        if (isLongEnough === false || hasUppercase === false || hasNumber === false) {
            showError("signup-error", "Password must be at least 8 characters long, contain 1 uppercase letter, and 1 number.");
            return;
        }
        if (inputPassword !== confirmPassword) {
            showError("signup-error", "Password and Confirm Password do not match!");
            return;
        }
        let usersList = getSavedUsers();
        let emailAlreadyExists = false;

        for (let i = 0; i < usersList.length; i++) {
            if (usersList[i].email === inputEmail) {
                emailAlreadyExists = true;
                break;
            }
        }

        if (emailAlreadyExists === true) {
            showError("signup-error", "This email address is already registered!");
            return;
        }
        let newUser = {
            email: inputEmail,
            password: inputPassword
        };

        usersList.push(newUser);
        localStorage.setItem("appUsers", JSON.stringify(usersList));

        window.location.href = "login.html";
    });
}

function showError(elementId, messageText) {
    let errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = messageText;
        errorElement.style.color = "#dc2626";
        errorElement.style.display = "block";

        errorElement.classList.remove("shake-error");

        void errorElement.offsetWidth;

        errorElement.classList.add("shake-error");
    }
}
let loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();
        clearError("login-error");

        let inputEmail = document.getElementById("login-email").value.trim().toLowerCase();
        let inputPassword = document.getElementById("login-password").value;

        let usersList = getSavedUsers();
        let foundUser = null;

        for (let i = 0; i < usersList.length; i++) {
            if (usersList[i].email === inputEmail && usersList[i].password === inputPassword) {
                foundUser = usersList[i];
                break;
            }
        }

        if (foundUser !== null) {
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("currentUser", foundUser.email);
            window.location.href = "home.html";
        } else {
            showError("login-error", "Invalid email or password!");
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
