const cartElem = document.getElementById("cart");

try { // Throws exception if cart data doesn't exist
	var cart = localStorage.getItem("cart").split(",");
	cartElem.textContent += ` (${cart.length})`;
} catch {
	var cart = [];
}

const updateCart = () => {
	if (cart.length === 0) {
		localStorage.removeItem("cart");
		cartElem.textContent = `Checkout`;
	} else {
		localStorage.setItem("cart", cart);
		cartElem.textContent = `Checkout (${cart.length})`;
	}
},
updateAuthDisplay = () => {
	const user = typeof loadCurrentUser === "function" ? loadCurrentUser() : null,
	isLoggedIn = Boolean(user),
	isAdmin = isLoggedIn && typeof user.isAdmin === "function" && user.isAdmin(),
	signInLink = document.getElementById("sign-in"),
	logoutMenu = document.getElementById("logout-menu"),
	logOutButton = document.getElementById("log-out"),
	userBanner = document.getElementById("user-banner"),
	bannerName = document.getElementById("banner-name"),
	bannerEmail = document.getElementById("banner-email");

	if (signInLink) signInLink.hidden = isLoggedIn;

	if (logoutMenu) logoutMenu.hidden = !isLoggedIn;

	if (logOutButton) {
		logOutButton.hidden = !isLoggedIn;
		logOutButton.onclick = handleSignOut;
	}

	if (userBanner) userBanner.hidden = !isLoggedIn;

	if (isLoggedIn) {
		if (bannerName) {
			bannerName.textContent = `Name: ${user.getName() || "Guest"}${isAdmin ? " [Manager]" : ""}`;
		}

		if (bannerEmail) bannerEmail.textContent = `Email: ${user.getEmail()}`;
	}
},
handleSignOut = () => {
	if (typeof clearCurrentUser === "function") {
		clearCurrentUser();
	} else localStorage.removeItem("currentUser");

	updateAuthDisplay();
}

updateAuthDisplay();