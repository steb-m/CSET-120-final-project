const checkoutCart = document.getElementById("checkout-cart");
const subtotalElem = document.getElementById("subtotal");
const orderButton = document.getElementById("order-button");

let cart = [];
try {
	const savedCart = JSON.parse(localStorage.getItem("cart"));
	if (Array.isArray(savedCart)) {
		cart = savedCart
			.map((entry) =>
				typeof entry === "string"
					? { title: entry, quantity: 1 }
					: entry && typeof entry.title === "string"
						? {
								title: entry.title,
								quantity:
									typeof entry.quantity === "number" && entry.quantity > 0
										? Math.floor(entry.quantity)
										: 1
							}
						: null
			)
			.filter(Boolean);
	}
} catch {
	cart = [];
}

function saveCheckoutCart() {
	if (cart.length === 0) {
		localStorage.removeItem("cart");
	} else {
		localStorage.setItem("cart", JSON.stringify(cart));
	}
}

function updateTotal() {
	const cartDetails = document.getElementsByClassName("details-container");
	let totalPrice = 0;

	for (const cartDetail of cartDetails) {
		const priceText = cartDetail.getElementsByClassName("item-price")[0]?.textContent || "0";
		const qtyInput = cartDetail.getElementsByClassName("quantity-select")[0];
		const unitPrice = parseFloat(priceText.replace(/[^0-9.]/g, "")) || 0;
		let qty = parseInt(qtyInput?.value, 10);

		if (!Number.isFinite(qty) || qty < 1) {
			qty = 1;
			if (qtyInput) qtyInput.value = 1;
		}

		totalPrice += unitPrice * qty;
	}

	if (subtotalElem) {
		subtotalElem.textContent = `$${totalPrice.toFixed(2)}`;
	}
}

function removeFromCart(itemElem) {
	const title = itemElem.getElementsByClassName("item-title")[0]?.textContent;
	const index = cart.findIndex((entry) => entry.title === title);
	if (index !== -1) {
		cart.splice(index, 1);
	}

	saveCheckoutCart();
	itemElem.remove();

	if (cart.length === 0) {
		if (orderButton) orderButton.style.display = "none";
		if (subtotalElem) subtotalElem.textContent = "$0.00";
	} else {
		updateTotal();
	}
}

if (cart.length > 0 && checkoutCart) {
	fetch("../assets/menu.json")
		.then((response) => {
			if (!response.ok) {
				throw new Error(`HTTP ${response.status} while loading menu.json`);
			}
			return response.json();
		})
		.then((data) => {
			if (!Array.isArray(data.items)) {
				throw new Error("Invalid menu format: expected an 'items' array.");
			}

			let renderedCount = 0;

			for (const cartEntry of cart) {
				const cartItem = data.items.find((item) => item.title === cartEntry.title);
				if (!cartItem) {
					console.warn(`Menu item not found for "${cartEntry.title}".`);
					continue;
				}

				const cartItemElem = document.createElement("li");
				const itemContainer = document.createElement("span");
				const detailsContainer = document.createElement("span");
				const itemImgElem = document.createElement("img");
				const itemTitleElem = document.createElement("h2");
				const itemPriceElem = document.createElement("p");
				const quantitySelect = document.createElement("input");
				const removeButton = document.createElement("button");

				cartItemElem.className = "cart-item";
				itemContainer.className = "item-container";
				detailsContainer.className = "details-container";

				itemImgElem.src = cartItem.image;
				itemImgElem.alt = cartItem.title;

				itemTitleElem.className = "item-title";
				itemTitleElem.textContent = cartItem.title;

				itemPriceElem.className = "item-price";
				itemPriceElem.textContent = `$${Number(cartItem.price).toFixed(2)}`;

				quantitySelect.className = "quantity-select";
				quantitySelect.type = "number";
				quantitySelect.min = 1;
				quantitySelect.value = cartEntry.quantity;
				quantitySelect.setAttribute("onchange", "updateTotal();");

				removeButton.className = "remove-button";
				removeButton.type = "button";
				removeButton.textContent = "Remove";
				removeButton.setAttribute("onclick", "removeFromCart(this.parentNode.parentNode);");

				itemContainer.appendChild(itemImgElem);
				itemContainer.appendChild(itemTitleElem);
				detailsContainer.appendChild(itemPriceElem);
				detailsContainer.appendChild(quantitySelect);
				detailsContainer.appendChild(removeButton);
				cartItemElem.appendChild(itemContainer);
				cartItemElem.appendChild(detailsContainer);
				checkoutCart.appendChild(cartItemElem);

				renderedCount += 1;
			}

			updateTotal();
			if (orderButton) {
				orderButton.style.display = renderedCount > 0 ? "" : "none";
			}
		})
		.catch((error) => {
			console.error("Unable to load checkout menu items:", error);
		});
} else {
	if (orderButton) orderButton.style.display = "none";
	if (subtotalElem) subtotalElem.textContent = "$0.00";
}
