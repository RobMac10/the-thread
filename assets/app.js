'use strict';
document.getElementById('print').addEventListener('click',()=>window.print());
document.getElementById('jump').addEventListener('change',event=>{
 const card=document.getElementById(event.target.value);
 if(!card)return;
 location.hash=card.id;
 card.setAttribute('tabindex','-1');
 card.focus({preventScroll:true});
 card.classList.add('flash');
 setTimeout(()=>card.classList.remove('flash'),1800);
});
(function(){
 const lb=document.getElementById('lightbox');
 if(!lb)return;
 const closeBtn=lb.querySelector('.lightbox-close');
 const img=lb.querySelector('.lightbox-stage img');
 const title=document.getElementById('lightbox-title');
 let lastFocus=null;
 const isOpen=()=>!lb.hasAttribute('hidden');
 function open(src,alt){
  if(!img)return;
  lastFocus=document.activeElement;
  img.src=src;
  img.alt=alt||'';
  if(title)title.textContent=alt||'Magnified image';
  lb.removeAttribute('hidden');
  document.body.classList.add('lightbox-open');
  if(closeBtn)closeBtn.focus();
 }
 function close(){
  lb.setAttribute('hidden','');
  document.body.classList.remove('lightbox-open');
  if(img)img.src='';
  if(lastFocus&&lastFocus.focus)lastFocus.focus();
 }
 document.querySelectorAll('button.zoom').forEach(btn=>{
  btn.addEventListener('click',e=>{
   e.preventDefault();
   const pic=btn.querySelector('img');
   if(pic)open(pic.currentSrc||pic.src,pic.alt);
  });
 });
 if(closeBtn)closeBtn.addEventListener('click',e=>{e.stopPropagation();close();});
 lb.addEventListener('click',e=>{if(e.target===lb)close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen())close();});
})();
