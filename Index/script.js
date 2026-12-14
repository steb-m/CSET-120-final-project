document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".flexbox-item");
    items.forEach((item) => item.classList.add("visible"));

    let x = 1;
    const userBanner = document.getElementById("user-banner");
    const signInButton = document.getElementById("sign-in");
    if (signInButton) {
        if (!userBanner.hidden) {
            signInButton.textContent = 'Sign-Out';
            x--;
        }
        signInButton.addEventListener('click', (e) => {
            e.preventDefault();
            if (x == 1) {
                signInButton.textContent = 'Sign-Out';
                x--;
                window.location.href = '../SignIn/customerSignin.html'
            } else {
                signInButton.textContent = 'Sign-In';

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

                if (userBanner) {
                    userBanner.hidden = true;
                }
                x++;
                signInButton.textContent = "Sign-In"            }
        });
    }
});

