const unitPrice = 13;
const exampleCatalog = true;
const products = [
  { id: 'frutos-rojos', name: 'Frutos rojos', stock: 8, accent: '#e585aa' },
  { id: 'mango-helado', name: 'Mango helado', stock: 4, accent: '#f0b066' },
  { id: 'menta-fresca', name: 'Menta fresca', stock: 0, accent: '#79d4bb' }
];

const storageKey = 'vapershop-reus-cart-v1';
const element = id => document.getElementById(id);
const money = amount => amount + ' €';
const productsById = new Map(products.map(product => [product.id, product]));
const addButtons = new Map();
const cart = new Map();
let toastTimer;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  for (const product of products) {
    const quantity = saved?.[product.id];
    if (Number.isInteger(quantity) && quantity > 0) {
      cart.set(product.id, Math.min(quantity, product.stock));
    }
  }
} catch {
  // The cart remains usable when storage is unavailable.
}

function addCard(product) {
  const card = element('product-template').content.firstElementChild.cloneNode(true);
  card.style.setProperty('--device-accent', product.accent);
  card.style.setProperty('--haze', product.accent + '59');
  card.querySelector('h3').textContent = product.name;
  card.querySelector('.card-price').textContent = money(unitPrice);

  const stockLabel = card.querySelector('.stock');
  stockLabel.toggleAttribute('data-sold-out', product.stock === 0);
  stockLabel.textContent = product.stock === 0
    ? 'Agotado · 0 unidades'
    : product.stock === 1 ? 'Queda 1 unidad' : 'Quedan ' + product.stock + ' unidades';

  const button = card.querySelector('button');
  addButtons.set(product.id, button);
  button.addEventListener('click', () => {
    if (changeQuantity(product, 1)) announce(product.name + ' en tu cesta');
  });
  element('products').append(card);
}

function announce(message) {
  element('toast').textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { element('toast').textContent = ''; }, 2500);
}

function quantityButton(product, step, disabled) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'action action-quiet';
  button.dataset.product = product.id;
  button.dataset.step = step;
  button.textContent = step > 0 ? '+' : '−';
  button.setAttribute('aria-label', (step > 0 ? 'Añadir una unidad de ' : 'Quitar una unidad de ') + product.name);
  button.disabled = disabled;
  return button;
}

function renderCart() {
  const count = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
  element('count').textContent = count;
  element('amount').textContent = money(count * unitPrice);
  element('checkout').disabled = count === 0;

  const lines = element('lines');
  lines.replaceChildren();
  if (count === 0) lines.textContent = 'Tu cesta está vacía.';

  for (const product of products) {
    const quantity = cart.get(product.id) ?? 0;
    const addButton = addButtons.get(product.id);
    addButton.disabled = quantity >= product.stock;
    addButton.textContent = product.stock === 0 ? 'Agotado' : addButton.disabled ? 'Máximo en la cesta' : 'Añadir a la cesta';
    addButton.setAttribute('aria-label', addButton.textContent + ' · ' + product.name);
    if (quantity === 0) continue;

    const row = document.createElement('div');
    row.className = 'cart-line';
    const details = document.createElement('div');
    const name = document.createElement('strong');
    name.textContent = product.name;
    const subtotal = document.createElement('p');
    subtotal.textContent = money(quantity * unitPrice);
    details.append(name, subtotal);

    const controls = document.createElement('div');
    controls.className = 'quantity';
    const number = document.createElement('span');
    number.textContent = quantity;
    controls.append(quantityButton(product, -1, false), number, quantityButton(product, 1, quantity >= product.stock));
    row.append(details, controls);
    lines.append(row);
  }

  try {
    localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(cart)));
  } catch {
    // The cart remains usable when storage is unavailable.
  }
}

function changeQuantity(product, step) {
  const quantity = (cart.get(product.id) ?? 0) + step;
  if (quantity < 0 || quantity > product.stock) return false;
  if (quantity === 0) cart.delete(product.id);
  else cart.set(product.id, quantity);
  element('result').textContent = '';
  renderCart();
  return true;
}

element('catalog-note').hidden = !exampleCatalog;
products.forEach(addCard);

element('lines').addEventListener('click', event => {
  const button = event.target.closest('button[data-step]');
  if (!button) return;
  const { product, step } = button.dataset;
  if (!changeQuantity(productsById.get(product), Number(step))) return;
  const buttons = [...element('lines').querySelectorAll('button:not(:disabled)')];
  const next = buttons.find(control => control.dataset.product === product && control.dataset.step === step)
    ?? buttons.find(control => control.dataset.product === product)
    ?? element('close');
  next.focus();
});

element('bag').addEventListener('click', () => {
  element('result').textContent = '';
  element('cart').showModal();
});
element('close').addEventListener('click', () => element('cart').close());
element('checkout').addEventListener('click', () => {
  const total = element('amount').textContent;
  cart.clear();
  renderCart();
  element('result').textContent = 'Simulación completada por ' + total + '.';
  element('close').focus();
});
renderCart();