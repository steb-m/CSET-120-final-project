const menuTag = document.querySelector("menu"),

renderMenu = (items) => {
	for (const item of items) {
		const menuItemElem = document.createElement('button'),
		itemInfoElem = document.createElement('div'),
		itemTitleElem = document.createElement('h2'),
		itemDescElem = document.createElement('p'),
		itemPriceElem = document.createElement('p'),
		
		safeCategory = String(item.category || '').trim().toLowerCase().replace(/\s+/g, '-');
		menuItemElem.className = safeCategory ? `menu-item ${safeCategory}` : 'menu-item';
		menuItemElem.style.backgroundImage = `url("../assets/img/${item.image}")`;
		menuItemElem.setAttribute('onclick', 'showItemDetails(this);');

		itemInfoElem.className = 'item-info';

		itemTitleElem.className = 'item-title';
		itemTitleElem.textContent = item.title;

		itemDescElem.className = 'item-desc';
		itemDescElem.textContent = item.description;

		itemPriceElem.className = 'item-price';
		itemPriceElem.style.display = 'none';
		itemPriceElem.textContent = item.price.toFixed(2);

		itemInfoElem.append(itemTitleElem, itemDescElem, itemPriceElem);
		menuItemElem.appendChild(itemInfoElem);
		if (item.type == "special") {
			menuItemElem.classList.add("special");
			itemDescElem.textContent = "SPECIAL - " + itemDescElem.textContent;
			menuTag.prepend(menuItemElem);
		} else menuTag.appendChild(menuItemElem);
	}
	saveMenu();
},
loadMenu = async () => {
	try {
		const customMenu = localStorage.getItem('menuData')
		if (customMenu.length > 0) {
			renderMenu(JSON.parse(customMenu).items);
		}
	} catch {
		try {
			const response = await fetch('../assets/menu.json');
			if (!response.ok) {
				throw new Error("Couldn't load menu.");
			} 
			const data = await response.json();
			if (Array.isArray(data?.items)) {
				renderMenu(data.items);
			}
		} catch (error) {
			console.error('Unable to load menu:', error);
		}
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
},

addToCart = (button) => {
	cart.push(document.getElementById("details-title").textContent);
	updateCart();

	button.setAttribute("onclick", "removeFromCart(this);");
	button.style.animation = "none";
	button.textContent = "Remove from Cart";
},
removeFromCart = (button) => {
	cart.splice(cart.indexOf(document.getElementById("details-title").textContent), 1);
	updateCart();

	button.setAttribute("onclick", "addToCart(this);");
	button.style.animation = "pulseGlow 2.5s infinite";
	button.textContent = "Add to Cart";
},
showItemDetails = (button) => {
	const detailsContainer = document.getElementById("details-container"),
	detailsTitle = document.getElementById("details-title"),
	detailsPrice = document.getElementById("details-price"),
	detailsDesc = document.getElementById("details-desc"),
	cartButton = document.getElementById("cart-button");

	detailsTitle.textContent = button.getElementsByClassName("item-title")[0].textContent;

	detailsPrice.textContent = `Price: $${button.getElementsByClassName("item-price")[0].textContent}`;

	detailsDesc.textContent = button.getElementsByClassName("item-desc")[0].textContent;

	cartButton.className = "cart-button btn";
	if (cart.includes(detailsTitle.textContent)) {
		cartButton.style.animation = "none", cartButton.textContent = "Remove from Cart";
		cartButton.setAttribute("onclick", "removeFromCart(this);");
	} else {
		cartButton.style.animation = "pulseGlow 2.5s infinite", cartButton.textContent = "Add to Cart";
		cartButton.setAttribute("onclick", "addToCart(this);");
	}

	detailsContainer.style.display = "flex";
}