const menuTag = document.getElementsByTagName("menu")[0];
<<<<<<< HEAD
fetch("../assets/menu.json").then(response => response.json()).then(data => {
	for (const item of data.items) {
		const menuItemElem = document.createElement("button"),
		itemInfoElem = document.createElement("div"),
		itemTitleElem = document.createElement("h2"),
		itemDescElem = document.createElement("p"),
		itemPriceElem = document.createElement("p");
		menuItemElem.className = `menu-item ${item.category}`,
		menuItemElem.style.backgroundImage = `url("../assets/img/${item.image}")`;
		menuItemElem.setAttribute("onclick", "showItemDetails(this);");
		itemInfoElem.className = "item-info";
		itemTitleElem.className = "item-title", itemTitleElem.textContent = item.title;
		itemDescElem.className = "item-desc", itemDescElem.textContent = item.description;
		itemPriceElem.className = "item-price", itemPriceElem.style.display = "none",
		itemPriceElem.textContent = item.price;
		itemInfoElem.appendChild(itemTitleElem), itemInfoElem.appendChild(itemDescElem),
		itemInfoElem.appendChild(itemPriceElem);
		menuItemElem.appendChild(itemInfoElem);
		menuTag.appendChild(menuItemElem);
=======

async function loadMenu() {
	try {
		const response = await fetch("../assets/menu.json");
		if (!response.ok) {
			throw new Error("Couldn't load menu.");
		}
		const data = await response.json();
		for (const item of data.items) {
			const menuItemElem = document.createElement("button");
			const itemInfoElem = document.createElement("div");
			const itemTitleElem = document.createElement("h2");
			const itemDescElem = document.createElement("p");
			const itemPriceElem = document.createElement("p");

			menuItemElem.className = `menu-item ${item.category}`;
			menuItemElem.style.backgroundImage = `url("../assets/img/${item.image}")`;
			menuItemElem.setAttribute("onclick", "showItemDetails(this);");

			itemInfoElem.className = "item-info";

			itemTitleElem.className = "item-title";
			itemTitleElem.textContent = item.title;

			itemDescElem.className = "item-desc";
			itemDescElem.textContent = item.description;
			
			itemPriceElem.className = "item-price";
			itemPriceElem.style.display = "none";
			itemPriceElem.textContent = item.price;

			itemInfoElem.appendChild(itemTitleElem);
			itemInfoElem.appendChild(itemDescElem);
			itemInfoElem.appendChild(itemPriceElem);
			menuItemElem.appendChild(itemInfoElem);
			menuTag.appendChild(menuItemElem);
		}
	} catch (error) {
		console.error("Unable to load menu:", error);
>>>>>>> main
	}
}

void loadMenu();
const menuCards = document.getElementsByClassName("menu-item"), showCategory = (category) => {
	if (category === "all") {
		for (const menuCard of menuCards) menuCard.style.display = "";
	} else {
		for (const menuCard of menuCards) {
			menuCard.classList.contains(category) ? menuCard.style.display = "" : menuCard.style.display = "none";
		}
	}
}, addToCart = (button) => {
<<<<<<< HEAD
	cart.push(document.getElementById("details-title").textContent);
=======
	const title = document.getElementById("details-title").textContent;
	cart.push(title);
>>>>>>> main
	updateCart();
	button.setAttribute("onclick", "removeFromCart(this);");
	button.style.animation = "none";
	button.textContent = "Remove from Cart";
}, removeFromCart = (button) => {
<<<<<<< HEAD
	cart.splice(cart.indexOf(document.getElementById("details-title").textContent), 1);
=======
	const title = document.getElementById("details-title").textContent;
	const index = cart.indexOf(title);
	if (index !== -1) cart.splice(index, 1);
>>>>>>> main
	updateCart();
	button.setAttribute("onclick", "addToCart(this);");
	button.style.animation = "pulseGlow 2.5s infinite";
	button.textContent = "Add to Cart";
}, showItemDetails = (button) => {
	const detailsContainer = document.createElement("div");
	const detailsBox = document.createElement("div");
	const detailsTitle = document.createElement("h1");
	const detailsPrice = document.createElement("h2");
	const detailsDesc = document.createElement("p");
	const cartButton = document.createElement("button");




	detailsContainer.id = "details-container";
	detailsContainer.setAttribute("onclick", `if (event.target === this) this.remove();`);
<<<<<<< HEAD
=======

>>>>>>> main
	detailsBox.id = "details-box";

	detailsTitle.id = "details-title";
	detailsTitle.textContent = button.getElementsByClassName("item-title")[0].textContent;

	detailsPrice.id = "details-price";
	detailsPrice.textContent = `Price: $${button.getElementsByClassName("item-price")[0].textContent}`;

	detailsDesc.id = "details-desc";
	detailsDesc.textContent = button.getElementsByClassName("item-desc")[0].textContent;

	cartButton.className = "cart-button btn";
	if (cart.includes(detailsTitle.textContent)) {
		cartButton.style.animation = "none";
		cartButton.textContent = "Remove from Cart";
		cartButton.setAttribute("onclick", "removeFromCart(this);");
	} else {
		cartButton.style.animation = "pulseGlow 2.5s infinite";
		cartButton.textContent = "Add to Cart";
		cartButton.setAttribute("onclick", "addToCart(this);");
	}

	detailsContainer.style.margin = "0 auto";
	detailsBox.style.margin = "0 auto";
	cartButton.style.display = "block";
	cartButton.style.margin = "0 auto";

	detailsBox.appendChild(detailsTitle);
	detailsBox.appendChild(detailsPrice);
	detailsBox.appendChild(detailsDesc);
	detailsBox.appendChild(cartButton);

	detailsContainer.appendChild(detailsBox);
	document.body.appendChild(detailsContainer);
<<<<<<< HEAD
=======
};

// if user is a manager
const email = localStorage.getItem('email');
const user = email ? users.get(email) : null;

if (user?.getAdminStatus()) {
	const h = document.createElement('h1');
	h.textContent = 'ijafhjklfakjlfankjlfnlfda';
	document.body?.appendChild(h);
>>>>>>> main
}