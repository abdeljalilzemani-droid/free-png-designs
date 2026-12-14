(()=>{
  const header=document.querySelector('header');
  const nav=document.querySelector('.nav');
  if(header&&nav&&!document.querySelector('.topbar')){
    const top=document.createElement('div');
    top.className='topbar';
    top.innerHTML='<span class="stars">★★★★★</span> 5.0 (14 reviews) · 393 sales on Etsy · Instant Download (MMMuseDigital)';
    header.parentNode.insertBefore(top,header);
  }
  if(nav&&!document.querySelector('.site-search')){
    const form=document.createElement('form');
    form.className='site-search';
    form.action='/sublimation-designs';
    form.method='get';
    form.setAttribute('role','search');
    form.innerHTML='<label><span aria-hidden="true">⌕</span><input type="search" name="q" placeholder="Search PNG designs…" aria-label="Search PNG designs" autocomplete="off"></label>';
    const etsy=nav.querySelector(':scope > a.outline');
    if(etsy) nav.insertBefore(form,etsy); else nav.appendChild(form);
  }

  const detail=document.querySelector('.detail');
  if(detail&&!detail.querySelector('.detailfacts')){
    const cta=detail.querySelector('.primary.large');
    if(cta){
      const facts=document.createElement('div');
      facts.className='detailfacts';
      facts.innerHTML='<span><strong>Digital</strong><small>download</small></span><span><strong>Etsy</strong><small>secure checkout</small></span><span><strong>Listing</strong><small>file & license details</small></span>';
      cta.insertAdjacentElement('afterend',facts);
    }
  }

  const field=document.querySelector('#catalog-search');
  const cards=[...document.querySelectorAll('[data-search]')];
  const count=document.querySelector('#result-count');
  const empty=document.querySelector('#no-results');
  if(field){
    const q=new URLSearchParams(location.search).get('q');
    if(q&&!field.value) field.value=q;
    const synonyms={mama:'mom',mum:'mom',mother:'mom',valentines:'valentine',teachers:'teacher',schools:'school',bundles:'bundle',bows:'bow'};
    const PAGE=24;
    let shown=PAGE;
    const grid=cards.length?cards[0].parentElement:null;
    let moreBtn=null;
    if(grid&&cards.length>PAGE){
      const wrap=document.createElement('div');
      wrap.className='show-more-wrap';
      moreBtn=document.createElement('button');
      moreBtn.type='button';
      moreBtn.className='show-more';
      moreBtn.addEventListener('click',()=>{shown+=PAGE;render();});
      wrap.appendChild(moreBtn);
      grid.insertAdjacentElement('afterend',wrap);
    }
    function render(){
      const words=field.value.trim().toLowerCase().split(/\s+/).filter(Boolean).map(w=>synonyms[w]||w);
      const searching=words.length>0;
      let n=0,visible=0;
      for(const c of cards){
        c.hidden=!words.every(w=>c.dataset.search.includes(w));
        if(!c.hidden){
          n++;
          const paged=!searching&&visible>=shown;
          c.classList.toggle('page-hidden',paged);
          if(!paged)visible++;
        }else{
          c.classList.remove('page-hidden');
        }
      }
      if(count) count.textContent=n+' design'+(n===1?'':'s');
      if(empty) empty.hidden=n!==0;
      if(moreBtn){
        const remaining=searching?0:n-visible;
        moreBtn.hidden=remaining<=0;
        if(remaining>0) moreBtn.textContent='Show more designs ('+remaining+' more)';
      }
    }
    field.addEventListener('input',()=>{shown=PAGE;render();});
    const clear=document.querySelector('#clear-search');
    if(clear) clear.addEventListener('click',()=>{field.value='';render();field.focus();});
    render();
  }
})();
(()=>{const KEY='pnglogic-favorites';const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return[]}};const save=v=>localStorage.setItem(KEY,JSON.stringify(v));
document.querySelectorAll('.card .photo').forEach(a=>{const m=a.getAttribute('href')?.match(/-(\d+)$/);if(!m)return;const id=m[1];const b=document.createElement('button');b.type='button';b.className='fav-btn';b.dataset.id=id;const paint=()=>{const on=load().includes(id);b.textContent=on?'♥':'♡';b.classList.toggle('on',on);b.setAttribute('aria-label',on?'Remove from favorites':'Save to favorites')};paint();b.onclick=e=>{e.preventDefault();const v=load();save(v.includes(id)?v.filter(x=>x!==id):[...v,id]);paint()};a.parentElement.style.position='relative';a.parentElement.appendChild(b)});
const grid=document.querySelector('#fav-grid');if(grid){const ids=load();if(ids.length){const em=document.querySelector('#fav-empty');if(em)em.textContent='Loading your favorites…';fetch('/catalog.json').then(r=>r.json()).then(cat=>{const items=cat.filter(p=>ids.includes(String(p.id)));document.querySelector('#fav-empty')?.remove();grid.innerHTML=items.map(p=>`<article class="card"><a class="photo" href="${p.path}"><img src="${p.image.replace('il_fullxfull','il_570xN')}" alt="" loading="lazy" width="600" height="600"></a><div class="cardbody"><h3><a href="${p.path}">${p.title.split(',')[0]}</a></h3><a class="buy" href="${p.path}">View design</a></div></article>`).join('')}).catch(()=>{})}}})();

(()=>{ // catalog filters: occasion + max price
const field=document.querySelector('#catalog-search');const cards=[...document.querySelectorAll('[data-search]')];
if(field&&cards.length>12){const bar=document.createElement('div');bar.className='filterbar';
bar.innerHTML='<label>Occasion <select id="f-occ"><option value="">All</option><option value="valentine-png">Valentine</option><option value="basketball-mom-png">Basketball Mom</option><option value="teacher-png">Teacher</option><option value="game-day-png">Game Day</option><option value="seasonal-png">Seasonal</option><option value="png-bundles">Bundles</option></select></label><label>Max price <select id="f-price"><option value="">Any</option><option value="1.99">Under $2</option><option value="2.49">Under $2.50</option><option value="9.99">$2.50+</option></select></label>';
field.closest('.search')?.after(bar);
const apply=()=>{const occ=document.querySelector('#f-occ').value;const max=parseFloat(document.querySelector('#f-price').value||'0');let n=0;
cards.forEach(c=>{const okOcc=!occ||(c.dataset.groups||'').split(' ').includes(occ);const pr=parseFloat(c.dataset.price||'0');const okPr=!max||(max>9?pr>=2.5:pr&&pr<=max);const show=okOcc&&okPr;c.classList.toggle('filter-hidden',!show);if(show&&(occ||max))c.classList.remove('page-hidden');if(show)n++});const sm=document.querySelector('.show-more');if(sm)sm.style.display=(occ||max)?'none':'';
const count=document.querySelector('#result-count');if(count&&(occ||max))count.textContent=n+' designs';};
bar.addEventListener('change',apply);}
})();
(()=>{ // recently viewed + pinterest save
const KEY='pnglogic-recent';const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return[]}};
const m=location.pathname.match(/^\/designs\/.+-(\d+)$/);
if(m){const v=[m[1],...load().filter(x=>x!==m[1])].slice(0,12);localStorage.setItem(KEY,JSON.stringify(v));
const img=document.querySelector('.detailphoto img');const cta=document.querySelector('.detail .primary.large');
if(img&&cta){const a=document.createElement('a');a.className='pin-btn';a.target='_blank';a.rel='noopener';
a.href='https://www.pinterest.com/pin/create/button/?url='+encodeURIComponent(location.href)+'&media='+encodeURIComponent(img.src)+'&description='+encodeURIComponent(document.title);
a.textContent='📌 Save to Pinterest';cta.after(a);}}
else if(location.pathname==='/'||location.pathname==='/sublimation-designs'){const ids=load();if(ids.length>=3){
fetch('/catalog.json').then(r=>r.json()).then(cat=>{const items=ids.map(id=>cat.find(p=>String(p.id)===id)).filter(Boolean).slice(0,8);if(items.length<3)return;
const sec=document.createElement('section');sec.className='wrap section';
sec.innerHTML='<div class="heading"><h2>Recently Viewed</h2></div><div class="products">'+items.map(p=>`<article class="card"><a class="photo" href="${p.path}"><img src="${p.image.replace('il_fullxfull','il_570xN')}" alt="" loading="lazy" width="600" height="600"></a><div class="cardbody"><h3><a href="${p.path}">${p.title.split(',')[0]}</a></h3><a class="buy" href="${p.path}">View design</a></div></article>`).join('')+'</div>';
document.querySelector('footer')?.before(sec);}).catch(()=>{});}}
})();

(()=>{ // Live search suggestions with images
const input=document.querySelector('.site-search input');if(!input)return;
const box=document.createElement('div');box.className='live-suggest';box.hidden=true;
input.closest('.site-search').style.position='relative';input.closest('.site-search').appendChild(box);
let catalog=null,timer;
input.addEventListener('input',()=>{clearTimeout(timer);const q=input.value.trim().toLowerCase();
if(q.length<2){box.hidden=true;return}
timer=setTimeout(async()=>{if(!catalog){try{catalog=await(await fetch('/catalog.json')).json()}catch{return}}
const hits=catalog.filter(p=>p.title.toLowerCase().includes(q)).slice(0,6);
box.innerHTML=hits.length?hits.map(p=>`<a href="${p.path}"><img src="${p.image.replace('il_fullxfull','il_340x270')}" alt="" width="48" height="48" loading="lazy"><span>${p.title.split(',')[0]}</span></a>`).join(''):'<p class="ls-none">No matches — try “valentine” or “basketball mom”</p>';
box.hidden=false;},180);});
document.addEventListener('click',e=>{if(!box.contains(e.target)&&e.target!==input)box.hidden=true;});
})();
(()=>{ // Seasonal engine: banner for next US occasion
const now=new Date();const y=now.getFullYear();
const occasions=[[`${y}-01-01`,'New Year','/new-year-2027-png'],[`${y}-02-14`,"Valentine's Day",'/valentine-png'],[`${y}-03-17`,"St Patrick's Day",'/seasonal-png'],[`${y}-05-10`,"Mother's Day",'/sublimation-designs'],[`${y}-07-04`,'4th of July','/seasonal-png'],[`${y}-09-01`,'Back to School','/teacher-png'],[`${y}-10-31`,'Halloween','/seasonal-png'],[`${y}-11-26`,'Thanksgiving','/seasonal-png'],[`${y}-12-25`,'Christmas','/seasonal-png'],[`${y+1}-01-01`,'New Year','/new-year-2027-png'],[`${y+1}-02-14`,"Valentine's Day",'/valentine-png']];
const next=occasions.map(([d,n,u])=>({d:new Date(d+'T12:00:00'),n,u})).find(o=>o.d>=now);
if(!next||location.pathname!=='/')return;
const days=Math.ceil((next.d-now)/864e5);
const sec=document.createElement('section');sec.className='wrap section seasonal-engine';
sec.innerHTML=`<div class="season-band"><span class="eyebrow">COMING UP</span><h2>${next.n} is in ${days} day${days===1?'':'s'}</h2><p>Get your shirts ready early — browse the collection crafters are buying now.</p><a class="primary" href="${next.u}">Shop ${next.n} designs →</a></div>`;
const trending=document.querySelector('.xtrending');if(trending)trending.before(sec);
})();

(()=>{const f=document.querySelector('footer');if(f&&!f.querySelector('a[href*="pinterest.com/zamaniabdo89"]')){const a=document.createElement('a');a.href='https://www.pinterest.com/zamaniabdo89/';a.target='_blank';a.rel='noopener';a.textContent='📌 Pinterest';a.style.cssText='display:inline-block;margin:8px;font-weight:700';f.appendChild(a);}})();

(()=>{const f=document.querySelector('footer');if(f&&!f.querySelector('a[href="/dpi-calculator"]')){const a=document.createElement('a');a.href='/dpi-calculator';a.textContent='Free DPI & Resize Tools';a.style.cssText='display:inline-block;margin:8px;font-weight:700';f.appendChild(a);}})();
