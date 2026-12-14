const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const elements = {
    signInBtn: document.querySelector("#customer-signIn-button") || document.querySelector("#manager-signIn-button"),
    registerBtn: document.querySelector("#customer-register-button"),
    firstName: document.querySelector("#customer-firstName-input"),
    lastName: document.querySelector("#customer-lastName-input"),
    email: document.querySelector("#customer-email-input") || document.querySelector("#manager-email-input"),
    password: document.querySelector("#customer-password-input") || document.querySelector("#manager-password-input"),
    statusMessage: document.querySelector("#customer-signIn-message") || document.querySelector("#manager-signIn-message"),
    // status message is either customer or manager, depending on the account
};

const isManagerPage =
    Boolean(document.querySelector(".manager")) ||
    window.location.pathname.toLowerCase().includes("managersignin");

let isRegisterMode = false;

function toggleRegistrationFields(show) {
    if (elements.firstName.parentElement) {
        elements.firstName.parentElement.hidden = !show;
    }
    if (elements.lastName.parentElement) {
        elements.lastName.parentElement.hidden = !show;
    }
}

function clearFormInputs() {
    if (elements.email) elements.email.value = "";
    if (elements.password) elements.password.value = "";
    if (elements.firstName) elements.firstName.value = "";
    if (elements.lastName) elements.lastName.value = "";
}

function showStatus(text) {
    if (elements.statusMessage) {
        elements.statusMessage.textContent = text;
    }
}

function validateNewUser(email, password) {
    if (!email) return "Enter an email address.";
    if (!EMAIL_REGEX.test(email)) return "Enter a valid email address.";
    if (users.has(email)) return "User already exists.";
    if (password.length < 8) return "Password must be at least 8 characters long.";
    return null;
}

function handleRegister() {
    if (!elements.email || !elements.password || !elements.statusMessage) return;

    const email = elements.email.value.trim().toLowerCase();
    const firstName = elements.firstName.value.trim() ?? "";
    const lastName = elements.lastName.value.trim() ?? ""; 
    const password = elements.password.value;

    const validationError = validateNewUser(email, password);
    if (validationError) {
        showStatus(validationError);
        return;
    }

    const createdUser = new UserProfile(email, firstName, lastName, password, false);
    users.set(email, createdUser);
    saveUsers(users);

    clearFormInputs();
    isRegisterMode = false;
    toggleRegistrationFields(false);
    showStatus("Successfully created new user.");
}

function handleSignIn() {
    if (!elements.email || !elements.password || !elements.statusMessage) return;

    const email = elements.email.value.trim().toLowerCase();
    const password = elements.password.value;
    const account = users.get(email);

    if (!account || account.getPassword() !== password) {
        showStatus("Username or password is incorrect.");
        return;
    }

    if (isManagerPage && !account.isAdmin()) {
        showStatus("Manager credentials required for this sign-in page.");
        return;
    }

    saveCurrentUser(account);
    showStatus("Login successful!");

    updateAuthDisplay();
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);
    localStorage.setItem("isAdmin", account.isAdmin());
    localStorage.setItem("firstName", account.firstName);
    localStorage.setItem("lastName", account.lastName);
    localStorage.setItem("currentUser", JSON.stringify(account));
    signedIn = true;
    window.location.href = "../index.html";
}

elements.signInBtn?.addEventListener("click", () => {
    if (isRegisterMode) {
        isRegisterMode = false;
        toggleRegistrationFields(false);
    }
    handleSignIn();
});

elements.registerBtn.addEventListener("click", () => {
    isRegisterMode = !isRegisterMode;
    toggleRegistrationFields(isRegisterMode);
});

function onSignOut() {
    clearCurrentUser();
    localStorage.removeItem("email");
    localStorage.removeItem("password");
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("firstName");
    localStorage.removeItem("lastName");
    localStorage.removeItem("currentUser");
    signedIn = false;
    updateAuthDisplay();
}