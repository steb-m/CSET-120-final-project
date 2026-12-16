let menu = { items: [] }, editingItemId = null;

const renderAdminBanner = () => {
	document.getElementById('admin-banner')?.remove();
	if (!currentUserIsAdmin()) return;

	const banner = document.createElement('div'),
	title = document.createElement('h2'),
	form = document.createElement('form');

	banner.id = 'admin-banner';
	banner.style.cssText = `
		border: 2px solid #d97706; background: #fffbeb; padding: 16px; margin: 16px auto; width: 50%;
		max-width: 600px; box-sizing: border-box; display: block;
	`;

	title.textContent = 'Manage Menu Items';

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
	form.style.cssText = 'display: grid; gap: 8px; max-width: 400px; margin-bottom: 16px;';

	const submitButton = form.querySelector('button[type="submit"]'),
	cancelButton = form.querySelector('#cancel-edit-btn'),
	resetFormState = () => {
		editingItemId = null;
		form.reset();
		submitButton.textContent = 'Add Item';
		cancelButton.style.display = 'none';
	}

	cancelButton.addEventListener('click', resetFormState);

	form.addEventListener('submit', async (e) => {
		e.preventDefault();

		const data = new FormData(form),
		dishTitle = String(data.get('title') || '').trim(),
		dishPrice = Number(data.get('price')),
		dishCategory = String(data.get('category') || '').trim().toLowerCase(),
		dishType = String(data.get('type') || '').trim().toLowerCase(),
		dishImage = String(data.get('image') || '').trim() || 'default.webp',
		dishDescription = String(data.get('description') || '').trim();

		if (!dishTitle || !dishPrice || !dishCategory || !dishDescription) return;

		if (editingItemId !== null) {
			const idx = menu.items.findIndex((entry) => entry.id === editingItemId);
			menu.items[idx] = {
				...menu.items[idx],
				id: editingItemId,
				title: dishTitle,
				price: dishPrice,
				description: dishDescription,
				image: dishImage,
				category: dishCategory,
				type: dishType
			};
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

		localStorage.setItem('menuData', JSON.stringify(menu, null, 2));;
		resetFormState();
		refreshMenuViews();
	});

	const listHeading = document.createElement('h3'),
	list = document.createElement('ul');

	listHeading.textContent = `Menu (${menu.items.length} items)`;

	list.style.cssText = 'list-style: none; padding: 0; margin: 0;';

	menu.items.forEach((item) => {
		const row = document.createElement('li'),
		text = document.createElement('span'),
		actions = document.createElement('div'),
		editButton = document.createElement('button'),
		removeButton = document.createElement('button');

		row.style.cssText = `
			display: flex; justify-content: space-between; align-items: center; padding: 6px 0;
			border-bottom: 1px solid #fde68a;
		`;

		text.textContent = `${item.title} - $${Number(item.price).toFixed(2)} (${item.category})`;

		actions.style.cssText = 'display: flex; gap: 6px;';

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

		removeButton.type = 'button';
		removeButton.textContent = 'Remove';
		removeButton.addEventListener('click', async () => {
			const currentIndex = menu.items.findIndex((entry) =>
				item.id ? entry.id === item.id : entry === item
			);

			if (editingItemId && menu.items[currentIndex].id === editingItemId) resetFormState();
			menu.items.splice(currentIndex, 1);

			localStorage.setItem('menuData', JSON.stringify(menu, null, 2));

			refreshMenuViews();
		});

		actions.append(editButton, removeButton);
		row.append(text, actions);
		list.appendChild(row);
	});

	banner.append(title, form, listHeading, list);
	document.body.appendChild(banner);
}, loadAdminMenu = async () => {
	let loadedFromFile = false;

	try {
		let response; 
			try {
				response = localStorage.getItem('menuData');
				if (JSON.parse(response)) menu = response
			} catch (e) {
				console.log(e);
			}
		if (!response) {
			response = await fetch('../assets/menu.json');
			if (!response.ok) {
				throw new Error(`Could not load menu.json (${response.status})`);
			}
		}

		const savedMenu = await response.json();
		if (!Array.isArray(savedMenu.items)) throw new Error('menu.json has no items array');
		menu = savedMenu;
		loadedFromFile = true;
	} catch (error) {
		console.warn('Using stored menu because menu.json could not be loaded:', error);
		try {
			menu = JSON.parse(localStorage.getItem('menuData'));
		} catch {
			menu = { items: [] };
		}
	}

	if (loadedFromFile || menu.items.length > 0) {
		localStorage.setItem('menuData', JSON.stringify(menu));
	}

	renderAdminBanner();
},
refreshMenuViews = () => {
	renderAdminBanner();

	if (typeof renderMenu === 'function') renderMenu(menu.items);
}

loadAdminMenu();