// All JS operates within `main` tag; no items is default state
const mainContent = document.getElementsByTagName("main")[0],
noItems = document.getElementById("no-items");

let currentUser = JSON.parse(localStorage.getItem("currentUser")),
menuData = localStorage.getItem('menuData');

const updateSubtotal = () => {
	const cartDetails = document.getElementsByClassName("details-container");

	let totalPrice = 0;
	
	for (const cartDetail of cartDetails) { // Add (price * quantity) to subtotal for each item
		totalPrice += Number(cartDetail.getElementsByClassName("item-price")[0].textContent.slice(1)) * cartDetail.getElementsByClassName("quantity-select")[0].value;
	}

	document.getElementById("subtotal").textContent = `$${totalPrice.toFixed(2)}`;
},
hideContent = () => {
	mainContent.style.display = "none";
	noItems.style.display = "block";
},
removeFromCart = (item) => {
	cart.splice(cart.indexOf(item.getElementsByClassName("item-title")[0].textContent), 1);

	if (cart.splice(cart.indexOf(item.getElementsByClassName("item-title")[0].textContent), 1).length === 0) hideContent();
	else {
		item.remove();
		updateSubtotal();
	}

	updateCart();
},
updateQuantity = (input) => { // Make sure item quantity never goes below min or above max
	const inputValue = Number(input.value), inputMax = Number(input.max);

	if (inputValue > inputMax) input.value = inputMax;
	else {
		const inputMin = Number(input.min);
		if (inputValue < inputMin) input.value = inputMin;
	}

	updateSubtotal();
},
saveRequests = () => { // Save request info for (re)use later
	const requestsValue = document.getElementById("requests-input").value;
	requestsValue ? localStorage.setItem("request", requestsValue) : localStorage.removeItem("request");
	document.getElementById("requests-container").remove();
},
loadRequests = () => { // Load the requests box above existing elems
	const requestsInput = document.getElementById("requests-input");

	try { // Getting from local storage throws error if item doesn't exist
		const request = localStorage.getItem("request");
		requestsInput.value = request;
	} catch {}

	document.getElementById("requests-limit").textContent = 200 - requestsInput.value.length;
	document.getElementById("requests-container").style.display = "flex";
},
formatCardNumber = (value) => { // Place space after every 4 digits of card number
	const digitsOnly = value.replace(/\D/g, "").slice(0, 16), groups = digitsOnly.match(/.{1,4}/g);
	return groups ? groups.join(" ") : "";
},
formatExpiry = (value) => { // Place slash between month & year digits of expiration date
	const digits = value.replace(/\D/g, "").slice(0, 4);
	if (digits.length <= 2) return digits;
	return `${digits.slice(0, 2)}/${digits.slice(2)}`;
},
toggleTip = (input, amount) => {
	if (input.checked) { // If "add tip" box is checked
		document.getElementById("payment-tip").textContent = "$" + amount;
		document.getElementById("payment-total").textContent = "$" + (Number(document.getElementById("payment-subtotal").textContent.slice(1)) + Number(amount)).toFixed(2);
		document.getElementById("payment-tip-amount-label").style.display = "inline-flex";
		document.getElementById("payment-tip-field").style.display = "block";
	} else { // Set tip to $0.00 & remove tip amount field
		document.getElementById("payment-tip").textContent = "$0.00";
		document.getElementById("payment-total").textContent = document.getElementById("payment-subtotal").textContent;
		document.getElementById("payment-tip-amount-label").style.display = "none";
		document.getElementById("payment-tip-field").style.display = "none";
	}
},
changeTip = (input) => { // Update tip & total values in total container; make sure tip value is valid
	const paymentTipField = document.getElementById("payment-tip-field");

	let inputNum = Number(input);
	if (inputNum < Number(paymentTipField.min)) inputNum = Number(paymentTipField.min);

	paymentTipField.value = inputNum.toFixed(2);
	document.getElementById("payment-tip").textContent = "$" + paymentTipField.value;
	document.getElementById("payment-total").textContent = "$" + (Number(document.getElementById("payment-subtotal").textContent.slice(1)) + inputNum).toFixed(2);
},
togglePayMethod = (input) => {
	const currentMethod = document.getElementsByClassName("active-header")[0],
	paymentWrappers = document.getElementsByClassName("payment-input-wrapper"),
	cashNotice = document.getElementById("payment-cash-notice");

	input.className = "active-header";
	currentMethod.className = "inactive-header";

	if (input.id === "payment-cash-header") for (const paymentWrapper of paymentWrappers) {
		document.getElementById("pay-name").required = false;
		document.getElementById("pay-number").required = false;
		document.getElementById("pay-exp").required = false;
		document.getElementById("pay-cvc").required = false;
		paymentWrapper.style.display = "none";
		cashNotice.style.display = "block";
	} else for (const paymentWrapper of paymentWrappers) {
		document.getElementById("pay-name").required = true;
		document.getElementById("pay-number").required = true;
		document.getElementById("pay-exp").required = true;
		document.getElementById("pay-cvc").required = true;
		paymentWrapper.style.display = "";
		cashNotice.style.display = "";
	}
},
buildPaymentModal = () => {
	const numberField = document.getElementById("pay-number"),
	expField = document.getElementById("pay-exp"),
	tipField = document.getElementById("payment-tip-field"),
	errorMsg = document.getElementById("error"),
	payBtn = document.getElementById("payment-button");

	document.getElementById("payment-subtotal").textContent = document.getElementById("subtotal").textContent;
	numberField.addEventListener("input", (e) => { e.target.value = formatCardNumber(e.target.value); });
	expField.addEventListener("input", (e) => { e.target.value = formatExpiry(e.target.value); });
	tipField.value = (Number(document.getElementById("payment-subtotal").textContent.slice(1)) * .15).toFixed(2);

	document.getElementsByTagName("form")[0].addEventListener("submit", (e) => {
		e.preventDefault(); // Avoid page reload

		if (numberField.value === "0000 0000 0000 0000") { // Block default card number
			errorMsg.textContent = "Payment declined. Try another card number.", errorMsg.style.display = "block";
			return;
		} else errorMsg.style.display = "";

		// Credentials are valid, begin processing payment; reuse submit button for processing
		payBtn.disabled = true, payBtn.textContent = "Processing...";
		payBtn.style.animation = "none", payBtn.style.pointerEvents = "none";

		const orderNum = Math.floor(100000 + Math.random() * 900000),
		cartItems = [],
		orderRequest = localStorage.getItem("request") || "",
		tipAmount = Number(document.querySelector("#payment-tip").innerHTML.slice(1)).toFixed(2);


		try {
			const response = await fetch("../assets/menu.json");
			const data = await response.json();

			for (const cartItem of document.querySelector("#checkout-cart").children) {
				const itemName = cartItem.querySelector(".item-title").textContent;
				const menuItem = data.items.find(item => item.title === itemName);
				console.log(itemName + " " + menuItem);
				if (menuItem) {
					cartItems.push([itemName, cartItem.querySelector(".quantity-select").value]);
				}
				const order = {
					orderNumber: orderNum,
					items: cartItems,
					request: orderRequest,
					tip: Number(tipAmount)
				};

				if (!localStorage.getItem("currentUser")) {
					localStorage.setItem("currentUser", JSON.stringify({
						"email": "default",
						"firstName": "Beloved",
						"lastName": "Customer",
						"password": "default",
						"isAdmin": false,
						"orders": []
					}))
					currentUser = JSON.parse(localStorage.getItem("currentUser"))
				}
				currentUser.orders.push(order);
				localStorage.setItem("currentUser", JSON.stringify(currentUser));
				users.set(currentUser.email, currentUser);
				localStorage.setItem("userProfiles", JSON.stringify(Array.from(users.entries())));
			});
		} catch (error) {
			console.error("Unable to add cart items to the order:", error);
			payBtn.disabled = false;
			payBtn.textContent = "Submit payment";
			payBtn.style.animation = "";
			payBtn.style.pointerEvents = "";
			errorMsg.textContent = "Unable to process order. Please try again.", errorMsg.style.display = "block";
			return;
		}

		setTimeout(() => { // Remove all cart items
			cart = [];
			updateCart();
			hideContent();

			// Randomly generate order number
			document.getElementById("payment-done-reference").textContent = `Reference: ORD-${Math.floor(100000 + Math.random() * 900000)}`;
			
			document.getElementById("payment-card").style.display = "none";
			document.getElementById("order-card").style.display = "block";
		}, 1200);
	});

	document.getElementById("payment-modal").style.display = "flex";
	toggleTip(document.getElementById("payment-tip-checkbox"), tipField.value);
}

// If cart not empty, pull menu data from JSON for each item
if (cart.length > 0) fetch("../assets/menu.json").then(response => response.json()).then(data => {
	const headerContainer = document.createElement("div"),
		itemImgHeader = document.createElement("p"),
		itemNameHeader = document.createElement("p"),
		itemPriceHeader = document.createElement("p"),
		itemQuantityHeader = document.createElement("p"),
		checkoutCart = document.createElement("ul"),
		requestButton = document.createElement("button"),
		orderButton = document.createElement("button"),
		subtotalContainer = document.createElement("div"),
		subtotalLabel = document.createElement("label"),
		subtotalElem = document.createElement("p");
	headerContainer.id = "header-container";
	itemImgHeader.className = "item-header", itemImgHeader.id = "image-header", itemImgHeader.textContent = "Image";
	itemNameHeader.className = "item-header", itemNameHeader.id = "name-header", itemNameHeader.textContent = "Item name";
	itemPriceHeader.className = "item-header", itemPriceHeader.id = "price-header", itemPriceHeader.textContent = "Item price";
	itemQuantityHeader.className = "item-header", itemQuantityHeader.id = "quantity-header", itemQuantityHeader.textContent = "Quantity";
	headerContainer.append(itemImgHeader, itemNameHeader, itemQuantityHeader, itemPriceHeader);
	mainContent.append(headerContainer);
	checkoutCart.id = "checkout-cart";
	requestButton.className = "btn", requestButton.id = "requests-button", requestButton.textContent = "Requests";
	requestButton.setAttribute("onclick", "loadRequests();");
	orderButton.className = "btn", orderButton.id = "order-button", orderButton.textContent = "Order";
	orderButton.setAttribute("onclick", `buildPaymentModal();`);
	subtotalContainer.id = "subtotal-container";
	subtotalLabel.id = "subtotal-header", subtotalLabel.textContent = "Subtotal";
	subtotalElem.id = "subtotal";

	try {
		var storedMenuData = JSON.parse(menuData);
	} catch {
		var storedMenuData = [];
	}

	const storedMenuItems = Array.isArray(storedMenuData) ? storedMenuData : storedMenuData.items || [];

	for (const cartItemTitle of cart) {
		const storedCartItem = storedMenuItems.find(item => item.title === cartItemTitle),
			cartItem = storedCartItem || data.items.find(item => item.title === cartItemTitle),
			cartItemElem = document.createElement("li"),
			itemContainer = document.createElement("span"), detailsContainer = document.createElement("span"), itemImgElem = document.createElement("img"),
			itemTitleElem = document.createElement("h2"), itemPriceElem = document.createElement("p"), quantitySelect = document.createElement("input"),
			removeButton = document.createElement("button");

		cartItemElem.className = "cart-item";
		itemContainer.className = "item-container";
		detailsContainer.className = "details-container";
		itemImgElem.src = `../assets/img/${cartItem.image}`;
		itemTitleElem.className = "item-title", itemTitleElem.textContent = cartItemTitle;
		itemPriceElem.className = "item-price";
		itemPriceElem.textContent = `$${cartItem.price.toFixed(2)}`;
		quantitySelect.className = "quantity-select", quantitySelect.max = 99, quantitySelect.min = 1,
		quantitySelect.type = "number", quantitySelect.value = 1;
		quantitySelect.setAttribute("onchange", "updateQuantity(this);");
		removeButton.className = "remove-button", removeButton.textContent = "Remove",
		removeButton.setAttribute("onclick", "removeFromCart(this.parentNode.parentNode);");

		itemContainer.appendChild(itemImgElem), itemContainer.appendChild(itemTitleElem);
		detailsContainer.appendChild(itemPriceElem), detailsContainer.appendChild(quantitySelect), detailsContainer.appendChild(removeButton);
		cartItemElem.appendChild(itemContainer), cartItemElem.appendChild(detailsContainer);
		checkoutCart.appendChild(cartItemElem);
	}

	subtotalContainer.appendChild(subtotalLabel), subtotalContainer.appendChild(subtotalElem);
	mainContent.appendChild(checkoutCart), mainContent.appendChild(subtotalContainer),
		mainContent.appendChild(requestButton), mainContent.appendChild(orderButton);
	updateSubtotal();
});
else {
	mainContent.append(noItems)
	clearButton.style.display = "none"
}

	document.getElementById("clear-button").addEventListener("click", () => {
		localStorage.removeItem("cart");
		localStorage.removeItem("request");
		window.location.reload();
	});
});
else hideContent();