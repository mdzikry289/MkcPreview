
function toggleMenu(){const nav=document.getElementById('mobileNav');const btn=document.querySelector('.menu-toggle');const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',open?'true':'false');btn.textContent=open?'×':'☰'}
function filterCards(group, value){document.querySelectorAll(`[data-group="${group}"]`).forEach(el=>{el.hidden=value!=='all'&&el.dataset.category!==value})}
function demoSubmit(event){event.preventDefault();const form=event.target;const msg=form.querySelector('.form-result');if(msg){msg.hidden=false;msg.textContent='Terima kasih! Ini masih demo HTML. Hubungkan formulir ke backend/API sebelum website dipublikasikan.'}form.reset()}
