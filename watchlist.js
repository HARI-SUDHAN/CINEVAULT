// CineVault wishlist: hearts + exact cards
(function(){
var KEY='cinevaultWishlistV2';
function slug(t){return (t||'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-')}
function load(){try{var v=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(v))return v}catch(e){}try{var old=JSON.parse(localStorage.getItem('watchlist'))||[];return old.filter(Boolean).map(function(t){return{id:slug(t),title:t,img:'',meta:''}})}catch(e){return[]}}
function save(l){localStorage.setItem(KEY,JSON.stringify(l));localStorage.setItem('watchlist',JSON.stringify(l.map(function(m){return m.title})))}
var list=load();
function has(id){return list.some(function(m){return m.id===id})}
function paint(){
 document.querySelectorAll('.heart').forEach(function(h){
  var card=h.closest('.box')||h.parentElement;
  var title=(card&&card.getAttribute('data-title'))||(card&&card.querySelector('h3')?card.querySelector('h3').textContent.trim():'');
  var on=has(slug(title));
  h.classList.toggle('active',on);
  h.textContent=on?'\u2665':'\u2661';
  h.style.color=on?'#e50914':'#fff';
  h.style.cursor='pointer';
 });
}
function renderWatchlist(){
 var sec=document.getElementById('watchlist');
 if(!sec)return;
 sec.innerHTML='<h2 class="heading">Your Watchlist</h2>';
 var wrap=document.createElement('div');
 wrap.className='movies-container watchlist-container';
 wrap.style.cssText='display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:16px;padding:20px 5%';
 if(!list.length){wrap.innerHTML='<p style="color:#fff;font-size:18px;text-align:center;grid-column:1/-1;padding:40px 0">Your wishlist is empty. Tap the heart on any movie to add it here.</p>'}
 list.forEach(function(m){
  var card=document.createElement('div');card.className='box wishlist-card';
  card.innerHTML='<div class="box-img">'+(m.img?'<img src="'+m.img+'" alt="'+m.title+'">':'')+'</div><h3>'+m.title+'</h3>'+(m.meta?'<span>'+m.meta+'</span>':'')+'<button type="button" class="remove-btn" style="display:block;width:100%;margin-top:10px;padding:10px;background:#e50914;color:#fff;border:none;border-radius:8px;cursor:pointer;font-size:15px">Remove</button>';
  card.querySelector('.remove-btn').addEventListener('click',function(){list=list.filter(function(x){return x.id!==m.id});save(list);paint();renderWatchlist()});
  wrap.appendChild(card);
 });
 sec.appendChild(wrap);
}
document.querySelectorAll('.heart').forEach(function(h){
 h.addEventListener('click',function(e){
  e.preventDefault();e.stopPropagation();
  var card=h.closest('.box')||h.parentElement;
  var title=(card&&card.getAttribute('data-title'))||(card&&card.querySelector('h3')?card.querySelector('h3').textContent.trim():'');
  if(!title)return;
  var id=slug(title);
  if(has(id)){list=list.filter(function(m){return m.id!==id})}
  else{var img=card.querySelector('img');var meta=card.querySelector('span');list.push({id:id,title:title,img:img?img.getAttribute('src'):'',meta:meta?meta.textContent.trim():''})}
  save(list);paint();renderWatchlist();
 });
});
paint();renderWatchlist();
})();
