const m=document.querySelector('.menu'),n=document.querySelector('nav');
m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('aberto'));
const q=document.getElementById('qrcode');
if(q){
  const c=document.getElementById('copiar');
  new MutationObserver(()=>c.hidden=!q.children.length).observe(q,{childList:true});
  c.onclick=()=>navigator.clipboard.writeText(q.title).then(()=>success('Código Pix copiado'),()=>erro('Não foi possível copiar'));
  dinheiro();
}