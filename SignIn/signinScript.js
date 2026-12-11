function onSubmit() {

    const emailElement = document.getElementById('email-input');
    const passwordElement = document.getElementById('password-input');
    
    let userEmail = EmailElement.value.trim().toLowerCase();
    let emailPattern = /^ [^\s@]+ @ [^\s@]+ \. [^\s@]+ $/;

    // /^ represents the start of a string
    // [^\s@]+ represents any n number of letters
    // @, \. represent characters that separate a sequence of characters.
    // $ represents the end of the string

    if (emailPattern.test(userEmail)) {
        alert("good.");
    } else {
        alert("invalid email, please re-enter.");
        userEmail.value = ""
        emailElement.value = ""
        emailElement.focus();
        return;
    }

    let password = passwordElement.value;

    if (password.length >= 8) {
        alert("good.")
        password.style.backgroundColor = 'default';
    } else {
        alert("password cannot be less than 8 characters.")
        passwordElement.value = "";
        passwordElement.style.backgroundColor = 'red';
        passwordElement.focus();
    }

}
const signInButton = document.querySelector("#customer-signIn-button") || document.querySelector("#manager-signIn-button")
const registerButton = document.querySelector("#customer-register-button")
const firstNameInput = document.querySelector("#customer-firstName-input")
const lastNameInput = document.querySelector("#customer-lastName-input")
const emailInput = document.querySelector("#customer-email-input") || document.querySelector("#manager-email-input")
const passwordInput = document.querySelector("#customer-password-input") || document.querySelector("#manager-password-input")
const message = document.querySelector("#customer-signIn-message") || document.querySelector("#manager-signIn-message")

let isAdminPage = false
if (document.querySelector(".manager")) {
    isAdminPage = true
}
console.log(`Admin page is ${isAdminPage}`)

let registering = false

function register() {
    const firstName = firstNameInput.value.trim()
    const lastName = lastNameInput.value.trim()
    const email = emailInput.value.trim().toLowerCase()
    const password = passwordInput.value;

    firstNameInput.style.backgroundColor = "";
    lastNameInput.style.backgroundColor = "";
    emailInput.style.backgroundColor = "";
    passwordInput.style.backgroundColor = "";

    if (firstName.length < 1) {
        message.innerHTML = "Enter a first name";
        firstNameInput.style.backgroundColor = "red"
        firstNameInput.focus()
        return
    }

    if (lastName.length < 1) {
        message.innerHTML = "Enter a last name"
        lastNameInput.style.backgroundColor = "red"
        lastNameInput.focus()
        return
    }

    if (email.length == 0) {
        message.innerHTML = "Enter an email."
        emailInput.style.backgroundColor = 'red'
        emailInput.focus()
        return
    }

    if (password.length < 8) {
        message.innerHTML = "Password must be at least 8 characters long."
        passwordInput.style.backgroundColor = 'red';
        passwordInput.focus()
        return
    }

    if (users.has(email)) {
        message.innerHTML = "User already exists."
        return
    }

    users.set(email, new UserProfile(email, firstName, lastName, passwordInput.value, false))
    console.log(Array.from(users.entries()))
    localStorage.setItem('email', email);

    message.innerHTML = "Successfully created new user."
}

function signIn() {
    const email = emailInput.value.trim().toLowerCase();
    const profile = users.get(email);

    if (!profile || passwordInput.value !== profile.getPassword() || profile.isAdmin() !== isAdminPage) {
        message.innerHTML = "Username or password is incorrect."
    } else {
        const currentUser = profile;
        localStorage.setItem("currentUser", JSON.stringify(currentUser))
        sessionStorage.setItem("loginBannerUser", profile.getName())
        message.innerHTML = "Login successful!"
        window.location.href = "../index.html"
    }
}
console.log(users)
signInButton?.addEventListener("click", () => {
    console.log("hi")
    if (registering) {
        registering = false
        firstNameInput.parentElement.hidden = true;
        lastNameInput.parentElement.hidden = true;
    }
    signIn()
})

registerButton?.addEventListener("click", () => {
    if (registering) {
        register()
    } else {
        registering = true
        firstNameInput.parentElement.hidden = false
        lastNameInput.parentElement.hidden = false
    }
})

function showUserBanner(profile) {
	if (!profile || typeof document === 'undefined' || !document.body) return;
	document.getElementById('user-login-banner')?.remove();

	const banner = document.createElement('div');
	banner.id = 'user-login-banner';
	banner.setAttribute('role', 'status');
	banner.textContent = `Welcome, ${profile.getName()}!`;
	Object.assign(banner.style, {
		position: 'fixed',
		top: '1rem',
		right: '1rem',
		zIndex: '9999',
		padding: '1rem 1.5rem',
		borderRadius: '6px',
		backgroundColor: '#245c3a',
		color: '#fff',
		boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)',
	});
	document.body.appendChild(banner);
	window.setTimeout(() => banner.remove(), 5000);
}

function showBannerAfterRedirect() {
	const name = sessionStorage.getItem('loginBannerUser');
	if (!name) return;
	sessionStorage.removeItem('loginBannerUser');
	showUserBanner({ getName: () => name });
}

function handleSignInSubmit(event) {
	const page = window.location.pathname.toLowerCase();
	const isManagerPage = page.endsWith('managersignin.html');
	if (!isManagerPage && !page.endsWith('customersignin.html')) return;

	const form = event.target;
	const emailInput = form.querySelector('input[type="email"], input[name*="email" i], input[id*="email" i]');
	const passwordInput = form.querySelector('input[type="password"]');
	if (!emailInput || !passwordInput) return;

	const profile = users.get(emailInput.value.trim().toLowerCase());
    if (!profile || profile.getPassword() !== passwordInput.value || profile.isAdmin() !== isManagerPage) return;

	sessionStorage.setItem('loginBannerUser', profile.getName());
}

showBannerAfterRedirect();
