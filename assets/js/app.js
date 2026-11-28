
function getStore(){try{const d=JSON.parse(localStorage.getItem('als_data_v1'));if(d&&d.products)return d}catch(e){}const d={products:SEED_PRODUCTS,services:SEED_SERVICES,settings:DEFAULT_SETTINGS,pin:'2580',enquiries:[]};localStorage.setItem('als_data_v1',JSON.stringify(d));return d}
function saveStore(d){localStorage.setItem('als_data_v1',JSON.stringify(d))}
function getEnquiry(){try{return JSON.parse(localStorage.getItem('als_enquiry'))||[]}catch(e){return[]}}
function addToEnquiry(id){const s=getStore();const p=s.products.find(x=>x.id===id);if(!p)return;const list=getEnquiry();if(!list.find(x=>x.id===id))list.push({id:p.id,name:p.name,price:p.price});localStorage.setItem('als_enquiry',JSON.stringify(list));alert('Added to enquiry list');updateCartCount()}
function updateCartCount(){const el=document.getElementById('cartCount');if(el)el.textContent=getEnquiry().length}
function money(n){return '₹'+Number(n).toLocaleString('en-IN')}
function productCard(p){return `<article class="card reveal visible"><a href="product.html?id=${encodeURIComponent(p.id)}"><img src="assets/img/${p.id}.svg" alt="${p.name}" onerror="this.src='assets/img/hero.svg'"><div style="margin-top:12px"><span class="badge">${p.badge||p.condition}</span><h3>${p.name}</h3><p class="muted">${p.specs}</p><p><span class="price">${money(p.price)}</span> <span class="old">${p.oldPrice?money(p.oldPrice):''}</span></p><p>★ ${p.rating} · ${p.category}</p></div></a><button class="btn" onclick="addToEnquiry('${p.id}')">Add to Enquiry</button></article>`}
// Hidden admin: logo 5 clicks or Ctrl+Shift+A
let clicks=0,timer=null;
document.addEventListener('DOMContentLoaded',()=>{
 updateCartCount();
 const brand=document.querySelector('.brand');
 if(brand){brand.addEventListener('click',e=>{clicks++;clearTimeout(timer);timer=setTimeout(()=>clicks=0,1200);if(clicks>=5){clicks=0;openAdminLogin()}})}
 document.querySelectorAll('.reveal').forEach(el=>{new IntersectionObserver((es,o)=>{es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('visible');o.unobserve(x.target)}})}).observe(el)});
});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key.toLowerCase()==='a'){e.preventDefault();openAdminLogin()}});
function openAdminLogin(){const lock=Number(localStorage.getItem('als_lock_until')||0);if(Date.now()<lock){alert('Admin login is locked. Try again after '+new Date(lock).toLocaleTimeString());return}const m=document.getElementById('adminModal');if(m)m.classList.add('open')}
function closeAdminLogin(){const m=document.getElementById('adminModal');if(m)m.classList.remove('open')}
function tryAdminLogin(){const pin=document.getElementById('adminPin').value;const s=getStore();let fails=Number(localStorage.getItem('als_fails')||0);
 if(pin===String(s.pin||'2580')){localStorage.setItem('als_fails','0');sessionStorage.setItem('als_admin',JSON.stringify({t:Date.now()}));location.href='admin.html';return}
 fails++;localStorage.setItem('als_fails',String(fails));if(fails>=5){localStorage.setItem('als_lock_until',String(Date.now()+15*60*1000));localStorage.setItem('als_fails','0');alert('Too many wrong PINs. Locked for 15 minutes.')}else alert('Wrong PIN ('+fails+'/5)')}
