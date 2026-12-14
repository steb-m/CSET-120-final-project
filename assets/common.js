const cartElem = document.getElementById("cart"),
updateCart = () => {
	if (cart.length === 0) {
		localStorage.removeItem("cart");
		cartElem.textContent = `Checkout`;
	} else {
		localStorage.setItem("cart", cart);
		cartElem.textContent = `Checkout (${cart.length})`;
	}
}
try { // Throws exception if cart data doesn't exist
	var cart = localStorage.getItem("cart").split(",");
	cartElem.textContent += ` (${cart.length})`;
} catch {
	var cart = [];
}
var UserMap = localStorage.getItem('users');

function getSitePrefix() {
    const path = window.location.pathname.replace(/\\/g, "/");
    return path.includes("/SignIn/") ||
        path.includes("/Menu/") ||
        path.includes("/Cart/") ||
        path.includes("/Reservations/") ||
        path.includes("/Admin/")
        ? "../"
        : "";
}

function handleSignOut() {
    if (typeof clearCurrentUser === "function") {
        clearCurrentUser();
    } else {
        localStorage.removeItem("currentUser");
    }
    updateAuthDisplay();
}

function updateAuthDisplay() {
    const user = typeof loadCurrentUser === "function" ? loadCurrentUser() : null;
    const isLoggedIn = Boolean(user);
    const isAdmin = isLoggedIn && typeof user.isAdmin === "function" && user.isAdmin();
    const signInLink = document.getElementById("sign-in");
    const logoutMenu = document.getElementById("logout-menu");
    const logOutButton = document.getElementById("log-out");
    const userBanner = document.getElementById("user-banner");
    const bannerName = document.getElementById("banner-name");
    const bannerEmail = document.getElementById("banner-email");

    if (signInLink) {
        signInLink.hidden = isLoggedIn;
    }

    if (logoutMenu) {
        logoutMenu.hidden = !isLoggedIn;
    }

    if (logOutButton) {
        logOutButton.hidden = !isLoggedIn;
        logOutButton.onclick = handleSignOut();
    }

    if (userBanner) {
        userBanner.hidden = !isLoggedIn;
    }

    if (isLoggedIn) {
        const displayName = user.getName() || "Guest";
        const roleTag = isAdmin ? " [Manager]" : "";
        if (bannerName) {
            bannerName.textContent = `Name: ${displayName} ${roleTag}`;
        }
        if (bannerEmail) {
            bannerEmail.textContent = `Email: ${user.getEmail()}`;
        }
    } else {
        if (bannerName) bannerName.textContent = "Name: ";
        if (bannerEmail) bannerEmail.textContent = "Email: ";
    }
}

document.addEventListener("DOMContentLoaded", updateAuthDisplay());