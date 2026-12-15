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

    const userBanner = document.getElementById("user-banner");
    const signInButton = document.getElementById("sign-in");

    if (signInButton) {
        const sessionKeys = [
            "currentUser",
            "loggedInUser",
            "currentUserData",
            "authUser",
            "signedIn",
            "isLoggedIn",
            "user"
        ];

        const isSignedIn = sessionKeys.some((key) =>
            localStorage.getItem(key) || sessionStorage.getItem(key)
        );

        signInButton.textContent = isSignedIn ? "Sign-Out" : "Sign-In";

        signInButton.addEventListener("click", (e) => {
            e.preventDefault();
            let url = window.location.pathname;

            if (isSignedIn) {
                sessionKeys.forEach((key) => {
                    localStorage.removeItem(key);
                    sessionStorage.removeItem(key);
                });

                if (userBanner) {
                    userBanner.hidden = true;
                }
                clearCurrentUser();
                window.location.reload();
            } else {
                if (url.includes('index.html')) {
                    window.location.href = "SignIn/customerSignin.html"
                } else {
                    window.location.href = "../SignIn/customerSignin.html";
                }
            }
        });
    }
});