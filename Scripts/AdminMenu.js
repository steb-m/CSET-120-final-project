let menu = { items: [] };
let editingItemId = null;

async function loadAdminMenu() {
	let loadedFromFile = false;

	try {
		const response = await fetch('../assets/menu.json');
		if (!response.ok) throw new Error(`Could not load menu.json (${response.status})`);

		const savedMenu = await response.json();
		if (!Array.isArray(savedMenu.items)) throw new Error('menu.json has no items array');
		menu = savedMenu;
		loadedFromFile = true;
	} catch (error) {
		console.warn('Using stored menu because menu.json could not be loaded:', error);
		try {
			const parsed = JSON.parse(localStorage.getItem('menuData'));
			menu = Array.isArray(parsed?.items) ? parsed : { items: [] };
		} catch {
			menu = { items: [] };
		}
	}

	if (loadedFromFile || menu.items.length > 0) {
		localStorage.setItem('menuData', JSON.stringify(menu));
	}
	renderAdminBanner();
}

async function saveMenu() {
	localStorage.setItem('menuData', JSON.stringify(menu, null, 2));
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
		<input name="type" placeholder="Type (normal, special)" required />
		<input name="image" placeholder="Image file (optional)" />
		<textarea name="description" rows="2" placeholder="Short description" required></textarea>
		<div style="display: flex; gap: 8px;">
			<button type="submit">Add Item</button>
			<button type="button" id="cancel-edit-btn" style="display: none;">Cancel</button>
		</div>
	`;


	const submitButton = form.querySelector('button[type="submit"]');
	const cancelButton = form.querySelector('#cancel-edit-btn');

	function resetFormState() {
		editingItemId = null;
		form.reset();
		submitButton.textContent = 'Add Item';
		cancelButton.style.display = 'none';
	}

	cancelButton.addEventListener('click', resetFormState);

	form.addEventListener('submit', async (event) => {
		event.preventDefault();

		const data = new FormData(form);
		const dishTitle = String(data.get('title') || '').trim();
		const dishPrice = Number(data.get('price'));
		const dishCategory = String(data.get('category') || '').trim().toLowerCase();
		const dishType = String(data.get('type') || '').trim().toLowerCase();
		const dishImage = String(data.get('image') || '').trim() || 'default.webp';
		const dishDescription = String(data.get('description') || '').trim();

		if (!dishTitle || !Number.isFinite(dishPrice) || !dishCategory || !dishDescription) return;
		let index;
		for (let item of menu.items) {
			let dishName = item.title;
			if (dishName === dishTitle) {
				index = menu.items.indexOf(dishName);
				break;
			}
		}
		console.log(index)
		if (index > -1) {
			const targetIndex = menu.items.findIndex((entry) => entry.id === editingItemId);
			if (targetIndex !== -1) {
				menu.items[targetIndex] = {
					...menu.items[targetIndex],
					id: editingItemId,
					title: dishTitle,
					price: dishPrice,
					description: dishDescription,
					image: dishImage,
					category: dishCategory,
					type: dishType
				};
			}
			editingItemId = null;
		} else {
			menu.items.push({
				id: crypto.randomUUID(), //random number generator for unique id
				title: dishTitle,
				price: dishPrice,
				description: dishDescription,
				image: dishImage,
				category: dishCategory,
				type: dishType
			});
		}

		writeToJSON({id: crypto.randomUUID(), //random number generator for unique id
				title: dishTitle,
				price: dishPrice,
				description: dishDescription,
				image: dishImage,
				category: dishCategory,
				type: dishType});

		await saveMenu();
		resetFormState();
		refreshMenuViews();
	});

	const listHeading = document.createElement('h3');
	listHeading.textContent = `Menu (${menu.items.length} items)`;

	const list = document.createElement('ul');
	list.style.cssText = 'list-style: none; padding: 0; margin: 0;';

	menu.items.forEach((item) => {
		const row = document.createElement('li');
		row.style.cssText = 'display: flex; justify-content: space-between; align-items: center; padding: 6px 0; border-bottom: 1px solid #fde68a;';

		const text = document.createElement('span');
		text.textContent = `${item.title} - $${Number(item.price).toFixed(2)} (${item.category})`;

		const actions = document.createElement('div');
		actions.style.cssText = 'display: flex; gap: 6px;';

		const editButton = document.createElement('button');
		editButton.type = 'button';
		editButton.textContent = 'Edit';
		editButton.addEventListener('click', () => {
			editingItemId = item.id ?? null;
			form.elements.title.value = item.title ?? '';
			form.elements.price.value = item.price ?? '';
			form.elements.category.value = item.category ?? '';
			form.elements.type.value = item.type ?? '';
			form.elements.image.value = item.image === 'default.webp' ? '' : (item.image ?? '');
			form.elements.description.value = item.description ?? '';
			submitButton.textContent = 'Update Item';
			cancelButton.style.display = 'inline-block';
			form.elements.title.focus();
		});

		const removeButton = document.createElement('button');
		removeButton.type = 'button';
		removeButton.textContent = 'Remove';
		removeButton.addEventListener('click', async () => {
			const currentIndex = menu.items.findIndex((entry) =>
				item.id ? entry.id === item.id : entry === item
			);
			if (currentIndex !== -1) {
				if (editingItemId && menu.items[currentIndex].id === editingItemId) {
					resetFormState();
				}
				menu.items.splice(currentIndex, 1);
				await saveMenu();
				refreshMenuViews();
			}
		});

		actions.append(editButton, removeButton);
		row.append(text, actions);
		list.appendChild(row);
	});

	banner.append(title, form, listHeading, list);
	document.body.appendChild(banner);
}

loadAdminMenu();