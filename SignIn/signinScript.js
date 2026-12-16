const signInButton = document.querySelector("#customer-signIn-button") || document.querySelector("#manager-signIn-button"),
registerButton = document.querySelector("#customer-register-button"),
firstNameInput = document.querySelector("#customer-firstName-input"),
lastNameInput = document.querySelector("#customer-lastName-input"),
emailInput = document.querySelector("#customer-email-input") || document.querySelector("#manager-email-input"),
passwordInput = document.querySelector("#customer-password-input") || document.querySelector("#manager-password-input"),
message = document.querySelector("#customer-signIn-message") || document.querySelector("#manager-signIn-message"),

register = () => {
	if (users.has(emailInput.value)) message.textContent = "User already exists.";
	else if (emailInput.value.length === 0) message.textContent = "Enter a username.";
	else if (passwordInput.value.length < 8) message.textContent = "Password must be at least 8 characters long.";
	else {
		users.set(emailInput.value, new UserProfile(emailInput.value, firstNameInput.value, lastNameInput.value, passwordInput.value, false));

		message.textContent = "Successfully created new user.";

		localStorage.setItem("userProfiles", JSON.stringify(Array.from(users.entries())));
	}
}

if (document.querySelector(".manager")) var isAdminPage = true;
else var isAdminPage = false;

const signIn = () => {
	console.log(users.get(emailInput.value).isAdmin());
	if (!users.has(emailInput.value) || passwordInput.value !== users.get(emailInput.value).getPassword() || users.get(emailInput.value).isAdmin() !== isAdminPage) {
		message.textContent = "Username or password is incorrect.";
	} else {
		localStorage.setItem("currentUser", JSON.stringify(users.get(emailInput.value)));
		message.textContent = "Login successful!";
		window.location.href = "../index.html";
	}
}

let registering = false;
signInButton.addEventListener("click", () => {
	if (registering) {
		registering = false;

		firstNameInput.parentElement.hidden = true;
		lastNameInput.parentElement.hidden = true;
	}
	signIn();
})

if (document.body.className !== "manager") registerButton.addEventListener("click", () => {
	if (registering) register();
	else {
		registering = true;
		firstNameInput.parentElement.hidden = false;
		lastNameInput.parentElement.hidden = false;
	}
});