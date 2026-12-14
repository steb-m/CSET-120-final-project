const AUTH_STORAGE_KEYS = [
    "currentUser",
    "loggedInUser",
    "currentUserData",
    "authUser",
    "signedIn",
    "isLoggedIn",
    "user"
];

function revealItemsOnScroll() {
    const items = document.querySelectorAll(".flexbox-item");

    if (!("IntersectionObserver" in window)) {
        items.forEach((item) => item.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    items.forEach((item) => observer.observe(item));
}

function clearAuthStorage() {
    AUTH_STORAGE_KEYS.forEach((key) => {
        localStorage.removeItem(key);
        sessionStorage.removeItem(key);
    });
}

async function handleSignOut(event) {
    event.preventDefault();

    if (typeof window.signOut === "function") {
        await window.signOut();
    }

    clearAuthStorage();

    const userBanner = document.getElementById("user-banner");
    if (userBanner) {
        userBanner.hidden = true;
    }
}

function initializeSignOut() {
    const signOutButton = document.getElementById("sign-out");

    if (signOutButton) {
        signOutButton.addEventListener("click", handleSignOut);
    }
}

function initializePage() {
    revealItemsOnScroll();
    initializeSignOut();
}

document.addEventListener("DOMContentLoaded", initializePage);