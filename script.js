const products = [
  { id: 1, title: 'Moonlit Garden', description: 'Limited edition print on archival paper.', price: 95, variant: '11x14"', },
  { id: 2, title: 'Quiet Eyes', description: 'Signed portrait print with subtle textures.', price: 85, variant: '8x10"', },
  { id: 3, title: 'Studio Bloom', description: 'Fine art print from the seasonal collection.', price: 120, variant: '12x16"', },
  { id: 4, title: 'Golden Hour Study', description: 'Small edition print in warm tones.', price: 65, variant: '8x10"', },
];

const state = {
  cart: [],
};

const cartToggle = document.getElementById('cart-toggle');
const cartDrawer = document.getElementById('cart-drawer');
const cartClose = document.getElementById('cart-close');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');

const productGrid = document.getElementById('product-grid');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.site-nav');

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';

  const thumb = document.createElement('div');
  thumb.className = 'product-thumb';
  thumb.textContent = product.title;

  const title = document.createElement('h2');
  title.textContent = product.title;

  const details = document.createElement('p');
  details.textContent = product.description;

  const price = document.createElement('strong');
  price.textContent = `$${product.price}`;

  const button = document.createElement('button');
  button.className = 'button button-primary';
  button.textContent = 'Add to cart';
  button.addEventListener('click', () => addToCart(product));

  card.append(thumb, title, details, price, button);
  return card;
}

function renderProducts() {
  if (!productGrid) return;
  productGrid.innerHTML = '';
  products.forEach(product => productGrid.appendChild(createProductCard(product)));
}

function addToCart(product) {
  const existing = state.cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }
  openCart();
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  renderCart();
}

function renderCart() {
  if (!cartItems || !cartCount || !cartTotal) return;
  cartItems.innerHTML = '';
  const total = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = `$${total.toFixed(2)}`;
  cartCount.textContent = state.cart.length;

  if (state.cart.length === 0) {
    const empty = document.createElement('p');
    empty.textContent = 'Your cart is empty.';
    cartItems.appendChild(empty);
    return;
  }

  state.cart.forEach(item => {
    const row = document.createElement('div');
    row.className = 'cart-item';

    const title = document.createElement('strong');
    title.textContent = `${item.title} x${item.quantity}`;

    const price = document.createElement('p');
    price.textContent = `$${(item.price * item.quantity).toFixed(2)}`;

    const remove = document.createElement('button');
    remove.className = 'button button-secondary';
    remove.textContent = 'Remove';
    remove.addEventListener('click', () => removeFromCart(item.id));

    row.append(title, price, remove);
    cartItems.appendChild(row);
  });
}

function openCart() {
  if (!cartDrawer) return;
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  if (!cartDrawer) return;
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
}

if (cartToggle) {
  cartToggle.addEventListener('click', openCart);
}

if (cartClose) {
  cartClose.addEventListener('click', closeCart);
}

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });
}

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get('name') || '';
    const email = formData.get('email') || '';
    const message = formData.get('message') || '';
    const subject = encodeURIComponent('Artwork inquiry from website');
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:laureta@example.com?subject=${subject}&body=${body}`;
  });
}

renderProducts();
renderCart();
