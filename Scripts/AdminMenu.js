const INITIAL_MENU = {
	items: [
		{
			title: 'Beef & Broccoli',
			price: 8.99,
			description: 'Tender beef and crisp broccoli tossed in a savory garlic-soy sauce.',
			image: 'beefAndBroccoli.webp',
			category: 'beef',
		},
		{
			title: 'Beef Chow Fun',
			price: 7.99,
			description: 'Smoky rice noodles stir-fried with tender beef and fresh scallions.',
			image: 'beefChowFun.webp',
			category: 'beef',
		},
		{
			title: 'Beef Lo Mein',
			price: 9.99,
			description: 'This is a bowl of beef lo mein.',
			image: 'beefLoMein.webp',
			category: 'beef',
		},
		{
			title: 'Char Siu Pork',
			price: 5.99,
			description: 'Barbecue-glazed pork roasted until tender, juicy, and caramelized.',
			image: 'charSiuPork.webp',
			category: 'pork',
		},
		{
			title: 'Chicken Lo Mein',
			price: 6.99,
			description: 'Stir-fried egg noodles with tender chicken, crisp vegetables, and a savory garlic-soy glaze.',
			image: 'chickenLoMein.jpg',
			category: 'chicken',
		},
		{
			title: 'Vegetable Fried Rice',
			price: 4.69,
			description: 'Fluffy rice tossed with garden vegetables, egg, and a touch of sesame.',
			image: 'friedRice.webp',
			category: 'rice',
		},
		{
			title: 'Kung Pao Chicken',
			price: 7.49,
			description: 'Wok-seared chicken, peanuts, and peppers in a lively sweet-and-spicy sauce.',
			image: 'kungPaoChicken.webp',
			category: 'chicken',
		},
		{
			title: 'Orange Chicken',
			price: 7.69,
			description: 'Crispy chicken glazed with a bright, sweet orange sauce.',
			image: 'orangeChicken.webp',
			category: 'chicken',
		},
		{
			title: 'Pork Dumplings',
			price: 5.79,
			description: 'Juicy pork dumplings with ginger and scallions, served with tangy dipping sauce.',
			image: 'porkDumpling.webp',
			category: 'pork',
		},
		{
			title: 'Shrimp Lo Mein',
			price: 8.49,
			description: 'Soft noodles and plump shrimp tossed with crisp vegetables in savory sauce.',
			image: 'shrimpLoMein.webp',
			category: 'seafood',
		},
		{
			title: 'Hot & Sour Soup',
			price: 4.69,
			description: 'A warming, tangy broth with tofu, mushrooms, and a gentle peppery kick.',
			image: 'sourSoup.webp',
			category: 'soup',
		},
	],
};

let menu = getSavedMenu();

function getSavedMenu() {
	const response = localStorage.getItem('menuData');
	if (!response) {
		const copy = JSON.parse(JSON.stringify(INITIAL_MENU));
		localStorage.setItem('menuData', JSON.stringify(copy));
		return copy;
	}

	try {
		const parsed = JSON.parse(response);
		if (Array.isArray(parsed?.items)) return parsed;
	} catch (e) {
		console.warn('Bad menuData in localStorage, resetting to default:', e);
	}

	const fallback = JSON.parse(JSON.stringify(INITIAL_MENU));
	localStorage.setItem('menuData', JSON.stringify(fallback));
	return fallback;
}

function saveMenu() {
	localStorage.setItem('menuData', JSON.stringify(menu));
}

function currentUserIsAdmin() {
	const email = localStorage.getItem('email')?.trim().toLowerCase();
	if (!email) return false;
	return Boolean(users?.get(email)?.isAdmin?.());
}

function refreshMenuViews() {
	renderAdminBanner();
	if (typeof renderMenu === 'function') {
		renderMenu(menu.items);
	}
}

function renderAdminBanner() {
	document.getElementById('admin-banner')?.remove();
	if (!currentUserIsAdmin()) return;

	const banner = document.createElement('div');
	banner.id = 'admin-banner';
	banner.style.cssText = 'border: 2px solid #d97706; background: #fffbeb; padding: 16px; margin: 16px 0;';

	const title = document.createElement('h2');
	title.textContent = 'Manage Menu Items';

	const form = document.createElement('form');
	form.style.cssText = 'display: grid; gap: 8px; max-width: 400px; margin-bottom: 16px;';
	form.innerHTML = `
		<input name="title" placeholder="Dish name" required />
		<input name="price" type="number" step="0.01" min="0" placeholder="Price" required />
		<input name="category" placeholder="Category (beef, chicken, pork, rice, seafood, soup)" required />
		<input name="image" placeholder="Image file (optional)" />
		<textarea name="description" rows="2" placeholder="Short description" required></textarea>
		<button type="submit">Add Item</button>
	`;

	form.addEventListener('submit', (e) => {
		e.preventDefault();
		const data = new FormData(form);
		const dishTitle = String(data.get('title') || '').trim();
		const dishPrice = parseFloat(data.get('price'));
		const dishCategory = String(data.get('category') || '').trim().toLowerCase();
		const dishImage = String(data.get('image') || '').trim() || 'default.webp';
		const dishDesc = String(data.get('description') || '').trim();

		if (!dishTitle || Number.isNaN(dishPrice) || !dishCategory || !dishDesc) return;

		menu.items.push({title: dishTitle, price: dishPrice, description: dishDesc, image: dishImage, category: dishCategory});
		saveMenu();
		form.reset();
		refreshMenuViews();
	});

	const listHeading = document.createElement('h3');
	listHeading.textContent = `Menu (${menu.items.length} items)`;

	const list = document.createElement('ul');
	list.style.cssText = 'list-style: none; padding: 0; margin: 0;';

	menu.items.forEach((item, idx) => {
		const row = document.createElement('li');
		row.style.cssText = 'display: flex; justify-content: space-between; align-items: center; padding: 6px 0; border-bottom: 1px solid #fde68a;';

		const text = document.createElement('span');
		text.textContent = `${item.title} - $${Number(item.price).toFixed(2)} (${item.category})`;

		const delBtn = document.createElement('button');
		delBtn.type = 'button';
		delBtn.textContent = 'Remove';
		delBtn.addEventListener('click', () => {
			menu.items.splice(idx, 1);
			saveMenu();
			refreshMenuViews();
		});

		row.append(text, delBtn);
		list.appendChild(row);
	});

	banner.append(title, form, listHeading, list);
	document.body.appendChild(banner);
}
renderAdminBanner();