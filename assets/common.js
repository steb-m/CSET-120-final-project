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

    const navLinks = document.getElementById("nav-links");
    const authMenu = document.getElementById("auth-menu");
    const signInLink = document.getElementById("sign-in");
    const logoutMenu = document.getElementById("logout-menu");
    const logOutButton = document.getElementById("log-out");
    const userBanner = document.getElementById("user-banner");
    const bannerName = document.getElementById("banner-name");
    const bannerEmail = document.getElementById("banner-email");

    let adminNavItem = document.getElementById("admin-nav-item");
    if (!adminNavItem && navLinks) {
        adminNavItem = document.createElement("li");
        adminNavItem.id = "admin-nav-item";

        const adminLink = document.createElement("a");
        adminLink.id = "admin-link";
        adminLink.textContent = "Admin Portal";
        adminNavItem.appendChild(adminLink);

        if (authMenu && authMenu.parentNode === navLinks) {
            navLinks.insertBefore(adminNavItem, authMenu);
        } else {
            navLinks.appendChild(adminNavItem);
        }
    }

    if (adminNavItem) {
        adminNavItem.hidden = !isAdmin;
        const adminLink = document.getElementById("admin-link");
        if (adminLink && isAdmin) {
            adminLink.href = `${getSitePrefix()}SignIn/managerSignin.html`;
        }
    }

    if (signInLink) {
        signInLink.hidden = isLoggedIn;
    }

    if (logoutMenu) {
        logoutMenu.hidden = !isLoggedIn;
    }

    if (logOutButton) {
        logOutButton.hidden = !isLoggedIn;
        logOutButton.onclick = handleSignOut;
    }

    if (userBanner) {
        userBanner.hidden = !isLoggedIn;
    }

    if (isLoggedIn) {
        const displayName = user.getName() || "Guest";
        const roleTag = isAdmin ? " [Manager]" : "";
        if (bannerName) {
            bannerName.textContent = `Name: ${displayName}${roleTag}`;
        }
        if (bannerEmail) {
            bannerEmail.textContent = `Email: ${user.getEmail()}`;
        }
    } else {
        if (bannerName) bannerName.textContent = "Name: ";
        if (bannerEmail) bannerEmail.textContent = "Email: ";
    }
}

document.addEventListener("DOMContentLoaded", updateAuthDisplay);