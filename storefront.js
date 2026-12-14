(()=>{
  const header=document.querySelector('header');
  const nav=document.querySelector('.nav');
  if(header&&nav&&!document.querySelector('.topbar')){
    const top=document.createElement('div');
    top.className='topbar';
    top.textContent='★★★★★ 5.0 (14 reviews) · 393 sales on Etsy · Instant Download (MMMuseDigital)';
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
const grid=document.querySelector('#fav-grid');if(grid){const ids=load();if(ids.length){fetch('/catalog.json').then(r=>r.json()).then(cat=>{const items=cat.filter(p=>ids.includes(String(p.id)));document.querySelector('#fav-empty')?.remove();grid.innerHTML=items.map(p=>`<article class="card"><a class="photo" href="${p.path}"><img src="${p.image.replace('il_fullxfull','il_570xN')}" alt="" loading="lazy" width="600" height="600"></a><div class="cardbody"><h3><a href="${p.path}">${p.title.split(',')[0]}</a></h3><a class="buy" href="${p.path}">View design</a></div></article>`).join('')}).catch(()=>{})}}})();
