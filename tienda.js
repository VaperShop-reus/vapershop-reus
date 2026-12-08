const photoBase = 'https://static.vapsolo.com/uploads/sites/';
const models = [
  {
    section: 'super-plus',
    name: 'SUPER+',
    priceCents: 1300,
    flavors: [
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
    ]
  },
  {
    section: 'king-pro',
    name: 'King Pro',
    priceCents: 1450,
    flavors: [
      { id: 'king-pro-blue-razz-cherry-ice', name: 'Blue Razz Cherry Ice', stock: 0, image: '4/2026/10/28%E2%80%91BlueRazzCherryIce.png' },
      { id: 'king-pro-happy-ranch', name: 'Happy Ranch', stock: 0, image: '4/2026/10/29%E2%80%91HappyRanch.png' },
      { id: 'king-pro-melon-pineapple-banana', name: 'Melon Pineapple Banana', stock: 0, image: '4/2026/10/30%E2%80%91Melon-Pineapple-Banana.png' },
      { id: 'king-pro-mint-ice', name: 'Mint Ice', stock: 0, image: '4/2026/10/25%E2%80%91MintIce.png' },
      { id: 'king-pro-strawberry-redbull-ice', name: 'Strawberry Redbull Ice', stock: 0, image: '4/2026/10/24%E2%80%91StrawberryRedbullIce.png' },
      { id: 'king-pro-triple-melon', name: 'Triple Melon', stock: 0, image: '4/2026/10/23%E2%80%91TripleMelon.png' },
      { id: 'king-pro-blueberry-sour-raspberry', name: 'Blueberry Sour Raspberry', stock: 0, image: '4/2025/05/blueberry-sour-raspberry.png' },
      { id: 'king-pro-mixed-berry', name: 'Mixed Berry', stock: 0, image: '19/2026/10/Vapsolo-King-Pro-65K-Mixed-Berry.webp' },
      { id: 'king-pro-cherry-cola', name: 'Cherry Cola', stock: 0, image: '4/2025/05/cherry-cola.png' },
      { id: 'king-pro-fizzy-cherry', name: 'Fizzy Cherry', stock: 0, image: '4/2025/12/Vapsolo-King-Pro-Fizzy-Cherry.webp' },
      { id: 'king-pro-cherry-lemon', name: 'Cherry Lemon', stock: 0, image: '4/2025/05/cherry-lemon.png' },
      { id: 'king-pro-coco-loco', name: 'Coco Loco', stock: 0, image: '4/2026/10/22%E2%80%91CocoLoco.png' },
      { id: 'king-pro-cotton-candy', name: 'Cotton Candy', stock: 0, image: '4/2026/10/21%E2%80%91CottonCandy.png' },
      { id: 'king-pro-grape-burst', name: 'Grape Burst', stock: 0, image: '4/2025/05/grape-burst.png' },
      { id: 'king-pro-strawberry-kiwi', name: 'Strawberry Kiwi', stock: 0, image: '4/2025/05/strawberry-kiwi.png' },
      { id: 'king-pro-strawberry-banana', name: 'Strawberry Banana', stock: 0, image: '4/2025/05/strawberry-banana.png' },
      { id: 'king-pro-strawberry-watermelon', name: 'Strawberry Watermelon', stock: 0, image: '4/2025/05/strawberry-watermelon.png' },
      { id: 'king-pro-black-ice-dragon-fruit-strawberry', name: 'Black Ice Dragon Fruit Strawberry', stock: 0, image: '4/2025/05/Black-ice-dragon-fruit-strawberry-2.png' },
      { id: 'king-pro-kiwi-passion-fruit-guava', name: 'Kiwi Passion Fruit Guava', stock: 0, image: '4/2025/05/kiwi-passion-fruit-guava.png' },
      { id: 'king-pro-lemon-mint', name: 'Lemon Mint', stock: 0, image: '4/2026/10/27%E2%80%91LemonMint.png' },
      { id: 'king-pro-lemon-lime', name: 'Lemon Lime', stock: 0, image: '4/2025/05/lemon-lime.png' },
      { id: 'king-pro-pink-lemonade', name: 'Pink Lemonade', stock: 0, image: '4/2025/12/Vapsolo-King-Pro-Pink-lemonade.webp' },
      { id: 'king-pro-love-66', name: 'Love 66', stock: 0, image: '4/2025/05/Love-66-1.png' },
      { id: 'king-pro-monster-mango', name: 'Monster Mango', stock: 0, image: '4/2025/12/Vapsolo-King-Pro-Monster-Mango.webp' },
      { id: 'king-pro-peach-berry', name: 'Peach Berry', stock: 0, image: '4/2025/05/peach-berry.png' },
      { id: 'king-pro-peach-mango-pineapple', name: 'Peach Mango Pineapple', stock: 0, image: '4/2025/05/peach-mango-pineapple.png' },
      { id: 'king-pro-pina-colada', name: 'Piña Colada', stock: 0, image: '4/2025/12/Vapsolo-King-Pro-Pina-Colada.webp' },
      { id: 'king-pro-watermelon-ice', name: 'Watermelon Ice', stock: 0, image: '4/2025/05/watermelon-ice.png' },
      { id: 'king-pro-sex-on-the-beach', name: 'Sex on the Beach', stock: 0, image: '4/2025/12/Vapsolo-King-Pro-Sex-on-the-Beach.webp' },
      { id: 'king-pro-strawberry-mango', name: 'Strawberry Mango', stock: 0, image: '4/2026/10/26%E2%80%91StrawberryMango.png' }
    ]
  }
];

const element = id => document.getElementById(id);
function money(cents) {
  return (cents / 100).toLocaleString('es-ES', {
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2
  }) + ' €';
}

function makeCard(product, model) {
  const card = element('product-template').content.firstElementChild.cloneNode(true);
  const photo = card.querySelector('.card-photo');
  photo.src = photoBase + product.image + '?format=webp&quality=80&width=320';
  photo.alt = 'VapSolo ' + model.name + ' · ' + product.name;
  card.querySelector('h3').textContent = product.name;
  card.querySelector('.card-price').textContent = money(model.priceCents);

  const stockLabel = card.querySelector('.stock');
  stockLabel.toggleAttribute('data-sold-out', product.stock === 0);
  stockLabel.textContent = product.stock === 0
    ? 'Agotado · 0 unidades'
    : product.stock === 1 ? 'Queda 1 unidad' : 'Quedan ' + product.stock + ' unidades';
  return card;
}

for (const model of models) {
  const section = element(model.section);
  const grid = section.querySelector('.catalog-grid');
  const flavorCount = section.querySelector('.flavor-count');
  const noFlavors = section.querySelector('.no-flavors');
  const cards = model.flavors.map(flavor => makeCard(flavor, model));
  grid.append(...cards);
  section.querySelector('[data-unit-price]').textContent = money(model.priceCents);

  section.querySelector('.catalog-search input').addEventListener('input', event => {
    const search = normalizeFlavor(event.target.value.trim());
    let matches = 0;
    for (const [index, product] of model.flavors.entries()) {
      const visible = normalizeFlavor(product.name).includes(search);
      cards[index].hidden = !visible;
      if (visible) matches++;
    }
    flavorCount.textContent = matches === 1 ? '1 sabor' : matches + ' sabores';
    noFlavors.hidden = matches > 0;
  });

  const thumbs = section.querySelector('.gallery-thumbs');
  const galleryPhoto = section.querySelector('.gallery-main');
  thumbs.addEventListener('click', event => {
    const button = event.target.closest('.gallery-thumb');
    if (!button || button.getAttribute('aria-pressed') === 'true') return;
    thumbs.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    galleryPhoto.alt = button.getAttribute('aria-label');
    galleryPhoto.src = button.dataset.photo;
  });
}

function normalizeFlavor(name) {
  return name.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es');
}

const modelLinks = document.querySelectorAll('.model-link');

function showRequestedModel() {
  const target = element(window.location.hash.slice(1));
  const requestedModel = target?.closest('.model');
  const selectedModel = requestedModel ?? element(models[0].section);

  for (const link of modelLinks) {
    const section = element(link.hash.slice(1));
    const selected = section === selectedModel;
    section.hidden = !selected;
    if (selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }

  if (requestedModel) target.scrollIntoView({ block: 'start', behavior: 'instant' });
}

window.addEventListener('hashchange', showRequestedModel);
showRequestedModel();