
// ===================== app.js (enhanced) =====================
const INR = new Intl.NumberFormat('en-IN', {style:'currency', currency:'INR'});
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

const ST = {
  trunk: JSON.parse(localStorage.getItem('st_trunk') || '[]'), // [{id, days, size, color, variant, date}]
  user: JSON.parse(localStorage.getItem('st_user') || '{"city":"Mumbai"}'),
  favs: JSON.parse(localStorage.getItem('st_favs') || '[]'),
  save(){ localStorage.setItem('st_trunk', JSON.stringify(this.trunk)); localStorage.setItem('st_user', JSON.stringify(this.user)); localStorage.setItem('st_favs', JSON.stringify(this.favs)); }
};

function toast(msg){
  let t = $('#toast'); if(!t){ t=document.createElement('div'); t.id='toast'; t.className='toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'), 1600);
}

function updateTrunkCounter(){
  const c = ST.trunk.length;
  $$('.trunk-counter').forEach(el=> el.textContent = c);
}

function addToTrunk(productId, opts={days:3, size:null, color:null, variant:null, date:null}){
  if(ST.trunk.find(x=>x.id===productId)){ toast('Already in your trunk'); return; }
  if(ST.trunk.length>=5){ toast('Trunk limit reached (5 items)'); return; }
  ST.trunk.push({id:productId, ...opts});
  ST.save(); updateTrunkCounter();
  toast('Added to Try-On Trunk');
}

function removeFromTrunk(productId){
  ST.trunk = ST.trunk.filter(x=>x.id!==productId); ST.save(); updateTrunkCounter(); toast('Removed from trunk');
}
function toggleFav(productId){
  const i = ST.favs.indexOf(productId);
  if(i>-1){ ST.favs.splice(i,1); toast('Removed from favourites'); }
  else { ST.favs.push(productId); toast('Added to favourites'); }
  ST.save();
  // refresh fav buttons
  $(`[data-fav="${productId}"]`)?.classList.toggle('active');
}

function findProduct(id){ return INVENTORY.find(p=>p.id===Number(id)); }

function renderHeader(){
  const hdr = document.querySelector('.header');
  if(!hdr) return;
  // brand goes home
  const brand = hdr.querySelector('.brand');
  if(brand) brand.onclick = ()=> location.href = 'index.html';
  // search icon
  const s = hdr.querySelector('.search');
  if(s && !s.querySelector('i')){ const i = document.createElement('i'); i.className='ri-search-line'; s.appendChild(i); }
  // update counters
  updateTrunkCounter();
}

function enableReveal(){
  const els = $$('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target);} });
  }, {threshold:.2});
  els.forEach(el=> io.observe(el));
}

function shareProduct(p){
  const url = `${location.origin}${location.pathname.replace(/[^/]+$/, '')}product.html?id=${p.id}`;
  const text = `Check this out on ShaadiTrunk: ${p.title} (from ₹${p.rental_tiers[0].price})`;
  if(navigator.share){ navigator.share({title: p.title, text, url}).catch(()=>{}); }
  else { window.open(`https://wa.me/?text=${encodeURIComponent(text+' '+url)}`, '_blank'); }
}

document.addEventListener('DOMContentLoaded', ()=>{ renderHeader(); enableReveal(); });
