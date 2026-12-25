function toggleMenu(){const nav=document.getElementById('mobileNav');const btn=document.querySelector('.menu-toggle');if(!nav||!btn)return;const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',open?'true':'false');btn.textContent=open?'×':'☰'}
function filterCards(group,value){document.querySelectorAll(`[data-group="${group}"]`).forEach(el=>{el.hidden=value!=='all'&&el.dataset.category!==value})}
function demoSubmit(event){event.preventDefault();const form=event.target;const msg=form.querySelector('.form-result');if(msg){msg.hidden=false;msg.textContent='Terima kasih! Ini masih demo HTML. Hubungkan formulir ke backend/API sebelum website dipublikasikan.'}form.reset()}

// Home media settings: hero is a 20-second looping preview; aftermovie CTA plays the full Drive video.
const HOME_CONTENT_KEY='makeupuccino_admin_content_v1';
const HOME_MEDIA_DEFAULTS={heroVideo:'assets/hero-warehouse-sale.mp4',aftermovieUrl:'https://drive.google.com/file/d/1V9PFcoMEQhPy7mVJMW7qxlXTh_3RuQjC/view?usp=sharing'};
function readHomeMedia(){try{const saved=JSON.parse(localStorage.getItem(HOME_CONTENT_KEY)||'{}');return {...HOME_MEDIA_DEFAULTS,...(saved.home||{})}}catch(e){return HOME_MEDIA_DEFAULTS}}
function drivePreviewUrl(url){const raw=(url||'').trim();const m=raw.match(/drive\.google\.com\/file\/d\/([^/]+)/);if(m)return `https://drive.google.com/file/d/${m[1]}/preview`;return raw}
let aftermovieFullUrl=HOME_MEDIA_DEFAULTS.aftermovieUrl;
function applyHomeMediaSettings(){const cfg=readHomeMedia();aftermovieFullUrl=cfg.aftermovieUrl||HOME_MEDIA_DEFAULTS.aftermovieUrl;const video=document.querySelector('.hero-background-video');if(video&&cfg.heroVideo){const source=video.querySelector('source');if(source&&source.getAttribute('src')!==cfg.heroVideo){source.src=cfg.heroVideo;video.load()}}}
function openAftermovie2026(){
  const dialog=document.getElementById('aftermovie2026Dialog');
  const frame=document.getElementById('aftermovie2026Frame');
  const note=document.getElementById('aftermovie2026Note');
  if(!dialog||!frame)return;
  const cfg=readHomeMedia();aftermovieFullUrl=cfg.aftermovieUrl||HOME_MEDIA_DEFAULTS.aftermovieUrl;
  frame.src=drivePreviewUrl(aftermovieFullUrl);
  if(note)note.textContent='Aftermovie lengkap — video diputar tanpa batas 20 detik.';
  const link=dialog.querySelector('.aftermovie-preview-actions a');if(link)link.href=aftermovieFullUrl;
  if(!dialog.open)dialog.showModal();
}
function closeAftermovie2026(){
  const dialog=document.getElementById('aftermovie2026Dialog');
  const frame=document.getElementById('aftermovie2026Frame');
  if(frame)frame.src='about:blank';
  if(dialog&&dialog.open)dialog.close();
}
document.addEventListener('DOMContentLoaded',()=>{
  applyHomeMediaSettings();
  const hero=document.querySelector('.hero-background-video');
  if(hero){hero.addEventListener('timeupdate',()=>{if(hero.duration>20&&hero.currentTime>=20){hero.currentTime=0;hero.play().catch(()=>{})}})}
  const dialog=document.getElementById('aftermovie2026Dialog');
  if(dialog){dialog.addEventListener('click',e=>{if(e.target===dialog)closeAftermovie2026()});dialog.addEventListener('cancel',()=>closeAftermovie2026())}
});

// Shared demo session state across the public site and all Member Area pages.
function memberIsLoggedIn(){return localStorage.getItem('mkcDemoMember')==='yes';}
function memberNavAction(){
  if(memberIsLoggedIn()){
    // Existing demo session: open the dashboard directly, without showing login again.
    window.location.href='member-dashboard.html';
  }else{
    window.location.href='member.html';
  }
}
function memberLogoutFromNav(){
  localStorage.removeItem('mkcDemoMember');
  const isMemberPage=document.body.classList.contains('member-body') || /^member(?:-|\.)/.test((location.pathname.split('/').pop()||''));
  if(isMemberPage){window.location.href='index.html';return;}
  syncMemberNavigation();
}
function syncMemberNavigation(){
  const loggedIn=memberIsLoggedIn();
  const memberButtons=[document.getElementById('memberNavAction'),document.getElementById('mobileMemberNavAction')];
  const logoutButtons=[document.getElementById('memberLogoutAction'),document.getElementById('mobileMemberLogoutAction')];
  memberButtons.forEach(button=>{if(button){button.textContent='Member Area';button.hidden=false;}});
  logoutButtons.forEach(button=>{if(button)button.hidden=!loggedIn;});
}

function syncActiveNavigation(){
  const currentPath=(window.location.pathname||'/').replace(/\\/g,'/');
  const currentFile=currentPath.split('/').filter(Boolean).pop()||'index.html';
  const normalizedCurrent=currentFile.toLowerCase();
  document.querySelectorAll('.desktop-nav .nav-link,.mobile-nav .mobile-link').forEach(link=>{
    const rawHref=link.getAttribute('href');
    if(!rawHref||/^(https?:|mailto:|tel:|#)/i.test(rawHref))return;
    const linkPath=new URL(rawHref,window.location.href).pathname;
    const linkFile=linkPath.split('/').filter(Boolean).pop()||'index.html';
    const isActive=linkFile.toLowerCase()===normalizedCurrent;
    link.classList.toggle('active',isActive);
    if(isActive)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  });
}
document.addEventListener('DOMContentLoaded',()=>{syncMemberNavigation();syncActiveNavigation();});
