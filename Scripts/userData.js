class UserProfile {
    static x = 0;
    order = [ {} ];

    constructor(email, firstName, lastName, password, admin = false) {
        this.email = email;
        this.firstName = firstName;
        this.lastName = lastName;
        this.orders = [];
        this.password = password;
        this.admin = admin;
        this.id = ++x;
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
        return this.admin;
    }

    printInfo() {
        console.log(`User: ${this.getName()}\nEmail: ${this.email}\nPassword: ${this.password}\nIs an admin: ${this.admin}`);
    }

    pushOrder(input) {
        order.push(input);
    }
}

function getDefaultUsers() {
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
}

function loadUsers() {
    const map = getDefaultUsers();
    const raw = localStorage.getItem("userProfiles");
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
    } catch (err) {
        console.error("Failed to parse userProfiles from localStorage:", err);
    }
    return map;
}

function saveUsers(userMap = users) {
    localStorage.setItem("userProfiles", JSON.stringify(Array.from(userMap.entries())));
}

function resetUserProfiles() {
    users = getDefaultUsers();
    saveUsers(users);
}

function loadCurrentUser() {
    const response = localStorage.getItem("currentUser");
    if (!response) return null;

    try {
        const data = JSON.parse(response);
        if (!data || !data.email) return null;
        return new UserProfile(data.email, data.firstName || "", data.lastName || "", data.password || "", data.admin);
    } catch (err) {
        console.error("Failed to parse currentUser from localStorage:", err);
        localStorage.removeItem("currentUser");
        return null;
    }
}

function saveCurrentUser(user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
}

function clearCurrentUser() {
    localStorage.removeItem("currentUser");
}

let users = loadUsers();

function currentUserIsAdmin() {
    const currentUser = loadCurrentUser();

    if (currentUser?.email) {
        const email = currentUser.email.trim().toLowerCase();
        return users.get(email)?.isAdmin() ?? currentUser.isAdmin();
    }

    const legacyEmail = localStorage.getItem("email")?.trim().toLowerCase();
    return legacyEmail ? Boolean(users.get(legacyEmail)?.isAdmin()) : false;
}