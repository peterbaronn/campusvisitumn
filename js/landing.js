// Public site has no Firebase dependency. Keep existing shared workspace links working.
(() => {
  const route = location.hash.slice(1).replace(/^\//,'').split('/')[0].toLowerCase();
  const appRoutes = new Set(['monitor','workspace','room','history','jadwal','pic-data','pic-detail','absensi','accounts','account-detail','account-logs','my-profile','my-attendance']);
  const params = new URLSearchParams(location.search);
  if (appRoutes.has(route) || ['page','view','tab','route','login'].some(k=>params.has(k))) {
    location.replace('./workspace.html' + location.search + location.hash); return;
  }
  const button = document.querySelector('.menu'), nav = document.getElementById('nav-links');
  const close = () => {nav.classList.remove('open');button.setAttribute('aria-expanded','false');};
  button.addEventListener('click',()=>{const open = nav.classList.toggle('open');button.setAttribute('aria-expanded',String(open));});
  nav.addEventListener('click',e=>{if(e.target.closest('a'))close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){close();button.focus();}});
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});
})();
