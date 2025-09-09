/* -------------------------
   Single JS for entire site
   -------------------------
   - Uses localStorage for users, cart, orders
   - Protects pages: home, category, cart, checkout (redirect to index if not logged)
   - Dynamically renders categories, products, brands
*/

// ---------- Sample data: categories -> brands -> products ----------
const CATALOG = {
  "Shoes": [
    { id: "S1", brand:"Nike", name:"Air Running", price:79, img:"img/nike.png" },
    { id: "S2", brand:"Adidas", name:"Sport Runner", price:69, img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800" },
    { id: "S3", brand:"Puma", name:"Street Sneak", price:59, img:"https://images.unsplash.com/photo-1584735174914-6b1ae7fa0b3b?w=800" },
    { id: "S4", brand:"Reebok", name:"Classic Walk", price:49, img:"https://images.unsplash.com/photo-1618375531914-907f0ccf1f1c?w=800" }
  ],
  "Electronics": [
    { id: "E1", brand:"Apple", name:"Smart Watch", price:199, img:"https://images.unsplash.com/photo-1516116216624-53e697fedbe0?w=800" },
    { id: "E2", brand:"Sony", name:"Wireless Headphones", price:129, img:"https://images.unsplash.com/photo-1585386959984-a4155225f35b?w=800" },
    { id: "E3", brand:"Dell", name:"Laptop 14\"", price:799, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800" },
    { id: "E4", brand:"Bose", name:"Portable Speaker", price:149, img:"https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?w=800" }
  ],
  "Fashion": [
    { id:"F1", brand:"Zara", name:"Denim Jacket", price:59, img:"https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800" },
    { id:"F2", brand:"H&M", name:"Casual Tee", price:19, img:"https://images.unsplash.com/photo-1520975911543-35b8c2c7b6e2?w=800" },
    { id:"F3", brand:"Levis", name:"Slim Jeans", price:69, img:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800" },
    { id:"F4", brand:"Uniqlo", name:"Comfort Polo", price:29, img:"https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800" }
  ],
  "Groceries": [
    { id:"G1", brand:"NatureFresh", name:"Organic Apples (1kg)", price:4, img:"https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=800" },
    { id:"G2", brand:"DailyDairy", name:"Milk 1L", price:1.2, img:"https://images.unsplash.com/photo-1582719478145-b7d0e7e32fba?w=800" },
    { id:"G3", brand:"BakeHouse", name:"Whole Wheat Bread", price:2.5, img:"https://images.unsplash.com/photo-1608198093002-ad4e00548486?w=800" },
    { id:"G4", brand:"GreenLeaf", name:"Olive Oil 500ml", price:8, img:"https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800" }
  ],
  "Furniture": [
    { id:"FU1", brand:"Ikea", name:"Wooden Chair", price:45, img:"https://images.unsplash.com/photo-1578898887932-5f2e7b88f1e6?w=800" },
    { id:"FU2", brand:"HomeTown", name:"Coffee Table", price:79, img:"https://images.unsplash.com/photo-1616627986783-b5e6e36f6c2d?w=800" },
    { id:"FU3", brand:"UrbanL", name:"Bookshelf", price:99, img:"https://images.unsplash.com/photo-1616627458240-8aafba82a88a?w=800" },
    { id:"FU4", brand:"Fabriq", name:"Sofa Chair", price:129, img:"https://images.unsplash.com/photo-1616627895391-14e29d76d7c7?w=800" }
  ],
  "Books": [
    { id:"B1", brand:"Penguin", name:"Learning JS", price:15, img:"https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800" },
    { id:"B2", brand:"OReilly", name:"Python Cookbook", price:25, img:"https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800" },
    { id:"B3", brand:"Packt", name:"React Guide", price:19, img:"https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800" },
    { id:"B4", brand:"NoStarch", name:"Algorithms", price:30, img:"https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800" }
  ],
  "Mobile Accessories": [
    { id:"M1", brand:"Anker", name:"Power Bank 10000mAh", price:29, img:"https://images.unsplash.com/photo-1580894894512-c79b4f4e0c27?w=800" },
    { id:"M2", brand:"Belkin", name:"Car Charger", price:19, img:"https://images.unsplash.com/photo-1616627986783-b5e6e36f6c2d?w=800" },
    { id:"M3", brand:"Spigen", name:"Phone Case", price:12, img:"https://images.unsplash.com/photo-1606813903275-66ed2aa73f91?w=800" },
    { id:"M4", brand:"EarFun", name:"TWS Earbuds", price:39, img:"https://images.unsplash.com/photo-1618375531914-907f0ccf1f1c?w=800" }
  ]
};


// ---------- Helper storage functions ----------
const storage = {
  getUsers(){ return JSON.parse(localStorage.getItem('users')||'[]') },
  saveUsers(u){ localStorage.setItem('users', JSON.stringify(u)) },
  getLogged(){ return JSON.parse(localStorage.getItem('logged')||'null') },
  setLogged(u){ localStorage.setItem('logged', JSON.stringify(u)) },
  logout(){ localStorage.removeItem('logged') },
  getCart(){ return JSON.parse(localStorage.getItem('cart')||'[]') },
  saveCart(c){ localStorage.setItem('cart', JSON.stringify(c)) },
  clearCart(){ localStorage.removeItem('cart') },
  getOrders(){ return JSON.parse(localStorage.getItem('orders')||'[]') },
  saveOrders(o){ localStorage.setItem('orders', JSON.stringify(o)) }
};

// ---------- AUTH: register / login ----------
function initAuthPage(){
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');

  tabLogin.onclick = ()=>{ tabLogin.classList.add('active'); tabRegister.classList.remove('active'); loginForm.classList.remove('hidden'); registerForm.classList.add('hidden') }
  tabRegister.onclick = ()=>{ tabRegister.classList.add('active'); tabLogin.classList.remove('active'); registerForm.classList.remove('hidden'); loginForm.classList.add('hidden') }

  registerForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name=document.getElementById('regName').value.trim();
    const age = Number(document.getElementById('regAge').value);
    const email=document.getElementById('regEmail').value.trim().toLowerCase();
    const pw=document.getElementById('regPassword').value;
    const cpw=document.getElementById('regConfirm').value;

    if(pw.length < 6){ alert('Password must be >= 6 characters'); return; }
    if(pw !== cpw){ alert('Passwords do not match'); return; }
    if(age < 13){ alert('Age must be at least 13'); return; }

    const users = storage.getUsers();
    if(users.find(u=>u.email===email)){ alert('Account already exists with this email'); return; }
    users.push({ name, age, email, password: pw });
    storage.saveUsers(users);
    alert('Account created! Please login.');
    tabLogin.click();
  });

  loginForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const email=document.getElementById('loginEmail').value.trim().toLowerCase();
    const pw=document.getElementById('loginPassword').value;
    const users = storage.getUsers();
    const user = users.find(u=>u.email===email && u.password===pw);
    if(!user){ alert('Invalid credentials'); return; }
    storage.setLogged({ name:user.name, email:user.email });
    window.location.href = 'home.html';
  });
}

// ---------- PROTECT pages that need auth ----------
function ensureAuth(){
  const publicPages = ['index.html','/',''];
  const path = window.location.pathname.split('/').pop();
  if(publicPages.includes(path)) return; // index allowed
  const logged = storage.getLogged();
  if(!logged){ window.location.href = 'index.html'; }
}

// ---------- NAV / LOGOUT / cart count ----------
function setupNav(){
  const welcome = document.getElementById('welcomeUser');
  const logoutBtn = document.querySelectorAll('#logoutBtn');
  const logged = storage.getLogged();
  if(welcome && logged) welcome.innerText = `Hi, ${logged.name}`;
  document.querySelectorAll('#cartCount').forEach(n=>n.innerText = storage.getCart().length);
  if(logoutBtn) document.querySelectorAll('#logoutBtn').forEach(b=>{
    b.onclick = ()=>{
      storage.logout();
      window.location.href = 'index.html';
    }
  });
}

// ---------- Render categories on home ----------
function renderCategories(){
  const container = document.getElementById('categories');
  if(!container) return;
  container.innerHTML = '';
  Object.keys(CATALOG).forEach(cat=>{
    // sample image from first product
    const img = CATALOG[cat][0].img;
    const div = document.createElement('div');
    div.className = 'category-card';
    div.innerHTML = `
      <img src="${img}" alt="${cat}">
      <h4>${cat}</h4>
      <p class="small">Explore ${CATALOG[cat].length} brands</p>
      <button class="primary" onclick="openCategory('${encodeURIComponent(cat)}')">Shop ${cat}</button>
    `;
    container.appendChild(div);
  });
}

// ---------- Featured products on home ----------
function renderFeatured(){
  const container = document.getElementById('featured');
  if(!container) return;
  container.innerHTML = '';
  // pick first product of each category as featured
  Object.keys(CATALOG).slice(0,6).forEach(cat=>{
    const p = CATALOG[cat][0];
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p class="small">${p.brand} • ${cat}</p>
      <p class="price">$${p.price}</p>
      <div style="display:flex;gap:8px">
        <button class="primary" onclick="addToCart('${p.id}')">Add to Cart</button>
        <button class="ghost" onclick="openCategory('${encodeURIComponent(cat)}')">View</button>
      </div>
    `;
    container.appendChild(div);
  });
}

/* ---------- NAV helpers ---------- */
function openCategory(cat){
  window.location.href = `category.html?cat=${cat}`;
}

/* ---------- CATEGORY PAGE rendering ---------- */
function renderCategoryPage(){
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  const catTitle = document.getElementById('catTitle');
  const brandsDiv = document.getElementById('brands');
  const productsDiv = document.getElementById('products');
  if(!cat) { window.location.href='home.html'; return; }
  const decoded = decodeURIComponent(cat);
  catTitle && (catTitle.innerText = decoded);

  const list = CATALOG[decoded] || [];
  // brands: show unique brands with their product image
  if(brandsDiv){
    brandsDiv.innerHTML = '';
    const brands = list.map(p=>p.brand)
      .filter((v,i,a)=>a.indexOf(v)===i);
    brands.forEach(b=>{
      const sample = list.find(x=>x.brand===b);
      const div = document.createElement('div');
      div.className = 'brand';
      div.innerHTML = `<img src="${sample.img}" alt="${b}"><div><strong>${b}</strong><p class="small">Top quality</p></div>`;
      brandsDiv.appendChild(div);
    });
  }

  if(productsDiv){
    productsDiv.innerHTML = '';
    list.forEach(p=>{
      const div = document.createElement('div');
      div.className = 'product';
      div.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <h4>${p.name}</h4>
        <p class="small">${p.brand}</p>
        <p class="price">$${p.price}</p>
        <div style="display:flex;gap:8px">
          <button class="primary" onclick="addToCart('${p.id}')">Add to Cart</button>
          <button class="ghost" onclick="viewProduct('${p.id}')">Details</button>
        </div>
      `;
      productsDiv.appendChild(div);
    });
  }
}

function viewProduct(id){
  // For simplicity open category page with anchor to product or keep it simple
  alert('Product details view demo: product ID ' + id + '. (This demo focuses on category + cart flow.)');
}

/* ---------- CART logic ---------- */
function findProductById(id){
  let found = null;
  Object.keys(CATALOG).forEach(cat=>{
    const p = CATALOG[cat].find(x=>x.id===id);
    if(p) found = p;
  });
  return found;
}

function addToCart(idOrIdString){
  // accept id only or id string
  const id = idOrIdString;
  const cart = storage.getCart();
  // if exists increment qty else add
  const existing = cart.find(i=>i.id===id);
  if(existing) existing.qty += 1;
  else cart.push({ id, qty:1 });
  storage.saveCart(cart);
  updateCartUI();
  alert('Added to cart');
}

function updateCartUI(){
  document.querySelectorAll('#cartCount').forEach(n=>n.innerText = storage.getCart().reduce((s,i)=>s+i.qty,0));
}

/* ---------- CART PAGE render ---------- */
function renderCartPage(){
  const container = document.getElementById('cartContainer');
  if(!container) return;
  const cart = storage.getCart();
  if(cart.length===0){
    container.innerHTML = `<div class="card center"><h3>Your cart is empty</h3><a href="home.html" class="primary">Shop Now</a></div>`;
    document.getElementById('cartTotal').innerText = `Total: $0`;
    return;
  }
  container.innerHTML = '';
  let total=0;
  cart.forEach((item, idx)=>{
    const p = findProductById(item.id);
    if(!p) return;
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';
    itemDiv.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div style="flex:1">
        <h4>${p.name}</h4>
        <p class="small">${p.brand}</p>
        <p class="price">$${p.price} x ${item.qty} = $${(p.price*item.qty).toFixed(2)}</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;align-items:center">
        <div class="qty-controls">
          <button onclick="changeQty(${idx}, -1)">-</button>
          <div>${item.qty}</div>
          <button onclick="changeQty(${idx}, 1)">+</button>
        </div>
        <button onclick="removeItem(${idx})" class="ghost">Remove</button>
      </div>
    `;
    container.appendChild(itemDiv);
    total += p.price * item.qty;
  });
  document.getElementById('cartTotal').innerText = `Total: $${total.toFixed(2)}`;
}

/* change quantity */
function changeQty(index, delta){
  const cart = storage.getCart();
  if(!cart[index]) return;
  cart[index].qty += delta;
  if(cart[index].qty <= 0) cart.splice(index,1);
  storage.saveCart(cart);
  renderCartPage();
  updateCartUI();
}

/* remove item */
function removeItem(index){
  const cart = storage.getCart();
  cart.splice(index,1);
  storage.saveCart(cart);
  renderCartPage();
  updateCartUI();
}

/* checkout button handler */
function setupCheckoutButton(){
  const btn = document.getElementById('checkoutBtn');
  if(btn) btn.onclick = ()=>{
    const cart = storage.getCart();
    if(cart.length===0){ alert('Cart empty'); return; }
    window.location.href = 'checkout.html';
  };
}

/* ---------- Checkout submit ---------- */
function setupCheckoutForm(){
  const form = document.getElementById('checkoutForm');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('shipName').value.trim();
    const address = document.getElementById('shipAddress').value.trim();
    const city = document.getElementById('shipCity').value.trim();
    const pin = document.getElementById('shipPin').value.trim();
    const phone = document.getElementById('shipPhone').value.trim();
    const pay = document.querySelector('input[name="pay"]:checked').value;
    const cart = storage.getCart();
    if(cart.length===0){ alert('Cart empty'); return; }

    // prepare order lines with product details
    const lines = cart.map(ci=>{
      const p = findProductById(ci.id);
      return { id:ci.id, name:p.name, price:p.price, qty:ci.qty };
    });
    const total = lines.reduce((s,l)=>s + l.price*l.qty, 0);
    const orders = storage.getOrders();
    const orderId = 'ORD' + Date.now().toString().slice(-6);
    const order = {
      id: orderId, name, address, city, pin, phone, pay, lines, total, date: new Date().toISOString()
    };
    orders.push(order);
    storage.saveOrders(orders);
    storage.clearCart();
    // redirect & show on success page
    localStorage.setItem('lastOrderId', orderId);
    window.location.href = 'success.html';
  });
}

/* ---------- Success page show order info ---------- */
function renderSuccess(){
  const info = document.getElementById('orderInfo');
  if(!info) return;
  const id = localStorage.getItem('lastOrderId');
  if(!id){ info.innerText = 'No recent order found.'; return; }
  const orders = storage.getOrders();
  const ord = orders.find(o=>o.id===id);
  if(!ord){ info.innerText = 'Order not found.'; return; }
  info.innerHTML = `Order <strong>${ord.id}</strong> placed on ${new Date(ord.date).toLocaleString()}<br/>
    <strong>Amount:</strong> $${ord.total.toFixed(2)}<br/>
    <strong>Ship to:</strong> ${ord.name}, ${ord.address}, ${ord.city} - ${ord.pin}`;
  // clean lastOrderId
  localStorage.removeItem('lastOrderId');
}

/* ---------- Misc ---------- */
function initCommon(){
  ensureAuth();
  setupNav();
  updateCartUI();
  setupCheckoutButton();
}

/* ---------- Page-level initialization ---------- */
document.addEventListener('DOMContentLoaded', ()=>{
  const path = window.location.pathname.split('/').pop();
  if(path === 'index.html' || path === '' ){
    initAuthPage();
    setupNav();
    return;
  }
  // protected pages
  initCommon();
  if(path === 'home.html'){
    renderCategories();
    renderFeatured();
  } else if(path === 'category.html'){
    renderCategoryPage();
  } else if(path === 'cart.html'){
    renderCartPage();
  } else if(path === 'checkout.html'){
    setupCheckoutForm();
  } else if(path === 'success.html'){
    renderSuccess();
  }
});
