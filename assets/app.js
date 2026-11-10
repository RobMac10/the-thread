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
