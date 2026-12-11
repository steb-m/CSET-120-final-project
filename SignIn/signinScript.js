const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const signInButton =
    document.querySelector("#customer-signIn-button") ||
    document.querySelector("#manager-signIn-button");
const registerButton = document.querySelector("#customer-register-button");
const firstNameInput = document.querySelector("#customer-firstName-input");
const lastNameInput = document.querySelector("#customer-lastName-input");
const emailInput =
    document.querySelector("#customer-email-input") ||
    document.querySelector("#manager-email-input");
const passwordInput =
    document.querySelector("#customer-password-input") ||
    document.querySelector("#manager-password-input");
const message =
    document.querySelector("#customer-signIn-message") ||
    document.querySelector("#manager-signIn-message");

const isAdminPage =
    Boolean(document.querySelector(".manager")) ||
    window.location.pathname.toLowerCase().includes("managersignin");

let registering = false;

function setRegisterFieldsVisible(visible) {
    if (firstNameInput && firstNameInput.parentElement) {
        firstNameInput.parentElement.hidden = !visible;
    }
    if (lastNameInput && lastNameInput.parentElement) {
        lastNameInput.parentElement.hidden = !visible;
    }
}

function register() {
    if (!emailInput || !passwordInput || !message) return;

    const email = emailInput.value.trim().toLowerCase();
    const firstName = firstNameInput ? firstNameInput.value.trim() : "";
    const lastName = lastNameInput ? lastNameInput.value.trim() : "";
    const password = passwordInput.value;

    if (!email) {
        message.textContent = "Enter an email address.";
    } else if (!EMAIL_PATTERN.test(email)) {
        message.textContent = "Enter a valid email address.";
    } else if (users.has(email)) {
        message.textContent = "User already exists.";
    } else if (password.length < 8) {
        message.textContent = "Password must be at least 8 characters long.";
    } else {
        const newUser = new UserProfile(email, firstName, lastName, password, false);
        users.set(email, newUser);
        saveUsers(users);

        emailInput.value = "";
        passwordInput.value = "";
        if (firstNameInput) firstNameInput.value = "";
        if (lastNameInput) lastNameInput.value = "";
        registering = false;
        setRegisterFieldsVisible(false);
        message.textContent = "Successfully created new user.";
    }
}

function signIn() {
    if (!emailInput || !passwordInput || !message) return;

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const user = users.get(email);

    if (!user || user.getPassword() !== password) {
        message.textContent = "Username or password is incorrect.";
        return;
    }

    if (isAdminPage && !user.isAdmin()) {
        message.textContent = "Manager credentials required for this sign-in page.";
        return;
    }

    saveCurrentUser(user);
    message.textContent = "Login successful!";

    updateAuthDisplay();

    window.location.href = "../index.html";
}

if (signInButton) {
    signInButton.addEventListener("click", () => {
        if (registering) {
            registering = false;
            setRegisterFieldsVisible(false);
        }
        signIn();
    });
}

if (registerButton) {
    registerButton.addEventListener("click", () => {
        if (registering) {
            register();
        } else {
            registering = true;
            setRegisterFieldsVisible(true);
        }
    });
}