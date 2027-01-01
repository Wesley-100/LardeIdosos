const m=document.querySelector('.menu'),n=document.querySelector('nav');
m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('aberto'));
const q=document.getElementById('qrcode');
if(q){
  const c=document.getElementById('copiar');
  // o botão só aparece se houver QR Code gerado e a aba Pix estiver aberta
  const atualizar=()=>c.style.display=q.children.length&&q.style.display!=='none'?'':'none';
  new MutationObserver(atualizar).observe(q,{childList:true,attributes:true,attributeFilter:['style']});
  c.onclick=()=>navigator.clipboard.writeText(q.title).then(()=>success('Código Pix copiado'),()=>erro('Não foi possível copiar'));
  atualizar();
  dinheiro();
}
