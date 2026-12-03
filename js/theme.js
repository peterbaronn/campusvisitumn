// Presentation preference only. No account or data permissions are affected.
(() => {
  const root = document.documentElement;
  let theme = 'light';
  try { if(localStorage.getItem('campus-visit-ui-theme') === 'dark') theme='dark'; } catch (_) {}
  function apply(value) {
    root.dataset.cvTheme=value; root.classList.toggle('dark', value==='dark');
    const meta=document.querySelector('meta[name="theme-color"]'); if(meta) meta.content=value==='dark'?'#101722':'#f6f8fb';
    const button=document.getElementById('cv-theme-toggle');
    if(button){button.setAttribute('aria-label',value==='dark'?'Gunakan tema terang':'Gunakan tema gelap');button.title=button.getAttribute('aria-label');button.setAttribute('aria-pressed',String(value==='dark'));button.innerHTML=value==='dark'?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>';}
  }
  apply(theme);
  document.addEventListener('DOMContentLoaded',()=>{apply(theme);document.getElementById('cv-theme-toggle')?.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';apply(theme);try{localStorage.setItem('campus-visit-ui-theme',theme);}catch(_){}});});
})();
