/* Site-wide "Home", "DougGarceau.com" and "Contact the Publisher" links at the top of every page (owner's rule, Dec 8, 2026). */
(function(){
  if (window.__dgNav) return; window.__dgNav = 1;
  var p = location.pathname, seg = p.split('/').filter(Boolean)[0] || '';
  var me = document.currentScript, cfg = me && me.getAttribute('data-home');
  var secHome = cfg || (seg && !/\.html?$/.test(seg) ? '/' + seg + '/' : '/');
  var atSecHome = p === secHome || p === secHome + 'index.html';
  var css = '#dgNav{display:flex;gap:8px;align-items:center;padding:6px 12px;background:#0a1428;border-bottom:1px solid rgba(243,233,210,.25);font:700 12px/1.2 "Libre Franklin",system-ui,-apple-system,sans-serif;position:relative;z-index:2147483000}' +
    '#dgNav.fx{position:fixed;top:8px;left:8px;border:1px solid rgba(243,233,210,.35);border-radius:999px;padding:4px 6px}' +
    '#dgNav a{display:inline-block;padding:4px 12px;border:1px solid rgba(243,233,210,.75);border-radius:999px;color:#F3E9D2;text-decoration:none;letter-spacing:.04em;white-space:nowrap}' +
    '#dgNav{flex-wrap:wrap}#dgNav .sup27{font:500 12px/1.4 "Libre Franklin",system-ui,sans-serif;color:rgba(243,233,210,.82);letter-spacing:.03em;margin-left:6px}#dgNav .sup27 a.t{display:inline;padding:0;border:0;border-radius:0;color:#F3E9D2;text-decoration:underline;text-underline-offset:2px;letter-spacing:.03em;white-space:normal}#dgNav .sup27 a.t:hover{background:none;color:#fff}#dgNav.fx .sup27{display:none}' +
    '#dgNav a:hover{background:#F3E9D2;color:#0a1428}@media print{#dgNav{display:none}}';
  function run(){
    if (document.getElementById('dgNav')) return;
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    var n = document.createElement('nav'); n.id = 'dgNav'; n.setAttribute('aria-label', 'Site');
    var h = '';
    if (!atSecHome && (cfg || secHome !== '/')) h += '<a href="' + secHome + '">← Home</a>';
    h += '<a href="https://douggarceau.com/">DougGarceau.com</a>';
    h += '<a href="mailto:publisher@islandnewsmedia.com">Contact the Publisher: Island News Media</a>';
    h += '<span class="sup27"><a class="t" href="/support.html">Support local media</a></span>';
    n.innerHTML = h;
    var b = document.body, cs = getComputedStyle(b), hs = getComputedStyle(document.documentElement);
    if (cs.overflow === 'hidden' || hs.overflow === 'hidden' || cs.position === 'fixed') n.className = 'fx';
    b.insertBefore(n, b.firstChild);
    var grid=document.querySelector('nav.lgrid');
    if(!grid && !/^\/(learn|book)\//.test(p))return;
    var foot=document.createElement('div');
    foot.id='lesson-links';
    var support=n.querySelector('.sup27'),publisher=n.querySelector('a[href^="mailto:"]');
    if(publisher)foot.appendChild(publisher);
    if(support)foot.appendChild(support);
    b.appendChild(foot);
    var lessons=document.createElement('style');
    lessons.textContent='#lesson-links{display:flex;justify-content:center;flex-wrap:wrap;gap:10px 20px;padding:18px 12px 24px;font:600 14px/1.5 system-ui,sans-serif;background:#0a1428}#lesson-links a{color:#f3e9d2;text-decoration:underline;text-underline-offset:3px}.lesson-picker{display:flex;align-items:center;gap:12px;justify-content:center;flex-wrap:wrap;margin:10px auto;padding:0 10px}.lesson-picker button{font:600 15px/1.25 system-ui,sans-serif;background:#13294a;border:1px solid #6688ae;color:white;padding:10px 14px;border-radius:6px}.lesson-picker button:disabled{opacity:.65}.lgrid[hidden]{display:none!important}@media(max-width:760px){.hy-tick{display:none!important}}';
    document.head.appendChild(lessons);
    if(!grid)return;
    var bar=document.createElement('div');bar.className='lesson-picker';
    var toggle=document.createElement('button');toggle.type='button';
    grid.id=grid.id||'lesson-options';toggle.setAttribute('aria-controls',grid.id);
    var state=function(open){grid.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Hide lesson list':'Choose lesson'};
    toggle.onclick=function(){state(grid.hidden)};bar.appendChild(toggle);
    var next=document.getElementById('next');
    if(next){
      var go=document.createElement('button');go.type='button';go.textContent='Next lesson';
      var sync=function(){go.disabled=next.disabled};sync();
      new MutationObserver(sync).observe(next,{attributes:true,attributeFilter:['disabled']});
      go.onclick=function(){next.click()};bar.appendChild(go)
    }
    grid.before(bar);state(!matchMedia('(max-width:760px)').matches);
    grid.addEventListener('click',function(e){if(e.target.closest('button')&&matchMedia('(max-width:760px)').matches){state(false);toggle.focus({preventScroll:true})}});

  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

(function(){
 var sheet=document.createElement('link');
 sheet.rel='stylesheet';sheet.href='/reading.css?v=1';document.head.appendChild(sheet);
})();
/* One Contribute button on every page (owner's rule, Dec 15, 2026): goes to the card and Bitcoin pay page. */
(function(){if(document.querySelector('script[src^="/contribute.js"]'))return;var c=document.createElement('script');c.src='/contribute.js?v=1';c.setAttribute('data-pay','/support.html#support');c.defer=true;document.head.appendChild(c)})();
