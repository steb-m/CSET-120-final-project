// All JS operates within `main` tag; no items is default state
const mainContent = document.getElementsByTagName("main")[0], noItems = document.createElement("h2");
noItems.id = "no-items", noItems.textContent = "You have no items in the cart!";
const clearButton = document.querySelector("#clear-button")

let currentUser = JSON.parse(localStorage.getItem("currentUser"))
let menuData = localStorage.getItem('menuData');

const updateSubtotal = () => {
	const cartDetails = document.getElementsByClassName("details-container");

	let totalPrice = 0;

	for (const cartDetail of cartDetails) { // Add (price * quantity) to subtotal for each item
		totalPrice += Number(cartDetail.getElementsByClassName("item-price")[0].textContent.slice(1)) * cartDetail.getElementsByClassName("quantity-select")[0].value;
	}

	document.getElementById("subtotal").textContent = `$${totalPrice.toFixed(2)}`;
}, removeFromCart = (item) => {
	cart.splice(cart.indexOf(item.getElementsByClassName("item-title")[0].textContent), 1);

	if (cart.length === 0) {
		document.getElementById("checkout-cart").remove();
		document.getElementById("subtotal-container").remove();
		document.getElementById("requests-button").remove();
		document.getElementById("order-button").remove();
		const noItems = document.createElement("h2");
		noItems.id = "no-items", noItems.textContent = "You have no items in the cart!";
		mainContent.append(noItems);
		clearButton.style.display = "none"
	} else updateSubtotal();

	updateCart();

	if (cart.length === 0) { // Remove all contents & append "no items" if cart empty
		mainContent.remove();
		document.body.append(noItems);
	} else { // Otherwise, remove just the menu item & update subtotal
		item.remove();
		updateSubtotal();
	}
}, updateQuantity = (input) => { // Make sure item quantity never goes below min or above max
	const inputValue = Number(input.value), inputMax = Number(input.max);

	if (inputValue > inputMax) input.value = inputMax;
	else {
		const inputMin = Number(input.min);
		if (inputValue < inputMin) input.value = inputMin;
	}

	updateSubtotal();
}, saveRequests = () => { // Save request info for (re)use later
	const requestsValue = document.getElementById("requests-input").value;
	requestsValue ? localStorage.setItem("request", requestsValue) : localStorage.removeItem("request");
	document.getElementById("requests-container").remove();
}, loadRequests = () => { // Load the requests box above existing elems
	const requestsContainer = document.createElement("div"),
		requestsBox = document.createElement("div"),
		requestsTitle = document.createElement("h1"),
		requestsInput = document.createElement("textarea"),
		requestsLimit = document.createElement("p"),
		requestsApply = document.createElement("button");

	requestsContainer.id = "requests-container";
	requestsContainer.setAttribute("onclick", "if (event.target === this) this.remove();");
	requestsBox.id = "requests-box";
	requestsTitle.id = "requests-title", requestsTitle.textContent = "Requests";
	requestsInput.id = "requests-input", requestsInput.maxLength = 200, requestsInput.placeholder = "Specify requests here in a maximum of 200 characters.";
	requestsInput.setAttribute("oninput", `document.getElementById("requests-limit").textContent = 200 - this.value.length;`);
	requestsApply.className = "btn", requestsApply.id = "requests-apply", requestsApply.textContent = "Apply";
	requestsApply.setAttribute("onclick", "saveRequests();")

	try { // Getting from local storage throws error if item doesn't exist
		const request = localStorage.getItem("request");
		requestsInput.value = request;
	} catch {
		requestsInput.value = "";
	}

	requestsLimit.id = "requests-limit", requestsLimit.textContent = 200 - requestsInput.value.length;
	// Assemble elems
	requestsBox.appendChild(requestsTitle), requestsBox.appendChild(requestsInput),
		requestsBox.appendChild(requestsLimit), requestsBox.appendChild(requestsApply);
	requestsContainer.appendChild(requestsBox);
	mainContent.appendChild(requestsContainer);
}, createLabeledInput = ({ id, label, placeholder, maxLength }) => { // Create multiple inputs for payment system
	const wrapper = document.createElement("div"),
		labelEl = document.createElement("label"),
		inputEl = document.createElement("input");

	wrapper.className = "payment-input-wrapper";
	labelEl.className = "payment-input-label", labelEl.htmlFor = id, labelEl.textContent = label;
	inputEl.className = "payment-input", inputEl.id = id, inputEl.placeholder = placeholder, inputEl.required = true, inputEl.type = "text";
	if (maxLength) inputEl.maxLength = maxLength;

	wrapper.append(labelEl, inputEl);
	return { wrapper, inputEl };
}, formatCardNumber = (value) => { // Place space after every 4 digits of card number
	const digitsOnly = value.replace(/\D/g, "").slice(0, 16), groups = digitsOnly.match(/.{1,4}/g);
	return groups ? groups.join(" ") : "";
}, formatExpiry = (value) => { // Place slash between month & year digits of expiration date
	const digits = value.replace(/\D/g, "").slice(0, 4);
	if (digits.length <= 2) return digits;
	return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}, toggleTip = (input) => {
	if (input.checked) { // If "add tip" box is checked
		const tipAmountField = document.createElement("input"),
			tipAmountLabel = document.createElement("label"),
			paymentSubtotal = Number(document.getElementById("payment-subtotal").textContent.slice(1)),
			tipAmount = (paymentSubtotal * .15).toFixed(2), // Defaults to 15% of subtotal
			paymentTotal = Number(paymentSubtotal + Number(tipAmount)).toFixed(2);
		tipAmountField.id = "payment-tip-field", tipAmountField.min = .01,
			tipAmountField.step = .01, tipAmountField.type = "number", tipAmountField.value = tipAmount;
		tipAmountField.setAttribute("onchange", "changeTip(this.value);");
		tipAmountLabel.id = "payment-tip-amount-label", tipAmountLabel.textContent = "Tip amount: $";
		document.getElementById("payment-tip-container").append(tipAmountLabel, tipAmountField);
		document.getElementById("payment-tip").textContent = "$" + tipAmount;
		document.getElementById("payment-total").textContent = "$" + paymentTotal;
	} else { // Set tip to $0.00 & remove tip amount field
		document.getElementById("payment-tip").textContent = "$0.00";
		document.getElementById("payment-total").textContent = document.getElementById("payment-subtotal").textContent;
		document.getElementById("payment-tip-amount-label").remove();
		document.getElementById("payment-tip-field").remove();
	}
}, changeTip = (input) => { // Update tip & total values in total container; make sure tip value is valid
	let inputNum = Number(input);
	const paymentTipField = document.getElementById("payment-tip-field");
	if (inputNum < Number(paymentTipField.min)) inputNum = Number(paymentTipField.min);
	paymentTipField.value = inputNum.toFixed(2);
	document.getElementById("payment-tip").textContent = "$" + paymentTipField.value;
	const paymentTotal = Number(document.getElementById("payment-subtotal").textContent.slice(1)) + inputNum;
	document.getElementById("payment-total").textContent = "$" + paymentTotal.toFixed(2);
}, togglePayMethod = (input) => {
	const currentMethod = document.getElementsByClassName("active-header")[0];
	input.className = "active-header";
	currentMethod.className = "inactive-header";
	const paymentWrappers = document.getElementsByClassName("payment-input-wrapper"), cashNotice = document.getElementById("payment-cash-notice");
	if (input.id === "payment-cash-header") for (const paymentWrapper of paymentWrappers) { // Holy spaghetti code, Batman!
		document.getElementById("pay-name").required = false;
		document.getElementById("pay-number").required = false;
		document.getElementById("pay-exp").required = false;
		document.getElementById("pay-cvc").required = false;
		paymentWrapper.style.display = "none";
		cashNotice.style.display = "block";
	}
	else for (const paymentWrapper of paymentWrappers) {
		document.getElementById("pay-name").required = true;
		document.getElementById("pay-exp").required = true;
		document.getElementById("pay-cvc").required = true;
		paymentWrapper.style.display = "";
		cashNotice.style.display = "";
	}
}, buildPaymentModal = () => {
	const backdrop = document.createElement("div"),
		card = document.createElement("div"),
		cardHeader = document.createElement("button"),
		cashHeader = document.createElement("button"),
		cashNotice = document.createElement("p"),
		totalContainer = document.createElement("div"),
		subtotalLine = document.createElement("p"),
		tipLine = document.createElement("p"),
		totalLine = document.createElement("p"),
		subtotalValue = document.createElement("strong"),
		tipValue = document.createElement("strong"),
		totalValue = document.createElement("strong"),
		form = document.createElement("form"),
		nameField = createLabeledInput({
			id: "pay-name",
			label: "Name on card",
			placeholder: "First Middle Last"
		}), numberField = createLabeledInput({
			id: "pay-number",
			label: "Card number",
			placeholder: "0000 0000 0000 0000",
			maxLength: 19
		}), expField = createLabeledInput({
			id: "pay-exp",
			label: "Expiry (MM/YY)",
			placeholder: "00/00",
			maxLength: 5
		}), cvcField = createLabeledInput({
			id: "pay-cvc",
			label: "CVC",
			placeholder: "000",
			maxLength: 3
		}), tipContainer = document.createElement("div"),
		tipCheckbox = document.createElement("input"),
		tipLabel = document.createElement("label"),
		errorMsg = document.createElement("p"),
		payBtn = document.createElement("button");

	backdrop.id = "payment-modal";
	backdrop.setAttribute("onclick", "if (event.target === this) this.remove();");
	card.id = "payment-card";
	cardHeader.className = "active-header", cardHeader.id = "payment-card-header", cardHeader.textContent = "Card Payment";
	cardHeader.setAttribute("onclick", "togglePayMethod(this)");
	cashHeader.className = "inactive-header", cashHeader.id = "payment-cash-header", cashHeader.textContent = "Cash Payment";
	cashHeader.setAttribute("onclick", "togglePayMethod(this)");
	cashNotice.id = "payment-cash-notice", cashNotice.textContent = "Make sure to hand your cash to the register!";
	subtotalLine.id = "subtotal-line";
	subtotalLine.append("Subtotal: ", subtotalValue);
	tipLine.id = "tip-line";
	tipLine.append("Tip: ", tipValue);
	totalLine.id = "total-line";
	totalLine.append("Total: ", totalValue);
	subtotalValue.id = "payment-subtotal", subtotalValue.textContent = document.getElementById("subtotal").textContent;
	tipValue.id = "payment-tip", tipValue.textContent = "$" + Number(subtotalValue.textContent.slice(1) * .15).toFixed(2);
	totalValue.id = "payment-total";
	totalContainer.id = "total-container";
	totalContainer.append(subtotalLine, tipLine, totalLine, cashNotice);
	tipContainer.id = "payment-tip-container";
	tipCheckbox.checked = true, tipCheckbox.id = "payment-tip-checkbox", tipCheckbox.type = "checkbox";
	tipCheckbox.setAttribute("onchange", "toggleTip(this);");
	tipLabel.id = "payment-tip-label", tipLabel.textContent = "Add tip";
	tipContainer.append(tipCheckbox, tipLabel);
	form.append(nameField.wrapper, numberField.wrapper, expField.wrapper, cvcField.wrapper, tipContainer, errorMsg, payBtn);
	errorMsg.id = "error";
	payBtn.className = "btn", payBtn.id = "payment-button", payBtn.textContent = "Submit payment", payBtn.type = "submit";

	numberField.inputEl.addEventListener("input", (e) => { e.target.value = formatCardNumber(e.target.value); });
	expField.inputEl.addEventListener("input", (e) => { e.target.value = formatExpiry(e.target.value); });

	form.addEventListener("submit", async (e) => {
		e.preventDefault(); // Avoid page reload

		if (numberField.inputEl.value === "0000 0000 0000 0000") { // Block default card number
			errorMsg.textContent = "Payment declined. Try another card number.", errorMsg.style.display = "block";
			return;
		}

		// Credentials are valid, begin processing payment; reuse submit button for processing
		payBtn.disabled = true, payBtn.textContent = "Processing...";
		payBtn.style.animation = "none", payBtn.style.pointerEvents = "none";

		const orderNum = Math.floor(100000 + Math.random() * 900000);
		const cartItems = [];
		const orderRequest = localStorage.getItem("request") || "";
		const tipAmount = Number(document.querySelector("#payment-tip").innerHTML.slice(1)).toFixed(2);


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
			}
			const order = {
				orderNumber: orderNum,
				items: cartItems,
				request: orderRequest,
				tip: tipAmount
			};

			console.log(order);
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
			cart.splice(0, cart.length);
			updateCart();
			document.getElementById("header-container").remove();
			document.getElementById("checkout-cart").remove();
			document.getElementById("requests-button").remove();
			document.getElementById("subtotal-container").remove();
			document.getElementById("order-button").remove();
			const noItems = document.createElement("h2");
			noItems.id = "no-items", noItems.textContent = "You have no items in the cart!";
			mainContent.append(noItems);
			clearButton.style.display = "none"

			card.innerHTML = "";

			const doneTitle = document.createElement("h4"),
				doneRef = document.createElement("p"),
				doneBtn = document.createElement("button"),
				printBtn = document.createElement("button");

			// Confirm order, randomly generate order number, remove payment card when clicking "Done"

			doneTitle.id = "payment-done-title", doneTitle.textContent = "Order confirmed";
			doneRef.id = "payment-done-reference", doneRef.textContent = `Reference: ORD-${orderNum}`;
			doneBtn.className = "btn", doneBtn.id = "payment-done-button", doneBtn.textContent = "Close";
			doneBtn.setAttribute("onclick", `document.getElementById("payment-modal").remove();`);
			printBtn.className = "btn", printBtn.id = "payment-done-button", printBtn.textContent = "View Receipt";
			printBtn.setAttribute("onclick", `window.location.href = "receipt.html";`);


			// Reuse payment card
			card.innerHTML = "";
			card.append(doneTitle, doneRef, doneBtn, printBtn);
		}, 1200);
	});

	card.append(cardHeader, cashHeader, totalContainer, form);
	backdrop.appendChild(card);
	document.body.appendChild(backdrop);
	toggleTip(tipCheckbox);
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

	let storedMenuData = [];
	try {
		storedMenuData = JSON.parse(menuData);
	} catch (error) {
		console.log(error)
		storedMenuData = [];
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
		itemPriceElem.textContent = `$${Number(cartItem.price).toFixed(2)}`;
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

clearButton.addEventListener("click", () => {
	localStorage.removeItem("cart")
	localStorage.removeItem("request")
	window.location.reload();
});