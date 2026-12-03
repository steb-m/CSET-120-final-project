const menuTag = document.getElementsByTagName("menu")[0];
fetch("assets/menu.json").then(response => response.json()).then(data => {
	for (let i = 0; i < data.items.length; i++) {
		const menuItemElem = document.createElement("button"),
		itemInfoElem = document.createElement("div"),
		itemTitleElem = document.createElement("h2"),
		itemDescElem = document.createElement("p");
		menuItemElem.className = `menu-item ${data.items[i].category}`;
		menuItemElem.style.backgroundImage = `url("assets/img/${data.items[i].image}")`;
		itemInfoElem.className = "item-info";
		itemTitleElem.className = "item-title", itemTitleElem.textContent = data.items[i].title;
		itemDescElem.className = "item-desc", itemDescElem.textContent = `${data.items[i].description}`;
		itemInfoElem.appendChild(itemTitleElem), itemInfoElem.appendChild(itemDescElem);
		menuItemElem.appendChild(itemInfoElem);
		menuTag.appendChild(menuItemElem);
	}
});
const menuCards = document.getElementsByClassName("menu-item"), showCategory = (category) => {
	if (category === "all") for (const menuCard of menuCards) {
		menuCard.style.display = "";
	} else for (const menuCard of menuCards) {
		menuCard.className.includes(category) ? menuCard.style.display = "" : menuCard.style.display = "none";
	}
}, addToCart = (button) => {
	cart.push(button.parentNode.getElementsByClassName("item-title")[0].textContent);
	updateCart();
	button.setAttribute("onclick", "removeFromCart(this);");
	button.textContent = "Remove from Cart";
}, removeFromCart = (button) => {
	cart.splice(cart.indexOf(button.parentNode.getElementsByClassName("item-title")[0].textContent), 1);
	updateCart();
	button.setAttribute("onclick", "addToCart(this);");
	button.textContent = "Add to Cart";
}