let menu = { items: [] };

async function loadMenu() {
	try {
		const response = await fetch('../assets/menu.json');
		if (!response.ok) throw new Error(`Could not load menu.json (${response.status})`);

		const savedMenu = await response.json();
		if (!Array.isArray(savedMenu.items)) throw new Error('menu.json has no items array');
		menu = savedMenu;
	} catch (error) {
		console.warn('Using stored menu because menu.json could not be loaded:', error);
		try {
			menu = JSON.parse(localStorage.getItem('menuData')) || { items: [] };
		} catch {
			menu = { items: [] };
		}
	}

	localStorage.setItem('menuData', JSON.stringify(menu));
	renderAdminBanner();
}

async function saveMenu() {
	const menuJson = JSON.stringify(menu, null, 2);
	localStorage.setItem('menuData', menuJson);

	try {
		const response = await fetch('../assets/menu.json', {
			method: 'PUT',
			headers: { 'Content-Type': 'application/json' },
			body: menuJson,
		});

		if (!response.ok) {
			throw new Error(`Could not update menu.json (${response.status})`);
		}
	} catch (error) {
		console.warn('Menu changed in this browser, but menu.json could not be rewritten:', error);
	}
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
	banner.style.cssText = 'border: 2px solid #d97706; background: #fffbeb; padding: 16px; margin: 16px auto; width: 50%; max-width: 600px; box-sizing: border-box; display: block;';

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

	form.addEventListener('submit', async (event) => {
		event.preventDefault();

		const data = new FormData(form);
		const dishTitle = String(data.get('title') || '').trim();
		const dishPrice = Number(data.get('price'));
		const dishCategory = String(data.get('category') || '').trim().toLowerCase();
		const dishImage = String(data.get('image') || '').trim() || 'default.webp';
		const dishDescription = String(data.get('description') || '').trim();

		if (!dishTitle || !Number.isFinite(dishPrice) || !dishCategory || !dishDescription) return;

		menu.items.push({
			title: dishTitle,
			price: dishPrice,
			description: dishDescription,
			image: dishImage,
			category: dishCategory,
		});

		await saveMenu();
		form.reset();
		refreshMenuViews();
	});

	const listHeading = document.createElement('h3');
	listHeading.textContent = `Menu (${menu.items.length} items)`;

	const list = document.createElement('ul');
	list.style.cssText = 'list-style: none; padding: 0; margin: 0;';

	menu.items.forEach((item, index) => {
		const row = document.createElement('li');
		row.style.cssText = 'display: flex; justify-content: space-between; align-items: center; padding: 6px 0; border-bottom: 1px solid #fde68a;';

		const text = document.createElement('span');
		text.textContent = `${item.title} - $${Number(item.price).toFixed(2)} (${item.category})`;

		const removeButton = document.createElement('button');
		removeButton.type = 'button';
		removeButton.textContent = 'Remove';
		removeButton.addEventListener('click', async () => {
			menu.items.splice(index, 1);
			await saveMenu();
			refreshMenuViews();
		});

		row.append(text, removeButton);
		list.appendChild(row);
	});

	banner.append(title, form, listHeading, list);
	document.body.appendChild(banner);
}

loadMenu();