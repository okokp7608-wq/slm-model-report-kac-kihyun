const menuBtn = document.querySelector('[data-menu]');
const mobilePanel = document.querySelector('[data-mobile-panel]');
if (menuBtn && mobilePanel) {
  menuBtn.addEventListener('click', () => mobilePanel.classList.toggle('open'));
}
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id=a.getAttribute('href');
    if(id.length>1 && document.querySelector(id)){
      e.preventDefault(); document.querySelector(id).scrollIntoView({behavior:'smooth'});
      mobilePanel?.classList.remove('open');
    }
  });
});
