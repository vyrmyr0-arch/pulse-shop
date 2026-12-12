/* PULSE SHOP — shared app logic */
const PRODUCTS=[
 {id:1,name:'Nova Headphones X',price:129,old:179,cat:'audio',emoji:'🎧',tag:'-28%',desc:'Adaptive noise cancelling, 60h battery, spatial audio with head tracking. The last pair you will ever buy.'},
 {id:2,name:'Pulse Watch Pro',price:249,cat:'wear',emoji:'⌚',tag:'HOT',desc:'AMOLED always-on display, ECG + SpO2 sensors, 14-day battery, 100+ workout modes.'},
 {id:3,name:'GlowBuds Mini',price:59,cat:'audio',emoji:'🎵',desc:'Feather-light earbuds with ANC, wireless charging case, IPX7 sweatproof.'},
 {id:4,name:'HyperKool Fan',price:39,cat:'home',emoji:'🌀',desc:'Whisper-quiet 40W tower fan with app control and natural breeze modes.'},
 {id:5,name:'Lumen Lamp',price:79,cat:'home',emoji:'💡',tag:'NEW',desc:'16M color smart lamp with music sync and sunrise wake-up simulation.'},
 {id:6,name:'Victor Keyboard 75',price:149,old:189,cat:'tech',emoji:'⌨️',tag:'-21%',desc:'Hot-swap gasket-mounted mechanical keyboard, tri-mode connectivity, PBT legends.'},
 {id:7,name:'SkyDrone Air',price:399,cat:'tech',emoji:'🛸',desc:'4K gimbal camera, 34min flight, obstacle avoidance, folds into your pocket.'},
 {id:8,name:'Arena Mouse',price:89,cat:'tech',emoji:'🖱️',tag:'PRO',desc:'26K DPI sensor, 8000Hz polling, 49g wireless esports mouse.'},
 {id:9,name:'Nebula Speaker',price:119,cat:'audio',emoji:'🔊',desc:'360° room-filling sound, dual subwoofers, 24h party battery, IP67.'},
 {id:10,name:'Zen Band',price:29,cat:'wear',emoji:'📿',desc:'Slim fitness tracker with sleep scoring, heart rate, and 30-day battery.'},
 {id:11,name:'Forge Drone Kit',price:549,cat:'tech',emoji:'🔧',desc:'FPV kit with goggles, controller, and 3 spare frames. Barely-flown condition.'},
 {id:12,name:'Aurora Projektor',price:299,cat:'home',emoji:'📽️',desc:'Native 1080p smart projector, auto keystone, 300" cinema wall in any room.'},
];
const CATS={audio:'Audio',wear:'Wearables',home:'Home',tech:'Tech'};

/* ---- cart ---- */
const cart=()=>{try{return JSON.parse(localStorage.getItem('pulse_cart'))||{}}catch(e){return{}}};
const saveCart=c=>{localStorage.setItem('pulse_cart',JSON.stringify(c));badge();};
function badge(){
  const n=Object.values(cart()).reduce((a,b)=>a+b,0);
  document.querySelectorAll('.badge').forEach(b=>{b.textContent=n;b.style.display=n?'flex':'none';});
}
function addToCart(id,q=1){const c=cart();c[id]=(c[id]||0)+q;saveCart(c);toast('Added to cart');}
function toast(msg){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t);}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),1600);}
const money=n=>'$'+n.toFixed(2).replace(/\.00$/,'');
const prod=id=>PRODUCTS.find(p=>p.id==id);

/* ---- product cards ---- */
function cardHTML(p){
  return `<div class="card reveal" data-tilt data-id="${p.id}">
    ${p.tag?`<div class="tag">${p.tag}</div>`:''}
    <div class="thumb">${p.emoji}</div><div class="nm">${p.name}</div>
    <div class="pr price-row">${money(p.price)}${p.old?`<span class="old">${money(p.old)}</span>`:''}</div>
    <button class="add">Add to cart</button></div>`;
}
function bindCards(root){
  root.querySelectorAll('.card').forEach(el=>{
    const add=el.querySelector('.add');if(!add)return;
    const p=prod(el.dataset.id);
    add.onclick=()=>addToCart(p.id);
    el.querySelector('.thumb').closest('.card').onclick=e=>{
      if(e.target.closest('.add'))return;location.href='product.html?id='+p.id;};
  });
  requestAnimationFrame(reveal);
}

/* ---- shop page ---- */
function initShop(){
  const grid=document.getElementById('grid');if(!grid)return;
  let cat='all',q='';
  const bar=document.createElement('div');bar.className='filters';
  bar.innerHTML=['all',...Object.keys(CATS)].map(c=>`<div class="chip${c==='all'?' on':''}" data-c="${c}">${c==='all'?'All':CATS[c]}</div>`).join('');
  grid.before(bar);
  const s=document.createElement('input');s.className='search';s.placeholder='Search products...';
  grid.before(s);
  bar.onclick=e=>{const c=e.target.dataset.c;if(!c)return;cat=c;bar.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===e.target));draw();};
  s.oninput=()=>{q=s.value.toLowerCase();draw();};
  function draw(){
    const list=PRODUCTS.filter(p=>(cat==='all'||p.cat===cat)&&(!q||p.name.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q)));
    grid.innerHTML=list.length?list.map(cardHTML).join(''):'<div class="empty">Nothing found.</div>';
    bindCards(grid);
  }
  draw();
}

/* ---- product page ---- */
function initProduct(){
  const box=document.getElementById('pd');if(!box)return;
  const id=+new URLSearchParams(location.search).get('id')||PRODUCTS[0].id;
  const p=prod(id);let qty=1;
  box.innerHTML=`<div class="big">${p.emoji}</div>
   <div><div class="stars">★★★★★ <span style="color:var(--dim);font-size:13px">(4.${(id*7)%9})</span></div>
   <h1>${p.name}</h1>
   <div class="pr price-row" style="font-size:26px;color:var(--gold);font-weight:900;margin:10px 0">${money(p.price)}${p.old?`<span class="old" style="font-size:16px">${money(p.old)}</span>`:''}</div>
   <div class="desc">${p.desc}</div>
   <div class="qty"><button id="m">−</button><b id="q">1</b><button id="pl">+</button></div>
   <button class="btn p" id="atc">Add to cart</button></div>`;
  document.getElementById('q').textContent=qty;
  document.getElementById('m').onclick=()=>{qty=Math.max(1,qty-1);document.getElementById('q').textContent=qty;};
  document.getElementById('pl').onclick=()=>{qty++;document.getElementById('q').textContent=qty;};
  document.getElementById('atc').onclick=()=>addToCart(p.id,qty);
  const rel=document.getElementById('rel');
  rel.innerHTML=PRODUCTS.filter(x=>x.id!==id).slice(0,4).map(cardHTML).join('');
  bindCards(rel);
}

/* ---- cart page ---- */
function initCartPage(){
  const box=document.getElementById('cartbox');if(!box)return;
  function draw(){
    const c=cart(),ids=Object.keys(c);
    if(!ids.length){box.innerHTML='<div class="empty">Your cart is empty 🛒<br><br><a class="btn s" href="shop.html">Go shopping</a></div>';return;}
    let total=0;
    box.innerHTML=ids.map(i=>{const p=prod(i);total+=p.price*c[i];
      return `<div class="cart-item"><span class="em">${p.emoji}</span><div><b>${p.name}</b><div style="color:var(--dim);font-size:13px">${money(p.price)} × ${c[i]}</div></div>
      <button class="x" data-i="${i}">✕</button></div>`;}).join('')
     +`<div class="total-row"><span>Total</span><span>${money(total)}</span></div>
       <button class="btn p" id="ck" style="width:100%">Checkout</button>`;
    box.querySelectorAll('.x').forEach(b=>b.onclick=()=>{const cc=cart();delete cc[b.dataset.i];saveCart(cc);draw();});
    document.getElementById('ck').onclick=()=>{localStorage.removeItem('pulse_cart');badge();box.innerHTML='<div class="empty">🎉 Order placed!<br><span style="font-size:13px">Thanks for shopping (demo — no real charge).</span></div>';toast('Order placed!');};
  }
  draw();
}

/* ---- effects ---- */
function reveal(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
  document.querySelectorAll('.reveal:not(.in)').forEach(el=>io.observe(el));
}
function tilt(){
  document.querySelectorAll('[data-tilt]').forEach(el=>{
    el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.transform=`perspective(700px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`;});
    el.addEventListener('mouseleave',()=>el.style.transform='');
  });
}
function countUp(){
  document.querySelectorAll('[data-count]').forEach(el=>{
    const end=+el.dataset.count;let v=0;const step=end/60;
    const t=setInterval(()=>{v+=step;if(v>=end){v=end;clearInterval(t);}el.textContent=Math.floor(v).toLocaleString();},16);
  });
}
document.addEventListener('DOMContentLoaded',()=>{
  badge();initShop();initProduct();initCartPage();reveal();tilt();countUp();
  document.querySelector('.burger')?.addEventListener('click',()=>document.querySelector('.nav-links').classList.toggle('open'));
});
/* self-test: cart.html?autotest=1 exercises add->cart->checkout and reports via title */
if(location.search.includes('autotest'))addEventListener('load',()=>setTimeout(()=>{
  const r=[];try{
    localStorage.setItem('pulse_cart','{}');
    addToCart(1,2);initCartPage();
    r.push('items='+document.querySelectorAll('.cart-item').length);
    r.push('total='+document.querySelector('.total-row span:last-child').textContent);
    document.getElementById('ck').click();
    r.push('checkout='+(document.querySelector('.empty')?'OK':'FAIL'));
  }catch(e){r.push('ERR:'+e.message);}
  document.title='TEST '+r.join(' ');
},400));
