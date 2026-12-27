
// Get saved users from Local Storage
let users = JSON.parse(localStorage.getItem("users")) || [];

// Password hashing using PBKDF2 and SHA-256
async function hashPassword(password, salt) {
    const encoder = new TextEncoder();

    const keyMaterial = await crypto.subtle.importKey(
        "raw",
        encoder.encode(password),
        "PBKDF2",
        false,
        ["deriveBits"]
    );

    const hash = await crypto.subtle.deriveBits(
        {
            name: "PBKDF2",
            salt: encoder.encode(salt),
            iterations: 100000,
            hash: "SHA-256"
        },
        keyMaterial,
        256
    );

    return Array.from(new Uint8Array(hash))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

// Generate a random salt
function generateSalt() {
    const randomValues = crypto.getRandomValues(new Uint8Array(16));

    return Array.from(randomValues)
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

// Show messages
function showMessage(element, message, type) {
    element.textContent = message;
    element.className = "message " + type;
}

// Registration functionality
const registerForm = document.getElementById("register-form");

if (registerForm) {

    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const username = document
            .getElementById("username")
            .value.trim().toLowerCase();

        const password = document
            .getElementById("password")
            .value;

        const confirmPassword = document
            .getElementById("confirm-password")
            .value;

        const message = document.getElementById("register-message");

        if (!username || !password || !confirmPassword) {
            showMessage(message, "Please fill in all fields.", "error");
            return;
        }

        if (password.length < 8) {
            showMessage(
                message,
                "Password must be at least 8 characters long.",
                "error"
            );
            return;
        }

        if (!/\d/.test(password)) {
            showMessage(
                message,
                "Password must contain at least one number.",
                "error"
            );
            return;
        }

        if (password !== confirmPassword) {
            showMessage(
                message,
                "Passwords do not match.",
                "error"
            );
            return;
        }

        users = JSON.parse(localStorage.getItem("users")) || [];

        const existingUser = users.find(
            user => user.username === username
        );

        if (existingUser) {
            showMessage(
                message,
                "This username or email is already registered.",
                "error"
            );
            return;
        }

        try {
            const salt = generateSalt();
            const hashedPassword = await hashPassword(password, salt);

            users.push({
                username: username,
                salt: salt,
                passwordHash: hashedPassword
            });

            localStorage.setItem("users", JSON.stringify(users));

            showMessage(
                message,
                "Registration successful! Redirecting to login...",
                "success"
            );

            registerForm.reset();

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);

        } catch (error) {
            showMessage(
                message,
                "Registration failed. Please use localhost or HTTPS.",
                "error"
            );
        }
    });
}


// Login functionality
const loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const username = document
            .getElementById("login-username")
            .value.trim().toLowerCase();

        const password = document
            .getElementById("login-password")
            .value;

        const message = document.getElementById("login-message");

        if (!username || !password) {
            showMessage(message, "Please fill in all fields.", "error");
            return;
        }

        try {
            users = JSON.parse(localStorage.getItem("users")) || [];

            const user = users.find(
                item => item.username === username
            );

            if (!user) {
                showMessage(
                    message,
                    "Invalid username/email or password.",
                    "error"
                );
                return;
            }

            const enteredHash = await hashPassword(
                password,
                user.salt
            );

            if (enteredHash !== user.passwordHash) {
                showMessage(
                    message,
                    "Invalid username/email or password.",
                    "error"
                );
                return;
            }

            sessionStorage.setItem("loggedInUser", user.username);

            window.location.href = "dashboard.html";

        } catch (error) {
            showMessage(
                message,
                "Login failed. Please try again.",
                "error"
            );
        }
    });
}


// Protect Dashboard Page
if (window.location.pathname.endsWith("dashboard.html")) {

    const loggedInUser = sessionStorage.getItem("loggedInUser");

    if (!loggedInUser) {
        window.location.replace("login.html");
    }
}


// Logout functionality
const logoutButton = document.getElementById("logout-btn");

if (logoutButton) {

    logoutButton.addEventListener("click", function() {

        sessionStorage.removeItem("loggedInUser");

        window.location.replace("login.html");

    });
}
