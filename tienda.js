const products = [
  {name:'Salvia', color:'#bed0b5'},
  {name:'Terracota', color:'#e6ab8e'},
  {name:'Lavanda', color:'#c7bddb'}
];
const price = 13;
const key = 'papershop-reus-cart-v1';
const byId = id => document.getElementById(id);
let saved;
try { saved = JSON.parse(localStorage.getItem(key)); } catch {}
let cart = products.map((_, i) => Number.isInteger(saved?.[i]) ? Math.min(99, Math.max(0, saved[i])) : 0);
let timer;
function announce(message) {
  byId('toast').textContent = message;
  clearTimeout(timer);
  timer = setTimeout(() => byId('toast').textContent = '', 2000);
}
function update() {
  const count = cart.reduce((sum,n) => sum+n,0);
  byId('count').textContent = count;
  byId('amount').textContent = count*price+' €';
  byId('checkout').disabled = count === 0;
  byId('lines').innerHTML = products.map((p,i) => cart[i] ? `<div class="line"><span>${p.name}<br><b>${cart[i]*price} €</b></span><div class="qty"><button data-i="${i}" data-step="-1" aria-label="Quitar una unidad de ${p.name}">−</button><span>${cart[i]}</span><button data-i="${i}" data-step="1" aria-label="Añadir una unidad de ${p.name}" ${cart[i]>=99?'disabled':''}>+</button></div></div>` : '').join('') || '<p>Tu cesta está vacía.</p>';
  try { localStorage.setItem(key,JSON.stringify(cart)); } catch {}
}
byId('products').innerHTML = products.map((p,i) => `<article class="card"><div class="cover" style="background:${p.color}"><span class="code">PAPERSHOP</span><strong>${p.name}</strong><span class="code">PS / 0${i+1}</span></div><div class="row"><div><h3>Edición ${p.name}</h3><span>13 €</span></div><button data-add="${i}" aria-label="Añadir edición ${p.name}">Añadir +</button></div></article>`).join('');
byId('products').onclick = e => {
  const b = e.target.closest('[data-add]');
  if (!b) return;
  const i = Number(b.dataset.add);
  if (cart[i]>=99) return announce('Máximo de 99 unidades por modelo');
  cart[i]++;
  update();
  announce(products[i].name+' en tu cesta');
};
byId('lines').onclick = e => {
  const b = e.target.closest('[data-step]');
  if (!b) return;
  cart[Number(b.dataset.i)] += Number(b.dataset.step);
  update();
  (byId('lines').querySelector('[data-i="'+b.dataset.i+'"][data-step="'+b.dataset.step+'"]:not(:disabled)') || byId('close')).focus();
};
byId('bag').onclick = () => { byId('result').textContent=''; byId('cart').showModal(); };
byId('close').onclick = () => byId('cart').close();
byId('checkout').onclick = () => {
  const total = byId('amount').textContent;
  cart.fill(0);
  update();
  byId('result').textContent='Simulación completada por '+total+'. No se ha enviado ningún pedido.';
};
update();
