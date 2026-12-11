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
    } else {
        alert("password cannot be less than 8 characters.")
        passwordElement.value = "";
        passwordElement.focus();
    }

    return;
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
    if (users.has(emailInput.value)) {
        message.innerHTML = "User already exists."
    } else if (emailInput.value.length == 0) {
        message.innerHTML = "Enter a username."
    } else if (passwordInput.value.length < 8) {
        message.innerHTML = "Password must be at least 8 characters long."
    } else {
        users.set(emailInput.value, new UserProfile(emailInput.value, firstNameInput.value, lastNameInput.value, passwordInput.value, false))
        console.log(Array.from(users.entries()))
        localStorage.setItem("userProfiles", JSON.stringify(Array.from(users.entries())))

        message.innerHTML = "Successfully created new user."
    }
 
}
var signedIn = false;
var signedInAsAdmin = false
function signIn() {
    if (!users.has(emailInput.value) || passwordInput.value != users.get(emailInput.value).getPassword()) {
        message.innerHTML = "Username or password is incorrect."
    } else {
        currentUser = users.get(emailInput.value)
        if (window.location.href == "managerSignIn.html") {
            signedInAsAdmin = true;
        }
        localStorage.setItem("currentUser", JSON.stringify(users.get(emailInput.value)))
        message.innerHTML = "Login successful!"
        signedIn = true;
        window.location.href = "../index.html"
        updateAuthDisplay(signedIn)
    }
    console.log(users.get(emailInput.value).isAdmin())
}
console.log(users)
signInButton.addEventListener("click", () => {
    console.log("hi")
    if (registering) {
        registering = false
        firstNameInput.parentElement.hidden = true;
        lastNameInput.parentElement.hidden = true;
    }
    signIn()
})

registerButton.addEventListener("click", () => {
    if (registering) {
        register()
    } else {
        registering = true
        firstNameInput.parentElement.hidden = false
        lastNameInput.parentElement.hidden = false
    }
})