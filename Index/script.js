const cards = document.querySelectorAll(".flexbox-item"),

observerOptions = {
	threshold: 0.15
},

cardObserver = new IntersectionObserver((entries, observer) => {
	entries.forEach((entry) => {
		if (entry.isIntersecting) {
			const index = Array.from(cards).indexOf(entry.target);

			setTimeout(() => {entry.target.classList.add("visible");}, index * 200);

			observer.unobserve(entry.target);
		}
	});
}, observerOptions);

cards.forEach((card) => {
	cardObserver.observe(card);
});
const signInLink = document.getElementById("sign-in");
const logoutMenu = document.getElementById("logout-menu");
const logoutButton = document.getElementById("log-out");
const userBanner = document.getElementById("user-banner");
const bannerName = document.getElementById("banner-name");
const bannerEmail = document.getElementById("banner-email");

function getSignedInUser() {
	const keys = ["currentUser", "loggedInUser", "signedInUser", "user", "customer", "customerInfo"];

	for (const key of keys) {
		const value = localStorage.getItem(key);
		if (!value) continue;

		try {
			const parsed = JSON.parse(value);
			if (parsed && typeof parsed === "object") return parsed;
		} catch (_) {
			if (key.toLowerCase().includes("email") || value.includes("@")) {
				return { email: value };
			}
		}
	}

	const name = localStorage.getItem("name") || localStorage.getItem("username");
	const email = localStorage.getItem("email");
	if (name || email) return { name, email };

	return null;
}

function updateAuthDisplay(signedIn) {
	const user = getSignedInUser();
	const signedIn = signedIn

	signInLink.hidden = signedIn;
	signInLink.style.display = signedIn ? "none" : "";
	logoutMenu.hidden = !signedIn;
	logoutMenu.style.display = signedIn ? "" : "none";
	userBanner.hidden = !signedIn;
	userBanner.style.display = signedIn ? "" : "none";

	if (signedIn) {
		const name = user.name || user.fullName || user.username || "";
		const email = user.email || user.username || "";
		bannerName.textContent = `name: ${name}`;
		bannerEmail.textContent = `email: ${email}`;
	}
}

logoutButton.addEventListener("click", () => {
	["currentUser", "loggedInUser", "signedInUser", "user", "customer", "customerInfo", "name", "username", "email"]
		.forEach(key => localStorage.removeItem(key));
	updateAuthDisplay();
});

window.addEventListener("storage", updateAuthDisplay);
updateAuthDisplay();