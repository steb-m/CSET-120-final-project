class UserProfile {
	constructor(email, firstName, lastName, password, isAdmin = false) {
		this.email = email.trim().toLowerCase();
		this.firstName = firstName.trim().toLowerCase()
		this.lastName = lastName.trim().toLowerCase();
		this.password = password;
		this.isAdmin = isAdmin;
		this.orders = new Map();
	}

	getEmail() {
		return this.email;
	}

	getName() {
		return `${this.firstName} ${this.lastName}`.trim();
	}

	getPassword() {
		return this.password;
	}

	getAdminStatus() {
		return this.isAdmin;
	}

	printInfo() {
		console.log([`User: ${this.getName()}`, `Email: ${this.email}`, `Password: ${this.password}`, `Is an admin: ${this.isAdmin}`,].join('\n'));
	}
}

const DEFAULT_ADMINS = [
	['gavinmartin@thegoldenfork.com', 'Gavin', 'Martin', 'Password', true],
	['jackmaher@thegoldenfork.com', 'Jack', 'Maher', 'Password', true],
	['austinrabert@thegoldenfork.com', 'Austin', 'Rabert', 'Password', true],
];

function addDefaultAdmins(map) {
	for (const [email, firstName, lastName, password, isAdmin] of DEFAULT_ADMINS) {
		const profile = new UserProfile(email, firstName, lastName, password, isAdmin);
		map.set(profile.getEmail(), profile);
	}
}

function loadUsers() {
	const map = new Map();
	const saved = localStorage.getItem('userProfiles');

	if (saved) {
		try {
			const entries = JSON.parse(saved);
			if (Array.isArray(entries)) {
				for (const item of entries) {
					if (!Array.isArray(item) || item.length < 2) continue;
					const [, data] = item;
					if (!data?.email) continue;

					const profile = new UserProfile(data.email, data.firstName, data.lastName, data.password, data.admin ?? data.isAdmin ?? false);
					map.set(profile.getEmail(), profile);
				}
			}
		} catch (error) {
			console.warn('Could not load saved user profiles:', error);
		}
	}

	addDefaultAdmins(map);
	return map;
}

let users = loadUsers();

function saveUsers() {
	localStorage.setItem('userProfiles', JSON.stringify([...users.entries()]));
}

function resetUserProfiles() {
	users = new Map();
	addDefaultAdmins(users);
	saveUsers();
}

function showAdminBanner() {
	const email = localStorage.getItem('email')?.trim().toLowerCase();
	const user = email ? users.get(email) : null;

	if (user?.getAdminStatus()) {
		const heading = document.createElement('h1');
		heading.textContent = 'ijafhjklfakjlfankjlfnlfda';
		document.body?.appendChild(heading);
	}
}