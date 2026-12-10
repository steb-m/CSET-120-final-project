const menuTag = document.getElementsByTagName("menu")[0];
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
	}
});
const menuCards = document.getElementsByClassName("menu-item"), showCategory = (category) => {
	if (category === "all") for (const menuCard of menuCards) menuCard.style.display = "";
	else for (const menuCard of menuCards) {
		menuCard.className.includes(category) ? menuCard.style.display = "" : menuCard.style.display = "none";
	}
}, addToCart = (button) => {
	cart.push(document.getElementById("details-title").textContent);
	updateCart();
	button.setAttribute("onclick", "removeFromCart(this);");
	button.style.animation = "none";
	button.textContent = "Remove from Cart";
}, removeFromCart = (button) => {
	cart.splice(cart.indexOf(document.getElementById("details-title").textContent), 1);
	updateCart();
	button.setAttribute("onclick", "addToCart(this);");
	button.style.animation = "pulseGlow 2.5s infinite";
	button.textContent = "Add to Cart";
}, showItemDetails = (button) => {
	const detailsContainer = document.createElement("div"),
	detailsBox = document.createElement("div"),
	detailsTitle = document.createElement("h1"),
	detailsPrice = document.createElement("h2"),
	detailsDesc = document.createElement("p"),
	cartButton = document.createElement("button");
	detailsContainer.id = "details-container";
	detailsContainer.setAttribute("onclick", `if (event.target === this) this.remove();`);
	detailsBox.id = "details-box";
	detailsTitle.id = "details-title";
	detailsTitle.textContent = button.getElementsByClassName("item-title")[0].textContent;
	detailsPrice.id = "details-price",
	detailsPrice.textContent = `Price: $${button.getElementsByClassName("item-price")[0].textContent}`;
	detailsDesc.id = "details-desc",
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
	detailsBox.appendChild(detailsTitle), detailsBox.appendChild(detailsPrice),
	detailsBox.appendChild(detailsDesc), detailsBox.appendChild(cartButton);
	detailsContainer.appendChild(detailsBox);
	document.body.appendChild(detailsContainer);
}