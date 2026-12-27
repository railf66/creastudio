// The site opened inside Telegram by the small "shortcut" bot (Mini App). Outside Telegram this file only takes over lesson progress from the link (#d=...).
(()=>{const h=location.hash,S=k=>{try{return sessionStorage[k]||''}catch(e){return ''}};
// "Open in browser" from Telegram brings the finished lessons along
const m=h.match(/^#d=([\w.-]{1,600})$/);if(m){try{const d=JSON.parse(localStorage.kl_d||'{}');for(const i of m[1].split('.'))d[i]=d[i]||1;localStorage.kl_d=JSON.stringify(d)}catch(e){}history.replaceState(null,'',location.pathname+location.search)}
const start=/tgWebApp(Data|Version|Platform)=/.test(h);if(start)try{sessionStorage.tg='1'}catch(e){}
if(!start&&!S('tg'))return;
window.TG={dead:false,app:()=>window.Telegram&&Telegram.WebApp,
 out(){let d='';try{d=Object.keys(JSON.parse(localStorage.kl_d||'{}')).join('.')}catch(e){}const u=location.origin+location.pathname+(d?'#d='+d:''),w=TG.app();w?w.openLink(u):open(u,'_blank')}};
const s=document.createElement('script');s.src='https://telegram.org/js/telegram-web-app.js';s.onload=()=>{const w=TG.app();if(!w)return;const v=x=>w.isVersionAtLeast(x);w.ready();w.expand();if(v('7.7'))w.disableVerticalSwipes();if(v('6.1')){w.setHeaderColor(v('6.9')?'#a81b4a':'bg_color');
 const home=/^\/((uz|en)\/)?$/.test(location.pathname);if(home)w.BackButton.hide();else{w.BackButton.show();w.BackButton.onClick(()=>history.length>1?history.back():location.href='/')}}
 // first screen in the language used last time, otherwise in the language of Telegram
 if(start&&location.pathname=='/'){let l='';try{l=localStorage.tg_l||''}catch(e){}l=l||(w.initDataUnsafe.user||{}).language_code||'ru';if(l=='uz'||l=='en')return location.replace('/'+l+'/')}
 else try{localStorage.tg_l=document.documentElement.lang}catch(e){}};document.head.append(s);
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="https://t.me/"]'),w=TG.app();if(a&&w&&w.openTelegramLink){e.preventDefault();w.openTelegramLink(a.href)}},true)})();
