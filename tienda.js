const unitPrice = 13;
const photoBase = 'https://static.vapsolo.com/uploads/sites/';
const products = [
  { id: 'berry-soda', name: 'Berry Soda', stock: 0, image: '4/2026/09/18-Berry-Soda.png' },
  { id: 'black-ice-dragonfruit-strawberry', name: 'Black Ice Dragonfruit Strawberry', stock: 0, image: '12/2026/10/10-Black-Ice-Dragonfruit-Strawberry-1.webp' },
  { id: 'cool-mint', name: 'Cool Mint', stock: 0, image: '4/2026/09/7-Cool-Mint.png' },
  { id: 'juicy-peach-ice', name: 'Juicy Peach Ice', stock: 0, image: '4/2026/09/20-Juicy-Peach-Ice.png' },
  { id: 'lemon-lime', name: 'Lemon Lime', stock: 0, image: '4/2026/09/6-Lemon-Lime.png' },
  { id: 'triple-melon', name: 'Triple Melon', stock: 0, image: '4/2026/09/16-Triple-Melon.png' },
  { id: 'blueberry-ice', name: 'Blueberry Ice', stock: 0, image: '4/2026/09/2-Blueberry-Ice.png' },
  { id: 'cocoloco', name: 'Cocoloco', stock: 0, image: '4/2026/09/17-Cocoloco.png' },
  { id: 'cotton-candy', name: 'Cotton Candy', stock: 0, image: '4/2026/09/19-Cotton-Candy.png' },
  { id: 'double-apple', name: 'Double Apple', stock: 0, image: '4/2026/09/3-Double-Apple.png' },
  { id: 'love-66', name: 'Love 66', stock: 0, image: '4/2026/09/1-love-66.png' },
  { id: 'peach-berry', name: 'Peach Berry', stock: 0, image: '4/2026/09/15-Peach-Berry.png' },
  { id: 'peach-mango-pineapple', name: 'Peach Mango Pineapple', stock: 0, image: '4/2026/09/13-Peach-Mango-Pineapple.png' },
  { id: 'pink-lemonade', name: 'Pink Lemonade', stock: 0, image: '4/2026/09/11-Pink-Lemonade.png' },
  { id: 'raspberry-watermelon', name: 'Raspberry Watermelon', stock: 0, image: '4/2026/09/9-Raspberry-Watermelon.png' },
  { id: 'strawberry-banana', name: 'Strawberry Banana', stock: 0, image: '4/2026/09/8-Strawberry-Banana.png' },
  { id: 'strawberry-ice', name: 'Strawberry Ice', stock: 0, image: '4/2026/09/12-Strawberry-Ice.png' },
  { id: 'strawberry-kiwi', name: 'Strawberry Kiwi', stock: 0, image: '4/2026/09/5-Strawberry-Kiwi.png' },
  { id: 'triple-cherry', name: 'Triple Cherry', stock: 0, image: '4/2026/09/14-Triple-Cherry.png' },
  { id: 'watermelon-ice', name: 'Watermelon Ice', stock: 0, image: '4/2026/09/4-Watermelon-Ice.png' }
];

const storageKey = 'vapershop-reus-cart-v1';
const element = id => document.getElementById(id);
const money = amount => amount + ' €';
const productsById = new Map(products.map(product => [product.id, product]));
const addButtons = new Map();
const cards = new Map();
const cart = new Map();
let toastTimer;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  for (const product of products) {
    const quantity = saved?.[product.id];
    if (product.stock > 0 && Number.isInteger(quantity) && quantity > 0) {
      cart.set(product.id, Math.min(quantity, product.stock));
    }
  }
} catch {
  // The cart remains usable when storage is unavailable.
}

function addCard(product) {
  const card = element('product-template').content.firstElementChild.cloneNode(true);
  const photo = card.querySelector('.card-photo');
  photo.src = photoBase + product.image + '?format=webp&quality=80&width=320';
  photo.alt = 'VapSolo SUPER+ · ' + product.name;
  cards.set(product.id, card);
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

products.forEach(addCard);

element('flavor-search').addEventListener('input', event => {
  const search = event.target.value.trim().toLocaleLowerCase('es');
  let matches = 0;
  for (const product of products) {
    const visible = product.name.toLocaleLowerCase('es').includes(search);
    cards.get(product.id).hidden = !visible;
    if (visible) matches++;
  }
  element('flavor-count').textContent = matches === 1 ? '1 sabor' : matches + ' sabores';
  element('no-flavors').hidden = matches > 0;
});

element('gallery-thumbs').addEventListener('click', event => {
  const button = event.target.closest('.gallery-thumb');
  if (!button || button.getAttribute('aria-pressed') === 'true') return;
  const thumbs = element('gallery-thumbs');
  thumbs.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  const photo = element('gallery-image');
  photo.alt = button.getAttribute('aria-label');
  photo.src = button.dataset.photo;
});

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