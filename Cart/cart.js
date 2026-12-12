const updateTotal = () => {
	const cartDetails = document.getElementsByClassName("details-container");
	let totalPrice = 0;
	for (const cartDetail of cartDetails) {
		totalPrice += Number(cartDetail.getElementsByClassName("item-price")[0].textContent.substring(1)) * cartDetail.getElementsByClassName("quantity-select")[0].value;
	}
	document.getElementById("subtotal").textContent = `$${totalPrice.toFixed(2)}`;
}, removeFromCart = (item) => {
	cart.splice(cart.indexOf(item.getElementsByClassName("item-title")[0].textContent), 1);
	if (cart.length === 0) document.getElementById("order-button").style.display = "none";
	updateCart();
	item.remove();
	updateTotal();
}, updateQuantity = (input) => {
	if (input.value > 99) input.value = 99;
	else if (input.value < 1) input.value = 1;
	updateTotal();
}, createLabeledInput = ({ id, label, placeholder, maxLength }) => {
	const wrapper = document.createElement("div"),
	labelEl = document.createElement("label"),
	inputEl = document.createElement("input");
	wrapper.append(labelEl, inputEl);

	wrapper.className = "payment-input-wrapper";
	labelEl.className = "payment-input-label", labelEl.htmlFor = id, labelEl.textContent = label;
	inputEl.className = "payment-input", inputEl.id = id, inputEl.placeholder = placeholder, inputEl.required = true, inputEl.type = "text";

	if (maxLength) inputEl.maxLength = maxLength;

	return { wrapper, inputEl };
}, formatCardNumber = (value) => {
	const digitsOnly = value.replace(/\D/g, "").slice(0, 16), groups = digitsOnly.match(/.{1,4}/g);
	return groups ? groups.join(" ") : "";
}, formatExpiry = (value) => {
	const digits = value.replace(/\D/g, "").slice(0, 4);
	if (digits.length <= 2) return digits;
	return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}, buildPaymentModal = () => {
	const backdrop = document.createElement("div"),
	card = document.createElement("div"),
	header = document.createElement("div"),
	heading = document.createElement("h3"),
	closeBtn = document.createElement("button"),
	totalLine = document.createElement("p"),
	totalValue = document.createElement("strong"),
	form = document.createElement("form"),
	nameField = createLabeledInput({
		id: "pay-name",
		label: "Name on card",
		placeholder: "Austin Rabert"
	}), numberField = createLabeledInput({
		id: "pay-number",
		label: "Card number",
		placeholder: "6969 0420 6969 0420",
		maxLength: 19
	}), expField = createLabeledInput({
		id: "pay-exp",
		label: "Expiry (MM/YY)",
		placeholder: "12/28",
		maxLength: 5
	}), cvcField = createLabeledInput({
		id: "pay-cvc",
		label: "CVC",
		placeholder: "123",
		maxLength: 4
	}), errorMsg = document.createElement("p"),
	payBtn = document.createElement("button");

	backdrop.id = "payment-modal";
	card.id = "payment-card";
	header.id = "payment-header";
	header.append(heading, closeBtn);
	heading.id = "payment-heading", heading.textContent = "Card Payment";
	closeBtn.id = "close-button", closeBtn.textContent = "X";
	closeBtn.setAttribute("onclick", `document.getElementById("payment-modal").style.display = "";`);
	totalLine.id = "total-line";
	totalLine.append("Total: ", totalValue);
	totalValue.id = "total", totalValue.textContent = "$0.00";
	form.append(nameField.wrapper, numberField.wrapper, expField.wrapper, cvcField.wrapper, errorMsg, payBtn);
	errorMsg.id = "error";
	payBtn.id = "payment-button", payBtn.textContent = "Submit payment", payBtn.type = "submit";

	for (const field of [nameField, numberField, expField, cvcField]) {
		field.wrapper.firstChild.style.color = "#f2c14e";
		field.inputEl.style.border = "1px solid #a56a24";
		field.inputEl.style.borderRadius = "6px";
		field.inputEl.style.background = "#fff8e7";
		field.inputEl.style.color = "#3b1010";
	}

	numberField.inputEl.addEventListener("input", (e) => {
		e.target.value = formatCardNumber(e.target.value);
	});
	expField.inputEl.addEventListener("input", (e) => {
		e.target.value = formatExpiry(e.target.value);
	});

	form.addEventListener("submit", (e) => {
		e.preventDefault();

		if (numberField.inputEl.value.replace(/\s+/g, "") === "0000000000000000") {
			errorMsg.textContent = "Payment declined. Try another card number.", errorMsg.style.display = "block";
			return;
		}

		payBtn.disabled = true, payBtn.textContent = "Processing...";
		setTimeout(() => {
			cart.splice(0, cart.length);
			updateCart();
			document.getElementById("checkout-cart").remove();
			updateTotal();
			document.getElementById("order-button").remove();

			card.remove();
			const doneTitle = document.createElement("h4");
			doneTitle.textContent = "Order confirmed";
			doneTitle.style.marginTop = "0";
			doneTitle.style.color = "goldenrod";

			const doneRef = document.createElement("p");
			doneRef.textContent = `Reference: ORD-${Math.floor(100000 + Math.random() * 900000)}`;

			const doneBtn = document.createElement("button");
			doneBtn.type = "button";
			doneBtn.textContent = "Close";
			doneBtn.style.padding = "9px 18px";
			doneBtn.style.border = "1px solid goldenrod";
			doneBtn.style.borderRadius = "7px";
			doneBtn.style.background = "goldenrod";
			doneBtn.style.color = "#3b1010";
			doneBtn.style.fontWeight = "bold";
			doneBtn.style.cursor = "pointer";
			doneBtn.addEventListener("click", () => {
				backdrop.style.display = "none";
			});

			card.append(doneTitle, doneRef, doneBtn);
		}, 1200);
	});

	card.append(header, totalLine, form);
	backdrop.appendChild(card);
	document.body.appendChild(backdrop);

	return {
		open(amountText) {
			totalValue.textContent = amountText;
			errorMsg.style.display = "none";
			backdrop.style.display = "flex";
		}
	};
}
if (cart.length > 0) fetch("../assets/menu.json").then(response => response.json()).then(data => {
	document.getElementById("no-items").remove();
	const checkoutCart = document.createElement("ul"),
	orderButton = document.createElement("button"),
	subtotalContainer = document.createElement("div"),
	subtotalLabel = document.createElement("label"),
	subtotalElem = document.createElement("p");
	checkoutCart.id = "checkout-cart";
	orderButton.className = "btn", orderButton.id = "order-button", orderButton.textContent = "Order";
	orderButton.setAttribute("onclick", `paymentModal.open(document.getElementById("subtotal").textContent);`);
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
		quantitySelect.className = "quantity-select", quantitySelect.type = "number", quantitySelect.value = 1;
		quantitySelect.setAttribute("onchange", "updateQuantity(this);");
		removeButton.className = "remove-button", removeButton.textContent = "Remove",
		removeButton.setAttribute("onclick", "removeFromCart(this.parentNode.parentNode);");
		itemContainer.appendChild(itemImgElem), itemContainer.appendChild(itemTitleElem);
		detailsContainer.appendChild(itemPriceElem), detailsContainer.appendChild(quantitySelect), detailsContainer.appendChild(removeButton);
		cartItemElem.appendChild(itemContainer), cartItemElem.appendChild(detailsContainer);
		checkoutCart.appendChild(cartItemElem);
	}
	subtotalContainer.appendChild(subtotalLabel), subtotalContainer.appendChild(subtotalElem);
	const mainPage = document.getElementsByTagName("main")[0];
	mainPage.appendChild(checkoutCart), mainPage.appendChild(subtotalContainer), mainPage.appendChild(orderButton);
	updateTotal();
});

const paymentModal = buildPaymentModal();