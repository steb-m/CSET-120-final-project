const mainContent = document.getElementsByTagName("main")[0], noItems = document.createElement("h2");
noItems.id = "no-items", noItems.textContent = "You have no items in the cart!";

const updateTotal = () => {
	const cartDetails = document.getElementsByClassName("details-container");
	let totalPrice = 0;

	for (const cartDetail of cartDetails) {
		totalPrice += Number(cartDetail.getElementsByClassName("item-price")[0].textContent.substring(1)) * cartDetail.getElementsByClassName("quantity-select")[0].value;
	}

	document.getElementById("subtotal").textContent = `$${totalPrice.toFixed(2)}`;
}, removeFromCart = (item) => {
	cart.splice(cart.indexOf(item.getElementsByClassName("item-title")[0].textContent), 1);

	if (cart.length === 0) {
		document.getElementById("checkout-cart").remove();
		document.getElementById("subtotal-container").remove();
		document.getElementById("request-button").remove();
		document.getElementById("order-button").remove();
		const noItems = document.createElement("h2");
		noItems.id = "no-items", noItems.textContent = "You have no items in the cart!";
		mainContent.append(noItems);
	} else updateTotal();

	updateCart();
	item.remove();
}, updateQuantity = (input) => {
	const inputValue = Number(input.value), inputMax = Number(input.max);

	if (inputValue > inputMax) input.value = inputMax;
	else {
		const inputMin = Number(input.min);
		if (inputValue < inputMin) input.value = inputMin;
	}

	updateTotal();
}, saveRequests = () => {
	localStorage.setItem("request", document.getElementById("requests-input").value);
	document.getElementById("requests-container").remove();
}, loadRequests = () => {
	const requestsContainer = document.createElement("div"),
	requestsBox = document.createElement("div"),
	requestsTitle = document.createElement("h1"),
	requestsInput = document.createElement("textarea"),
	requestsApply = document.createElement("button");

	requestsContainer.id = "requests-container";
	requestsContainer.setAttribute("onclick", "if (event.target === this) this.remove();");
	requestsBox.id = "requests-box";
	requestsTitle.id = "requests-title", requestsTitle.textContent = "Requests";
	requestsInput.id = "requests-input", requestsInput.maxLength = 200, requestsInput.placeholder = "Specify requests here";
	requestsApply.className = "btn", requestsApply.id = "requests-apply", requestsApply.textContent = "Apply";
	requestsApply.setAttribute("onclick", `saveRequests();`)

	try {
		const request = localStorage.getItem("request");
		requestsInput.textContent = request;
	} catch {
		requestsInput.textContent = "";
	}

	requestsBox.appendChild(requestsTitle), requestsBox.appendChild(requestsInput), requestsBox.appendChild(requestsApply);
	requestsContainer.appendChild(requestsBox);
	mainContent.appendChild(requestsContainer);
}, createLabeledInput = ({ id, label, placeholder, maxLength }) => {
	const wrapper = document.createElement("div"),
	labelEl = document.createElement("label"),
	inputEl = document.createElement("input");

	wrapper.className = "payment-input-wrapper";
	labelEl.className = "payment-input-label", labelEl.htmlFor = id, labelEl.textContent = label;
	inputEl.className = "payment-input", inputEl.id = id, inputEl.placeholder = placeholder, inputEl.required = true, inputEl.type = "text";
	if (maxLength) inputEl.maxLength = maxLength;

	wrapper.append(labelEl, inputEl);

	return { wrapper, inputEl };
}, formatCardNumber = (value) => {
	const digitsOnly = value.replace(/\D/g, "").slice(0, 16), groups = digitsOnly.match(/.{1,4}/g);
	return groups ? groups.join(" ") : "";
}, formatExpiry = (value) => {
	const digits = value.replace(/\D/g, "").slice(0, 4);
	if (digits.length <= 2) return digits;
	return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}, toggleTip = (input) => {
	if (input.checked) {
		const tipAmountField = document.createElement("input"),
		tipAmountLabel = document.createElement("label"),
		paymentSubtotal = Number(document.getElementById("payment-subtotal").textContent.slice(1)),
		tipAmount = Number((paymentSubtotal * .15).toFixed(2)),
		paymentTotal = paymentSubtotal + tipAmount;
		tipAmountField.id = "payment-tip-field", tipAmountField.min = .01,
		tipAmountField.step = .01, tipAmountField.type = "number", tipAmountField.value = tipAmount;
		tipAmountField.setAttribute("onchange", "changeTip(this.value);");
		tipAmountLabel.id = "payment-tip-amount-label", tipAmountLabel.textContent = "Tip amount: $";
		document.getElementById("payment-tip-container").append(tipAmountLabel, tipAmountField);
		document.getElementById("payment-tip").textContent = "$" + tipAmount;
		document.getElementById("payment-total").textContent = "$" + paymentTotal;
	} else {
		document.getElementById("payment-tip").textContent = "$0.00";
		document.getElementById("payment-total").textContent = document.getElementById("payment-subtotal").textContent;
		document.getElementById("payment-tip-amount-label").remove();
		document.getElementById("payment-tip-field").remove();
	}
}, changeTip = (input) => {
	let inputNum = Number(input);
	const paymentTipField = document.getElementById("payment-tip-field");
	if (inputNum < Number(paymentTipField.min)) inputNum = Number(paymentTipField.min);
	document.getElementById("payment-tip-field").value = inputNum.toFixed(2);
	document.getElementById("payment-tip").textContent = "$" + document.getElementById("payment-tip-field").value;
	const paymentTotal = Number(document.getElementById("payment-subtotal").textContent.slice(1)) + Number(input);
	document.getElementById("payment-total").textContent = "$" + paymentTotal.toFixed(2);
}, buildPaymentModal = () => {
	const backdrop = document.createElement("div"),
	card = document.createElement("div"),
	header = document.createElement("div"),
	heading = document.createElement("h3"),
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
	header.id = "payment-header";
	header.append(heading);
	heading.id = "payment-heading", heading.textContent = "Card Payment";
	subtotalLine.id = "subtotal-line";
	subtotalLine.append("Subtotal: ", subtotalValue);
	tipLine.id = "tip-line";
	tipLine.append("Tip: ", tipValue);
	totalLine.id = "total-line";
	totalLine.append("Total: ", totalValue);
	subtotalValue.id = "payment-subtotal", subtotalValue.textContent = document.getElementById("subtotal").textContent;
	tipValue.id = "payment-tip", tipValue.textContent = "$" + Number(subtotalValue.textContent.slice(1) * .15).toFixed(2);

	/* Can't convert & add the 2 numbers on same line */
	const subtotalValueNum = Number(subtotalValue.textContent.slice(1)),
	tipValueNum = Number(tipValue.textContent.slice(1)),
	totalValueNum = (subtotalValueNum + tipValueNum).toFixed(2);

	totalValue.id = "payment-total", totalValue.textContent = "$" + totalValueNum;
	totalContainer.id = "total-container";
	totalContainer.append(subtotalLine, tipLine, totalLine);
	tipContainer.id = "payment-tip-container";
	tipCheckbox.checked = true, tipCheckbox.id = "payment-tip-checkbox", tipCheckbox.type = "checkbox";
	tipCheckbox.setAttribute("onchange", "toggleTip(this);");
	tipLabel.id = "payment-tip-label", tipLabel.textContent = "Add tip?";
	tipContainer.append(tipCheckbox, tipLabel);
	form.append(nameField.wrapper, numberField.wrapper, expField.wrapper, cvcField.wrapper, tipContainer, errorMsg, payBtn);
	errorMsg.id = "error";
	payBtn.className = "btn", payBtn.id = "payment-button", payBtn.textContent = "Submit payment", payBtn.type = "submit";

	numberField.inputEl.addEventListener("input", (e) => { e.target.value = formatCardNumber(e.target.value); });
	expField.inputEl.addEventListener("input", (e) => { e.target.value = formatExpiry(e.target.value); });

	form.addEventListener("submit", (e) => {
		e.preventDefault();

		if (numberField.inputEl.value.replace(/\s+/g, "") === "0000000000000000") {
			errorMsg.textContent = "Payment declined. Try another card number.", errorMsg.style.display = "block";
			return;
		}

		payBtn.disabled = true, payBtn.textContent = "Processing...";
		payBtn.style.animation = "none", payBtn.style.pointerEvents = "none";
		setTimeout(() => {
			cart.splice(0, cart.length);
			updateCart();
			document.getElementById("checkout-cart").remove();
			document.getElementById("subtotal-container").remove();
			document.getElementById("request-button").remove();
			document.getElementById("order-button").remove();
			const noItems = document.createElement("h2");
			noItems.id = "no-items", noItems.textContent = "You have no items in the cart!";
			mainContent.append(noItems);

			card.innerHTML = "";

			const doneTitle = document.createElement("h4"),
			doneRef = document.createElement("p"),
			doneBtn = document.createElement("button");

			doneTitle.id = "payment-done-title", doneTitle.textContent = "Order confirmed";
			doneRef.id = "payment-done-reference", doneRef.textContent = `Reference: ORD-${Math.floor(100000 + Math.random() * 900000)}`;
			doneBtn.className = "btn", doneBtn.id = "payment-done-button", doneBtn.textContent = "Close";
			doneBtn.setAttribute("onclick", `document.getElementById("payment-modal").remove();`);

			card.append(doneTitle, doneRef, doneBtn);
		}, 1200);
	});

	card.append(header, totalContainer, form);
	backdrop.appendChild(card);
	document.body.appendChild(backdrop);
	toggleTip(tipCheckbox);
}

if (cart.length > 0) fetch("../assets/menu.json").then(response => response.json()).then(data => {
	const checkoutCart = document.createElement("ul"),
	requestButton = document.createElement("button"),
	orderButton = document.createElement("button"),
	subtotalContainer = document.createElement("div"),
	subtotalLabel = document.createElement("label"),
	subtotalElem = document.createElement("p");
	checkoutCart.id = "checkout-cart";
	requestButton.className = "btn", requestButton.id = "request-button", requestButton.textContent = "Requests";
	requestButton.setAttribute("onclick", "loadRequests();");
	orderButton.className = "btn", orderButton.id = "order-button", orderButton.textContent = "Order";
	orderButton.setAttribute("onclick", `buildPaymentModal();`);
	subtotalContainer.id = "subtotal-container";
	subtotalLabel.id = "subtotal-header", subtotalLabel.textContent = "Subtotal";
	subtotalElem.id = "subtotal";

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
	updateTotal();
});
else mainContent.append(noItems);