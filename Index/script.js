let signedIn = false;
let signOutButton = document.getElementById("sign-out"), signInButton = document.getElementById("sign-in");

document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".flexbox-item");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
			},{threshold: 0.15}
        );
        items.forEach((item) => observer.observe(item));
    } else {
        items.forEach((item) => item.classList.add("visible"));
    }
});

if (signedIn) {
    signInButton.hidden = true;
    signOutButton.hidden = false;
} else {
    signInButton = false;
    signOutButton = true;
}



if (signOutButton) {
    signOutButton.addEventListener("click", async function (event) {
        event.preventDefault();

        if (typeof window.signOut === "function") {
            await window.onSignOut();
        }

        const sessionKeys = [
            "currentUser",
            "loggedInUser",
            "currentUserData",
            "authUser",
            "signedIn",
            "isLoggedIn",
            "user"
        ];

        sessionKeys.forEach(function (key) {
            localStorage.removeItem(key);
            sessionStorage.removeItem(key);
        });

        const userBanner = document.getElementById("user-banner");
        if (userBanner) {
            userBanner.hidden = true;
        }
        signedIn = false;
    });
}