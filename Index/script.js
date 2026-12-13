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

const signOutButton = document.getElementById("sign-out");
const signInButton = document.getElementById("sign-in");

if (signOutButton) {
    signOutButton.addEventListener("click", async function (event) {
        event.preventDefault();

        if (typeof window.signOut === "function") {
            await window.signOut();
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
    });
}