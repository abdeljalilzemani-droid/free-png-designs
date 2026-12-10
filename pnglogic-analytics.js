(() => {
  'use strict';
  if (window.__pnglogicAnalyticsInstalled) return;
  window.__pnglogicAnalyticsInstalled = true;
  const ID = 'G-DT1M5SFYWY', KEY = 'pnglogic_analytics_consent_v1', MAX = 180*86400000;
  const path = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  const tool = path.split('/').pop() || 'home';
  let active = false, choice = null, panel, settings;
  function read(){try{const x=JSON.parse(localStorage.getItem(KEY));return x && Date.now()-x.time<MAX && ['yes','no'].includes(x.value)?x.value:null;}catch{return null;}}
  function store(v){try{localStorage.setItem(KEY,JSON.stringify({value:v,time:Date.now()}));}catch{}}
  function safeRef(){try{const u=new URL(document.referrer);return u.origin+u.pathname;}catch{return '';}}
  function enable(){
    if(active)return; active=true; window['ga-disable-'+ID]=false;
    window.dataLayer=window.dataLayer||[]; window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('consent','update',{analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+path,page_referrer:safeRef(),page_title:document.title});
    const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+ID; document.head.append(tag);
    gtag('event','page_view',{page_location:location.origin+path,page_referrer:safeRef(),page_title:document.title});
  }
  function clearCookies(){ for(const entry of document.cookie.split(';')){const name=entry.split('=')[0].trim();if(!/^_ga(?:_|$)|^_gid$|^_gat/.test(name))continue;for(const d of ['', '; domain='+location.hostname, '; domain=.pnglogic.com'])document.cookie=name+'=; Max-Age=0; path=/'+d+'; SameSite=Lax';}}
  function select(v){const was=active; choice=v;store(v);panel.hidden=true; if(v==='yes'){enable();}else{window['ga-disable-'+ID]=true;active=false;clearCookies();if(was){location.reload();}}}
  function send(name,params){if(active && choice==='yes' && typeof window.gtag==='function')gtag('event',name,params);}
  function setup(){
    const style=document.createElement('style');style.textContent=`#pl-consent[hidden]{display:none!important}#pl-consent{position:fixed;z-index:2147483000;bottom:16px;left:16px;max-width:440px;width:calc(100% - 32px);box-sizing:border-box;padding:18px;background:#fff;color:#102c35;border:1px solid #b8d2cb;border-radius:16px;box-shadow:0 10px 40px #102c3533;font:15px/1.5 system-ui,sans-serif}#pl-consent strong{font-size:17px}#pl-consent p{margin:8px 0 12px}#pl-consent .pl-buttons{display:flex;flex-wrap:wrap;gap:8px}#pl-consent button,#pl-cookie-settings{font:600 14px/1.4 system-ui,sans-serif;cursor:pointer;border:1px solid #07856d;border-radius:8px;padding:9px 13px;background:#fff;color:#075e50}#pl-consent button{flex:1}#pl-consent a{color:#075e50;text-decoration:underline}#pl-cookie-settings{display:inline-block;margin:8px;vertical-align:middle}#pl-consent button:focus-visible,#pl-cookie-settings:focus-visible{outline:3px solid #163c64;outline-offset:2px}`;document.head.append(style);
    panel=document.createElement('section');panel.id='pl-consent';panel.setAttribute('aria-label','Analytics privacy choices');panel.hidden=true;
    panel.innerHTML='<strong>Privacy choices</strong><p>With your permission, PNGLogic uses Google Analytics to understand visits and improve the design catalog. You can browse without analytics cookies. <a href="/privacy-policy">Privacy policy</a>.</p><div class="pl-buttons"><button type="button" data-choice="no">Reject analytics</button><button type="button" data-choice="yes">Accept analytics</button></div>';
    document.body.append(panel);panel.addEventListener('click',e=>{const v=e.target.closest('button[data-choice]')?.dataset.choice;if(v)select(v);});
    settings=document.createElement('button');settings.id='pl-cookie-settings';settings.type='button';settings.textContent='Cookie settings';settings.onclick=()=>{panel.hidden=false;panel.querySelector('button').focus();};
    const footer=document.querySelector('footer');if(footer){footer.append(settings);}else{document.body.append(settings);}
    const privacy=document.createElement('a');privacy.href='/privacy-policy';privacy.textContent='Privacy policy';privacy.style.cssText='display:inline-block;margin:8px;color:inherit;text-decoration:underline';settings.before(privacy);
    choice=read();if(choice==='yes')enable();else if(!choice)panel.hidden=false;
    window.addEventListener('storage',e=>{if(e.key===KEY){const next=read();if(next!==choice)location.reload();}});
    document.addEventListener('click',e=>{
      const el=e.target instanceof Element?e.target.closest('a,button'):null;if(!el||el.disabled)return;
      if(el.tagName==='A'){
        try{const u=new URL(el.href,location.href);if(u.hostname==='etsy.com'||u.hostname.endsWith('.etsy.com'))send('etsy_click',{page_path:path,product_id:el.dataset.productId||'',destination:u.origin+u.pathname});}catch{}
        if(el.hasAttribute('download'))send('image_download_click',{tool_name:tool});
      }else if(['aiApply','apply','run','go'].includes(el.id))send('tool_action',{tool_name:tool});
      else if(['save','aiSave','download','all'].includes(el.id))send('image_download_click',{tool_name:tool});
    },true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
