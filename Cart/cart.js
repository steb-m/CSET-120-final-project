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
<<<<<<< HEAD
	const inputValue = Number(input.value), inputMax = Number(input.max)
	if (inputValue > inputMax) input.value = inputMax;
	else {
		const inputMin = Number(input.min);
		if (inputValue < inputMin) input.value = inputMin;
	}
=======
	if (input.value > 99) input.value = 99;
	else if (input.value < 1) input.value = 1;
>>>>>>> main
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
<<<<<<< HEAD
		itemPriceElem.className = "item-price", itemPriceElem.textContent = `$${cartItem.price.toFixed(2)}`;
		quantitySelect.className = "qty-select", quantitySelect.max = 99, quantitySelect.min = 1, quantitySelect.type = "number", quantitySelect.value = 1;
=======
		itemPriceElem.className = "item-price";
		itemPriceElem.textContent = `$${cartItem.price.toFixed(2)}`;
		quantitySelect.className = "quantity-select", quantitySelect.type = "number", quantitySelect.value = 1;
>>>>>>> main
		quantitySelect.setAttribute("onchange", "updateQuantity(this);");
		removeButton.className = "remove-button", removeButton.textContent = "Remove",
		removeButton.setAttribute("onclick", "removeFromCart(this.parentNode.parentNode);");
		itemContainer.appendChild(itemImgElem), itemContainer.appendChild(itemTitleElem);
		detailsContainer.appendChild(itemPriceElem), detailsContainer.appendChild(quantitySelect), detailsContainer.appendChild(removeButton);
		cartItemElem.appendChild(itemContainer), cartItemElem.appendChild(detailsContainer);
		checkoutCart.appendChild(cartItemElem);

	}
	updateTotal();
<<<<<<< HEAD
});
=======
	orderButton.style.display = "";
});

function createLabeledInput({ id, label, placeholder, maxLength }) {
	const wrapper = document.createElement("div");
	wrapper.style.marginBottom = "10px";

	const labelEl = document.createElement("label");
	labelEl.htmlFor = id;
	labelEl.textContent = label;
	labelEl.style.display = "block";
	labelEl.style.fontSize = "14px";
	labelEl.style.marginBottom = "4px";

	const inputEl = document.createElement("input");
	inputEl.id = id;
	inputEl.type = "text";
	inputEl.placeholder = placeholder;
	inputEl.required = true;
	if (maxLength) inputEl.maxLength = maxLength;
	inputEl.style.width = "100%";
	inputEl.style.padding = "8px";
	inputEl.style.boxSizing = "border-box";

	wrapper.append(labelEl, inputEl);
	return { wrapper, inputEl };
}

function formatCardNumber(value) {
	const digitsOnly = value.replace(/\D/g, "").slice(0, 16);
	const groups = digitsOnly.match(/.{1,4}/g);
	return groups ? groups.join(" ") : "";
}

function formatExpiry(value) {
	const digits = value.replace(/\D/g, "").slice(0, 4);
	if (digits.length <= 2) return digits;
	return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function buildPaymentModal() {
	const backdrop = document.createElement("div");
	backdrop.id = "payment-modal";
	backdrop.style.display = "none";
	backdrop.style.position = "fixed";
	backdrop.style.inset = "0";
	backdrop.style.background = "rgba(35, 0, 0, 0.78)";
	backdrop.style.backdropFilter = "blur(4px)";
	backdrop.style.justifyContent = "center";
	backdrop.style.alignItems = "center";
	backdrop.style.zIndex = "1000";
	backdrop.style.padding = "16px";

	const card = document.createElement("div");
	card.style.background = "linear-gradient(145deg, #541414, #2b0b0b)";
	card.style.color = "#fff4d6";
	card.style.padding = "24px";
	card.style.border = "2px solid goldenrod";
	card.style.borderRadius = "14px";
	card.style.boxShadow = "0 18px 50px rgba(0, 0, 0, 0.55)";
	card.style.width = "100%";
	card.style.maxWidth = "360px";
	card.style.boxSizing = "border-box";
	card.style.fontFamily = "Arial, sans-serif";

	const header = document.createElement("div");
	header.style.display = "flex";
	header.style.justifyContent = "space-between";
	header.style.alignItems = "center";
	header.style.marginBottom = "12px";

	const heading = document.createElement("h3");
	heading.textContent = "Card Payment";
	heading.style.margin = "0";
	heading.style.color = "goldenrod";

	const closeBtn = document.createElement("button");
	closeBtn.type = "button";
	closeBtn.textContent = "X";
	closeBtn.style.border = "1px solid goldenrod";
	closeBtn.style.borderRadius = "6px";
	closeBtn.style.background = "#7b1717";
	closeBtn.style.color = "#fff4d6";
	closeBtn.style.padding = "5px 7.5px";
	closeBtn.style.aspectRatio = "1";
	closeBtn.style.verticalAlign = "baseline";
	closeBtn.style.cursor = "pointer";
	closeBtn.addEventListener("click", () => {
		backdrop.style.display = "none";
	});

	header.append(heading, closeBtn);

	const totalLine = document.createElement("p");
	totalLine.style.margin = "0 0 14px";
	totalLine.style.padding = "10px 12px";
	totalLine.style.background = "rgba(0, 0, 0, 0.22)";
	totalLine.style.borderRadius = "7px";
	const totalValue = document.createElement("strong");
	totalValue.textContent = "$0.00";
	totalValue.style.color = "goldenrod";
	totalLine.append("Total: ", totalValue);

	const form = document.createElement("form");
	const nameField = createLabeledInput({
		id: "pay-name",
		label: "Name on card",
		placeholder: "Austin Rabert"
	});
	const numberField = createLabeledInput({
		id: "pay-number",
		label: "Card number",
		placeholder: "6969 0420 6969 0420",
		maxLength: 19
	});
	const expField = createLabeledInput({
		id: "pay-exp",
		label: "Expiry (MM/YY)",
		placeholder: "12/28",
		maxLength: 5
	});
	const cvcField = createLabeledInput({
		id: "pay-cvc",
		label: "CVC",
		placeholder: "123",
		maxLength: 4
	});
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

	const errorMsg = document.createElement("p");
	errorMsg.style.color = "#ff7777";
	errorMsg.style.fontSize = "13px";
	errorMsg.style.margin = "6px 0";
	errorMsg.style.display = "none";

	const payBtn = document.createElement("button");
	payBtn.type = "submit";
	payBtn.textContent = "Submit payment";
	payBtn.style.width = "100%";
	payBtn.style.padding = "10px";
	payBtn.style.marginTop = "6px";
	payBtn.style.cursor = "pointer";
	payBtn.style.border = "1px solid goldenrod";
	payBtn.style.borderRadius = "7px";
	payBtn.style.background = "goldenrod";
	payBtn.style.color = "#3b1010";
	payBtn.style.fontWeight = "bold";

	form.append(nameField.wrapper, numberField.wrapper, expField.wrapper, cvcField.wrapper, errorMsg, payBtn);

	form.addEventListener("submit", (e) => {
		e.preventDefault();
		const cleanCard = numberField.inputEl.value.replace(/\s+/g, "");

		if (cleanCard === "0000000000000000") {
			errorMsg.textContent = "Payment declined. Try another card number.";
			errorMsg.style.display = "block";
			return;
		}

		errorMsg.style.display = "none";
		payBtn.disabled = true;
		payBtn.textContent = "Processing...";

		setTimeout(() => {
			const orderRef = "ORD-" + Math.floor(100000 + Math.random() * 900000);

			cart.splice(0, cart.length);
			if (typeof updateCart === "function") {
				updateCart();
			}
			checkoutCart.innerHTML = "";
			updateTotal();
			orderButton.style.display = "none";

			card.innerHTML = "";
			const doneTitle = document.createElement("h4");
			doneTitle.textContent = "Order confirmed";
			doneTitle.style.marginTop = "0";
			doneTitle.style.color = "goldenrod";

			const doneRef = document.createElement("p");
			doneRef.textContent = `Reference: ${orderRef}`;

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

if (orderButton) {
	const paymentModal = buildPaymentModal();
	orderButton.addEventListener("click", () => {
		if (cart.length === 0) return;
		paymentModal.open(subtotalElem.textContent);
	});
}
>>>>>>> main
