const noItems = document.getElementById("no-items"), updateTotal = () => {
	const cartDetails = document.getElementsByClassName("details-container");
	let totalPrice = 0;
	for (const cartDetail of cartDetails) {
		totalPrice += Number(cartDetail.getElementsByClassName("item-price")[0].textContent.substring(1)) * cartDetail.getElementsByClassName("qty-select")[0].value;
	}
	document.getElementById("subtotal").textContent = `$${totalPrice.toFixed(2)}`;
}, removeFromCart = (item) => {
	cart.splice(cart.indexOf(item.getElementsByClassName("item-title")[0].textContent), 1);
	updateCart();
	item.remove();
	if (cart.length === 0) {
		document.getElementById("checkout-cart").remove();
		document.getElementById("subtotal-container").remove();
		document.getElementById("order-button").remove();
		noItems.style.display = "";
	}
	updateTotal();
}, updateQuantity = (input) => {
	const inputValue = Number(input.value), inputMax = Number(input.max)
	if (inputValue > inputMax) input.value = inputMax;
	else {
		const inputMin = Number(input.min);
		if (inputValue < inputMin) input.value = inputMin;
	}
	updateTotal();
}
if (cart.length > 0) fetch("../assets/menu.json").then(response => response.json()).then(data => {
	noItems.style.display = "none";
	const mainPage = document.getElementsByTagName("main")[0],
	checkoutCart = document.createElement("ul"),
	subtotalContainer = document.createElement("div"),
	subtotalLabel = document.createElement("label"),
	subtotalElem = document.createElement("p"),
	requestLabel = document.createElement("label"),
	requestBox = document.createElement("input"),
	orderButton = document.createElement("button");
	checkoutCart.id = "checkout-cart";
	subtotalContainer.id = "subtotal-container";
	subtotalLabel.for = "subtotal", subtotalLabel.id = "subtotal-header", subtotalLabel.textContent = "Subtotal";
	subtotalElem.id = "subtotal";
	requestLabel.for = "special", requestLabel.id = "special-label", requestLabel.textContent = "Special requests:";
	requestBox.id = "special", requestBox.placeholder = "Special requests", requestBox.type = "text";
	orderButton.className = "btn", orderButton.id = "order-button", orderButton.textContent = "Order";
	subtotalContainer.appendChild(subtotalLabel), subtotalContainer.appendChild(subtotalElem);
	mainPage.appendChild(checkoutCart), mainPage.appendChild(subtotalContainer), mainPage.appendChild(requestLabel),
	mainPage.appendChild(requestBox), mainPage.appendChild(orderButton);
	for (const cartItemTitle of cart) {
		const cartItem = data.items.find(item => item.title === cartItemTitle), cartItemElem = document.createElement("li"),
		itemContainer = document.createElement("span"), detailsContainer = document.createElement("span"), itemImgElem = document.createElement("img"),
		itemTitleElem = document.createElement("h2"), itemPriceElem = document.createElement("p"), quantitySelect = document.createElement("input"),
		removeButton = document.createElement("button");
		cartItemElem.className = "cart-item";
		itemContainer.className = "item-container";
		detailsContainer.className = "details-container";
		itemImgElem.src = `../assets/img/${cartItem.image}`;
		itemTitleElem.className = "item-title", itemTitleElem.textContent = cartItemTitle;
		itemPriceElem.className = "item-price", itemPriceElem.textContent = `$${cartItem.price.toFixed(2)}`;
		quantitySelect.className = "qty-select", quantitySelect.max = 99, quantitySelect.min = 1, quantitySelect.type = "number", quantitySelect.value = 1;
		quantitySelect.setAttribute("onchange", "updateQuantity(this);");
		removeButton.className = "remove-button", removeButton.textContent = "Remove",
		removeButton.setAttribute("onclick", "removeFromCart(this.parentNode.parentNode);");
		itemContainer.appendChild(itemImgElem), itemContainer.appendChild(itemTitleElem);
		detailsContainer.appendChild(itemPriceElem), detailsContainer.appendChild(quantitySelect), detailsContainer.appendChild(removeButton);
		cartItemElem.appendChild(itemContainer), cartItemElem.appendChild(detailsContainer);
		checkoutCart.appendChild(cartItemElem);
	}
	updateTotal();
});