const STORAGE_KEYS = {
  products: 'sanuzon-products-v1',
  cart: 'sanuzon-cart-v1'
};
const ADMIN_PASSWORD = 'admin';

const starterProducts = [
  { id: 'toy-blocks', name: 'Rainbow stacking blocks', category: 'Toys', price: 18.5, emoji: '🧱', inStock: true, color: '#f7e9dc' },
  { id: 'toy-bear', name: 'Cuddly little bear', category: 'Toys', price: 24, emoji: '🧸', inStock: true, color: '#f4e9e3' },
  { id: 'grocery-apples', name: 'Crispy orchard apples', category: 'Grocery', price: 4.5, emoji: '🍎', inStock: true, color: '#edf2df' },
  { id: 'grocery-cookies', name: 'Happy oat cookies', category: 'Grocery', price: 6.25, emoji: '🍪', inStock: true, color: '#f6edda' },
  { id: 'pet-ball', name: 'Bouncy pup ball', category: 'Pets', price: 8.99, emoji: '🐶', inStock: true, color: '#e8eef5' },
  { id: 'pet-treats', name: 'Tasty tail-wag treats', category: 'Pets', price: 11, emoji: '🦴', inStock: true, color: '#f3e8df' },
  { id: 'toy-puzzle', name: 'Little fox puzzle', category: 'Toys', price: 14.75, emoji: '🦊', inStock: true, color: '#f7ebdc' },
  { id: 'pet-kitty', name: 'Kitty playtime wand', category: 'Pets', price: 9.5, emoji: '🐱', inStock: true, color: '#eee9f4' }
];

const supplementalProducts = [
  { id: 'grocery-bunny-crackers', name: 'Mini Organic Cheddar Bunny Crackers', category: 'Grocery', price: 4.99, emoji: '🐰', inStock: true, inShop: true, color: '#f6edda' },
  { id: 'grocery-smoothie-pouches', name: 'Squeezable Fruit & Veggie Smoothie Pouches', category: 'Grocery', price: 6.5, emoji: '🍓', inStock: true, inShop: true, color: '#f6e8ed' },
  { id: 'grocery-animal-cookies', name: 'Rainbow Whole-Grain Animal Cookies', category: 'Grocery', price: 5.25, emoji: '🍪', inStock: true, inShop: true, color: '#f7e9dc' },
  { id: 'grocery-pretzel-twists', name: 'Mini Pretzel Twists Multipack', category: 'Grocery', price: 4.25, emoji: '🥨', inStock: true, inShop: true, color: '#f6edda' },
  { id: 'grocery-strawberry-crisps', name: 'Freeze-Dried Strawberry Crisps', category: 'Grocery', price: 5.75, emoji: '🍓', inStock: true, inShop: true, color: '#f6e8ed' },
  { id: 'grocery-sparkling-apple', name: 'Kid-Sized Sparkling Apple Juice Cans', category: 'Grocery', price: 5.5, emoji: '🥤', inStock: true, inShop: true, color: '#edf2df' },
  { id: 'grocery-unicorn-cereal', name: 'Unicorn Cereal with Marshmallow Bits', category: 'Grocery', price: 6.75, emoji: '🦄', inStock: true, inShop: true, color: '#eee9f4' },
  { id: 'grocery-graham-bears', name: 'Honey Graham Bear Snacks', category: 'Grocery', price: 4.75, emoji: '🧸', inStock: true, inShop: true, color: '#f7ebdc' },
  { id: 'grocery-sunbutter-sandwiches', name: 'Allergy-Friendly SunButter & Jelly Sandwiches', category: 'Grocery', price: 7.5, emoji: '🥪', inStock: true, inShop: true, color: '#f4e9e3' },
  { id: 'grocery-mini-water', name: 'Mini Bottled Spring Water (8 oz)', category: 'Grocery', price: 4, emoji: '💧', inStock: true, inShop: true, color: '#e8eef5' },
  { id: 'toy-magnetic-tiles', name: '100-Piece Magnetic Building Tiles', category: 'Toys', price: 29.99, emoji: '🧲', inStock: true, inShop: true, color: '#f7e9dc' },
  { id: 'toy-checkout-stand', name: 'Wooden Grocery Store Checkout Stand', category: 'Toys', price: 39.5, emoji: '🛒', inStock: true, inShop: true, color: '#f4e9e3' },
  { id: 'toy-monster-truck', name: 'Remote-Control Monster Truck', category: 'Toys', price: 34.99, emoji: '🚙', inStock: true, inShop: true, color: '#e8eef5' },
  { id: 'toy-giant-teddy', name: 'Plush Giant Teddy Bear', category: 'Toys', price: 32, emoji: '🧸', inStock: true, inShop: true, color: '#f4e9e3' },
  { id: 'toy-coding-robot', name: 'Beginner Coding Robot', category: 'Toys', price: 44.95, emoji: '🤖', inStock: true, inShop: true, color: '#e8eef5' },
  { id: 'toy-board-game-bundle', name: 'Family Board Game Night Bundle', category: 'Toys', price: 27.5, emoji: '🎲', inStock: true, inShop: true, color: '#f6edda' },
  { id: 'toy-race-car-pack', name: 'Die-Cast Metal Race Car 10-Pack', category: 'Toys', price: 18.99, emoji: '🏎️', inStock: true, inShop: true, color: '#f7ebdc' },
  { id: 'toy-space-floor-puzzle', name: '100-Piece Floor Puzzle (Space Theme)', category: 'Toys', price: 16.5, emoji: '🪐', inStock: true, inShop: true, color: '#eee9f4' },
  { id: 'toy-superhero-figures', name: "Kids' Action Figure Superhero Set", category: 'Toys', price: 22.95, emoji: '🦸', inStock: true, inShop: true, color: '#f6e8ed' },
  { id: 'toy-xylophone-drum', name: 'Musical Xylophone & Drum Kit', category: 'Toys', price: 24.5, emoji: '🥁', inStock: true, inShop: true, color: '#edf2df' },
  { id: 'pet-walking-puppy', name: 'Interactive Walking & Barking Puppy Toy', category: 'Pets', price: 36.99, emoji: '🐕', inStock: true, inShop: true, color: '#f4e9e3' },
  { id: 'pet-kitten-vet-kit', name: 'Plush Kitten with Carrier & Vet Kit', category: 'Pets', price: 28.5, emoji: '🐈', inStock: true, inShop: true, color: '#eee9f4' },
  { id: 'pet-goldfish-tank', name: 'Desktop Mini Goldfish Starter Tank', category: 'Pets', price: 39.5, emoji: '🐠', inStock: true, inShop: true, color: '#e8eef5' },
  { id: 'pet-care-guidebook', name: "Kids' Illustrated Pet Care Guidebook", category: 'Pets', price: 12.5, emoji: '📘', inStock: true, inShop: true, color: '#edf2df' },
  { id: 'pet-bone-ball-set', name: 'Toy Dog Bone & Squeaky Ball Set', category: 'Pets', price: 11.5, emoji: '🦴', inStock: true, inShop: true, color: '#f7e9dc' },
  { id: 'pet-adopt-bunny', name: 'Adopt-a-Pet Stuffed Bunny with Certificate', category: 'Pets', price: 18, emoji: '🐇', inStock: true, inShop: true, color: '#f6e8ed' },
  { id: 'pet-hamster-habitrail', name: 'Toy Hamster with Plastic Habitrail Tunnel', category: 'Pets', price: 22, emoji: '🐹', inStock: true, inShop: true, color: '#f6edda' },
  { id: 'pet-axolotl-pillow', name: 'Plush Axolotl Pillow', category: 'Pets', price: 24, emoji: '🦎', inStock: true, inShop: true, color: '#f6e8ed' },
  { id: 'pet-pretend-grooming-set', name: 'Pet Grooming Brush & Shampoo Pretend Set', category: 'Pets', price: 16, emoji: '🪮', inStock: true, inShop: true, color: '#e8eef5' },
  { id: 'pet-glow-ant-habitat', name: 'Glow-in-the-Dark Ant Farm Habitat', category: 'Pets', price: 23, emoji: '🐜', inStock: true, inShop: true, color: '#edf2df' },
  { id: 'baby-rainbow-rings', name: 'Stacking Rainbow Wooden Rings', category: 'Baby & Toddler', price: 16.5, emoji: '🌈', inStock: true, inShop: true, color: '#f7e9dc' },
  { id: 'baby-muslin-swaddles', name: 'Soft Muslin Swaddle Blankets (3-Pack)', category: 'Baby & Toddler', price: 24, emoji: '🍼', inStock: true, inShop: true, color: '#f4e9e3' },
  { id: 'baby-first-words', name: 'Board Book First Words Collection', category: 'Baby & Toddler', price: 18.5, emoji: '📚', inStock: true, inShop: true, color: '#edf2df' },
  { id: 'clothing-rain-jacket', name: 'Waterproof Fleece-Lined Rain Jacket', category: 'Clothing & Accessories', price: 34.99, emoji: '🧥', inStock: true, inShop: true, color: '#e8eef5' },
  { id: 'clothing-gripper-socks', name: 'Non-Slip Gripper Crew Socks (6-Pack)', category: 'Clothing & Accessories', price: 12.5, emoji: '🧦', inStock: true, inShop: true, color: '#f6e8ed' },
  { id: 'clothing-sunglasses', name: 'Polarized Flexible Kid Sunglasses', category: 'Clothing & Accessories', price: 15.5, emoji: '🕶️', inStock: true, inShop: true, color: '#f6edda' },
  { id: 'school-backpack', name: 'Padded Ergonomic School Backpack', category: 'School & Office Supplies', price: 29.99, emoji: '🎒', inStock: true, inShop: true, color: '#e8eef5' },
  { id: 'school-markers', name: 'Washable Broad-Line Markers (24-Count)', category: 'School & Office Supplies', price: 8.5, emoji: '🖍️', inStock: true, inShop: true, color: '#f6e8ed' },
  { id: 'school-lunchbox', name: 'Leak-Proof Bento Lunch Box', category: 'School & Office Supplies', price: 18.75, emoji: '🍱', inStock: true, inShop: true, color: '#edf2df' },
  { id: 'home-star-projector', name: 'Star Projector Galaxy Nightlight', category: 'Home, Bedroom & Outdoors', price: 26.5, emoji: '🌌', inStock: true, inShop: true, color: '#eee9f4' },
  { id: 'home-garden-tools', name: "Kids' Gardening Tool Set & Watering Can", category: 'Home, Bedroom & Outdoors', price: 21.5, emoji: '🪴', inStock: true, inShop: true, color: '#edf2df' },
  { id: 'home-sidewalk-chalk', name: 'Sidewalk Chalk Jumbo Bucket', category: 'Home, Bedroom & Outdoors', price: 9.99, emoji: '🖍️', inStock: true, inShop: true, color: '#f6e8ed' }
];

const defaultCategories = ['Toys', 'Grocery', 'Pets'];
const state = {
  products: loadFromStorage(STORAGE_KEYS.products, starterProducts),
  cart: loadFromStorage(STORAGE_KEYS.cart, {}),
  activeCategory: 'All',
  query: ''
};

const elements = {
  categoryNav: document.querySelector('#category-nav'),
  productGrid: document.querySelector('#product-grid'),
  productTotal: document.querySelector('#product-total'),
  emptyState: document.querySelector('#empty-state'),
  search: document.querySelector('#search-input'),
  cartCount: document.querySelector('#cart-count'),
  overlay: document.querySelector('#overlay'),
  cartPanel: document.querySelector('#cart-panel'),
  cartItems: document.querySelector('#cart-items'),
  cartEmpty: document.querySelector('#cart-empty'),
  cartSummary: document.querySelector('#cart-summary'),
  cartSubtotal: document.querySelector('#cart-subtotal'),
  adminLoginModal: document.querySelector('#admin-login-modal'),
  adminLoginForm: document.querySelector('#admin-login-form'),
  adminPassword: document.querySelector('#admin-password'),
  adminLoginError: document.querySelector('#admin-login-error'),
  adminModal: document.querySelector('#admin-modal'),
  checkoutModal: document.querySelector('#checkout-modal'),
  thankYouModal: document.querySelector('#thank-you-modal'),
  productForm: document.querySelector('#product-form'),
  categorySelect: document.querySelector('#category-select'),
  inventory: document.querySelector('#inventory-list'),
  inventoryCount: document.querySelector('#inventory-count'),
  checkoutForm: document.querySelector('#checkout-form'),
  checkoutTotal: document.querySelector('#checkout-total'),
  toast: document.querySelector('#toast')
};

function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : structuredClone(fallback);
  } catch (error) {
    console.warn(`Could not load ${key} from local storage.`, error);
    return structuredClone(fallback);
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Could not save ${key} to local storage.`, error);
    showToast('Could not save changes in this browser.');
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function formatPrice(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

function getCategories() {
  return [...new Set([...defaultCategories, ...state.products.map((product) => product.category)])];
}

function renderCategories() {
  const categories = ['All', ...getCategories()];
  elements.categoryNav.innerHTML = categories.map((category) => `
    <button class="category-pill ${state.activeCategory === category ? 'active' : ''}"
      type="button" data-category="${escapeHTML(category)}">${category === 'All' ? 'Everything' : escapeHTML(category)}</button>
  `).join('');
  elements.categorySelect.innerHTML = getCategories().map((category) =>
    `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`
  ).join('');
}

function renderProducts() {
  const query = state.query.trim().toLocaleLowerCase();
  const products = state.products.filter((product) => {
    if (product.inShop === false) return false;
    const matchesCategory = state.activeCategory === 'All' || product.category === state.activeCategory;
    const matchesQuery = !query || `${product.name} ${product.category}`.toLocaleLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });
  elements.productTotal.textContent = `${products.length} lovely ${products.length === 1 ? 'find' : 'finds'}`;
  elements.emptyState.classList.toggle('hidden', products.length > 0);
  elements.productGrid.classList.toggle('hidden', products.length === 0);
  elements.productGrid.innerHTML = products.map((product) => `
    <article class="product-card">
      <div class="product-art" style="--art-bg:${escapeHTML(product.color || '#f6f1e7')}">
        <span class="product-category">${escapeHTML(product.category)}</span>
        <span class="product-emoji" aria-hidden="true">${escapeHTML(product.emoji || '🎁')}</span>
        ${product.inStock ? '' : '<span class="stock-badge">Out of stock</span>'}
      </div>
      <div class="product-info">
        <h3>${escapeHTML(product.name)}</h3>
        <div class="product-bottom"><span class="product-price">${formatPrice(product.price)}</span>
          <button class="add-button" type="button" data-add="${escapeHTML(product.id)}"
            aria-label="Add ${escapeHTML(product.name)} to basket" ${product.inStock ? '' : 'disabled'}>+</button>
        </div>
      </div>
    </article>
  `).join('');
  renderCategories();
}

function cartQuantity() {
  const availableIds = new Set(state.products
    .filter((product) => product.inShop !== false && product.inStock)
    .map((product) => product.id));
  return Object.entries(state.cart).reduce((total, [id, quantity]) =>
    total + (availableIds.has(id) ? quantity : 0), 0);
}

function cartTotal() {
  return state.products.reduce((total, product) => {
    if (product.inShop === false || !product.inStock) return total;
    return total + product.price * (state.cart[product.id] || 0);
  }, 0);
}

function renderCart() {
  const availableCartItems = state.products.filter((product) =>
    state.cart[product.id] && product.inStock && product.inShop !== false
  );
  const count = availableCartItems.reduce((total, product) => total + state.cart[product.id], 0);
  elements.cartCount.textContent = count;
  elements.cartEmpty.classList.toggle('hidden', count > 0);
  elements.cartSummary.classList.toggle('hidden', count === 0);
  elements.cartItems.innerHTML = availableCartItems.map((product) => `
    <div class="cart-row">
      <span class="cart-thumb" aria-hidden="true">${escapeHTML(product.emoji || '🎁')}</span>
      <div><h3>${escapeHTML(product.name)}</h3><p>${formatPrice(product.price)} each</p>
        <div class="qty-controls">
          <button type="button" data-quantity="${escapeHTML(product.id)}" data-change="-1" aria-label="Remove one ${escapeHTML(product.name)}">−</button>
          <span>${state.cart[product.id]}</span>
          <button type="button" data-quantity="${escapeHTML(product.id)}" data-change="1" aria-label="Add one ${escapeHTML(product.name)}">+</button>
        </div>
      </div>
      <span class="cart-row-total">${formatPrice(product.price * state.cart[product.id])}</span>
    </div>
  `).join('');
  elements.cartSubtotal.textContent = formatPrice(cartTotal());
  elements.checkoutTotal.textContent = formatPrice(cartTotal());
}

function renderInventory() {
  elements.inventoryCount.textContent = `${state.products.length} products`;
  elements.inventory.innerHTML = state.products.map((product) => `
    <div class="inventory-row ${product.inShop === false ? 'removed' : ''}">
      <span aria-hidden="true">${escapeHTML(product.emoji || '🎁')}</span>
      <span><strong>${escapeHTML(product.name)}</strong><small>${escapeHTML(product.category)} · ${formatPrice(product.price)}</small></span>
      <span class="inventory-actions">
        <button type="button" class="stock-toggle ${product.inStock ? '' : 'out'}" data-stock="${escapeHTML(product.id)}">
          ${product.inStock ? 'In stock' : 'Out of stock'}
        </button>
        <button type="button" class="${product.inShop === false ? 'restore-product' : 'delete-product'}"
          data-listing="${escapeHTML(product.id)}"
          aria-label="${product.inShop === false ? 'Add' : 'Remove'} ${escapeHTML(product.name)} ${product.inShop === false ? 'back to' : 'from'} the shop">
          ${product.inShop === false ? 'Add' : 'Delete'}
        </button>
      </span>
    </div>
  `).join('');
}

function showPanel(panel) {
  closeSurfaces();
  elements.overlay.classList.remove('hidden');
  panel.classList.remove('hidden');
  if (panel === elements.cartPanel) {
    panel.setAttribute('aria-hidden', 'false');
    renderCart();
  }
  const focusable = panel.querySelector('button, input, select');
  focusable?.focus();
}

function showModal(modal) {
  closeSurfaces();
  elements.overlay.classList.remove('hidden');
  modal.classList.remove('hidden');
  modal.querySelector('button, input, select')?.focus();
}

function closeSurfaces() {
  elements.overlay.classList.add('hidden');
  [elements.cartPanel, elements.adminLoginModal, elements.adminModal, elements.checkoutModal, elements.thankYouModal]
    .forEach((surface) => surface.classList.add('hidden'));
  elements.cartPanel.setAttribute('aria-hidden', 'true');
}

let toastTimer;
function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.add('hidden'), 2400);
}

function persistProducts() {
  saveToStorage(STORAGE_KEYS.products, state.products);
}

function persistCart() {
  saveToStorage(STORAGE_KEYS.cart, state.cart);
}

function ensureCatalogProducts() {
  const existingIds = new Set(state.products.map((product) => product.id));
  const missingProducts = [...starterProducts, ...supplementalProducts]
    .filter((product) => !existingIds.has(product.id));
  if (!missingProducts.length) return;
  state.products.push(...missingProducts);
  persistProducts();
}

elements.categoryNav.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  state.activeCategory = button.dataset.category;
  renderProducts();
});

elements.productGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const product = state.products.find((item) => item.id === button.dataset.add);
  if (!product || !product.inStock) return;
  state.cart[product.id] = (state.cart[product.id] || 0) + 1;
  persistCart();
  renderCart();
  showToast(`${product.name} added to your basket!`);
});

elements.search.addEventListener('input', () => {
  state.query = elements.search.value;
  renderProducts();
});

document.querySelector('#cart-open').addEventListener('click', () => showPanel(elements.cartPanel));
document.querySelector('#admin-open').addEventListener('click', () => {
  elements.adminLoginForm.reset();
  elements.adminLoginError.textContent = '';
  showModal(elements.adminLoginModal);
  elements.adminPassword.focus();
});
elements.adminLoginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const password = new FormData(elements.adminLoginForm).get('password');
  if (password !== ADMIN_PASSWORD) {
    elements.adminLoginError.textContent = 'That password did not match. Please try again.';
    elements.adminLoginForm.reset();
    elements.adminPassword.focus();
    return;
  }
  elements.adminLoginForm.reset();
  elements.adminLoginError.textContent = '';
  renderInventory();
  renderCategories();
  showModal(elements.adminModal);
});
elements.overlay.addEventListener('click', closeSurfaces);
document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', closeSurfaces));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeSurfaces();
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    elements.search.focus();
  }
});

elements.cartItems.addEventListener('click', (event) => {
  const button = event.target.closest('[data-quantity]');
  if (!button) return;
  const id = button.dataset.quantity;
  state.cart[id] = (state.cart[id] || 0) + Number(button.dataset.change);
  if (state.cart[id] <= 0) delete state.cart[id];
  persistCart();
  renderCart();
});

elements.productForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(elements.productForm);
  const customCategory = String(formData.get('newCategory') || '').trim();
  const category = customCategory || String(formData.get('category'));
  const price = Number(formData.get('price'));
  const name = String(formData.get('name')).trim();
  if (!name || !category || !Number.isFinite(price) || price <= 0) {
    showToast('Please enter a name, category, and valid price.');
    return;
  }
  const product = {
    id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    category,
    price: Math.round(price * 100) / 100,
    emoji: String(formData.get('emoji') || '').trim() || '🎁',
    inStock: true,
    inShop: true,
    color: ['#f7e9dc', '#edf2df', '#e8eef5', '#f4e9e3'][state.products.length % 4]
  };
  state.products.push(product);
  state.activeCategory = 'All';
  persistProducts();
  elements.productForm.reset();
  renderProducts();
  renderInventory();
  showToast(`${product.name} is on the shelves!`);
});

elements.inventory.addEventListener('click', (event) => {
  const listingButton = event.target.closest('[data-listing]');
  if (listingButton) {
    const product = state.products.find((item) => item.id === listingButton.dataset.listing);
    if (!product) return;
    product.inShop = product.inShop === false;
    if (!product.inShop) delete state.cart[product.id];
    persistProducts();
    persistCart();
    renderProducts();
    renderInventory();
    renderCart();
    showToast(product.inShop ? `${product.name} is back in the shop!` : `${product.name} removed from the shop.`);
    return;
  }

  const button = event.target.closest('[data-stock]');
  if (!button) return;
  const product = state.products.find((item) => item.id === button.dataset.stock);
  if (!product) return;
  product.inStock = !product.inStock;
  persistProducts();
  if (!product.inStock) delete state.cart[product.id];
  persistCart();
  renderProducts();
  renderInventory();
  renderCart();
});

document.querySelector('#checkout-open').addEventListener('click', () => {
  if (cartQuantity() === 0) return;
  showModal(elements.checkoutModal);
});

elements.checkoutForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (cartQuantity() === 0) {
    closeSurfaces();
    showToast('Your basket is empty.');
    return;
  }
  const formData = new FormData(elements.checkoutForm);
  const customerName = String(formData.get('customerName')).trim();
  const payment = formData.get('payment') === 'online' ? 'online' : 'delivery';
  const orderId = Math.random().toString(36).slice(2, 8).toUpperCase();
  document.querySelector('#thank-you-message').textContent =
    `Thank you, ${customerName}! Your ${payment === 'online' ? 'demo online payment' : 'pay-at-delivery order'} is confirmed. We’ll deliver it in 2 days!`;
  document.querySelector('#order-number').textContent = `Your order number: SZ-${orderId}`;
  state.cart = {};
  persistCart();
  elements.checkoutForm.reset();
  renderCart();
  showModal(elements.thankYouModal);
});

document.querySelector('#continue-shopping').addEventListener('click', () => {
  closeSurfaces();
  document.querySelector('#shop').scrollIntoView({ behavior: 'smooth' });
});

ensureCatalogProducts();
renderProducts();
renderCart();
