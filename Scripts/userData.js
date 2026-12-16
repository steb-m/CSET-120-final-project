class UserProfile {
	orders = new Map();

	constructor(email, firstName, lastName, password, admin = false) {
		this.email = email;
		this.firstName = firstName;
		this.lastName = lastName;
		this.orders = [];
		this.password = password;
		this.admin = admin;
	}
	getEmail() {
		return this.email;
	}
	getName() {
		return `${this.firstName || ""} ${this.lastName || ""}`.trim();
	}
	getPassword() {
		return this.password;
	}
	isAdmin() {
		return Boolean(this.admin);
	}
	printInfo() {
		console.log(`User: ${this.getName()}\nEmail: ${this.email}\nPassword: ${this.password}\nIs an admin: ${this.admin}`);
	}
}

const getDefaultUsers = () => {
	const defaults = new Map();
	defaults.set(
		"gavinmartin@thegoldenfork.com",
		new UserProfile("gavinmartin@thegoldenfork.com", "Gavin", "Martin", "Password", true)
	);
	defaults.set(
		"jackmaher@thegoldenfork.com",
		new UserProfile("jackmaher@thegoldenfork.com", "Jack", "Maher", "Password", true)
	);
	defaults.set(
		"austinrabert@thegoldenfork.com",
		new UserProfile("austinrabert@thegoldenfork.com", "Austin", "Rabert", "Password", true)
	);
	return defaults;
},
loadUsers = () => {
	const map = getDefaultUsers(),
	raw = localStorage.getItem("userProfiles");

	if (!raw) return map;

	try {
		const parsed = JSON.parse(raw);
		if (Array.isArray(parsed)) {
			parsed.forEach(([email, profile]) => {
				if (email && profile) {
					map.set(email.trim().toLowerCase(), new UserProfile(profile.email, profile.firstName, profile.lastName, profile.password, profile.admin));
				}
			});
		}
	} catch (e) { console.error("Failed to parse userProfiles from localStorage:", e); }

	return map;
},
currentUserIsAdmin = () => {
	const currentUser = loadCurrentUser();
	return users.get(currentUser.email.trim().toLowerCase())?.isAdmin() ?? currentUser.isAdmin();
},
saveUsers = (userMap = users) => {
	localStorage.setItem("userProfiles", JSON.stringify(Array.from(userMap.entries())));
},
resetUserProfiles = () => {
	users = getDefaultUsers();
	saveUsers(users);
},
loadCurrentUser = () => {
	const response = localStorage.getItem("currentUser");
	if (!response) return null;

	try {
		const data = JSON.parse(response);
		if (!data || !data.email) return null;
		return new UserProfile(data.email, data.firstName || "", data.lastName || "", data.password || "", data.admin);
	} catch (e) {
		console.error("Failed to parse currentUser from localStorage:", e);
		localStorage.removeItem("currentUser");
		return null;
	}
};

let users = loadUsers();