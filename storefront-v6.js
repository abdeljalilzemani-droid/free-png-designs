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
    function render(){
      const words=field.value.trim().toLowerCase().split(/\s+/).filter(Boolean).map(w=>synonyms[w]||w);
      let n=0;
      for(const c of cards){
        c.hidden=!words.every(w=>c.dataset.search.includes(w));
        if(!c.hidden)n++;
      }
      if(count) count.textContent=n+' design'+(n===1?'':'s');
      if(empty) empty.hidden=n!==0;
    }
    field.addEventListener('input',render);
    const clear=document.querySelector('#clear-search');
    if(clear) clear.addEventListener('click',()=>{field.value='';render();field.focus();});
    render();
  }
})();