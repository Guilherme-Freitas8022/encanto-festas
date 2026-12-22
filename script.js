const WA = '5524992146460';
const ic = {
  painel:'<svg viewBox="0 0 64 64"><circle cx="32" cy="30" r="22" fill="#02874C"/><circle cx="32" cy="30" r="22" fill="none" stroke="#C38F47" stroke-width="3"/><path d="M20 38 Q32 24 44 38" stroke="#FFF2C3" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M24 56h16" stroke="#24431D" stroke-width="4" stroke-linecap="round"/></svg>',
  boleira:'<svg viewBox="0 0 64 64"><ellipse cx="32" cy="22" rx="18" ry="6" fill="#FBA3A0" stroke="#873B02" stroke-width="3"/><rect x="14" y="22" width="36" height="12" fill="#FFF8EC" stroke="#873B02" stroke-width="3"/><path d="M32 40v14M20 56h24" stroke="#C38F47" stroke-width="5" stroke-linecap="round"/><ellipse cx="32" cy="38" rx="22" ry="5" fill="#56D786" stroke="#24431D" stroke-width="3"/></svg>',
  bandeja:'<svg viewBox="0 0 64 64"><ellipse cx="32" cy="40" rx="26" ry="9" fill="#02874C"/><circle cx="20" cy="34" r="6" fill="#873B02"/><circle cx="32" cy="32" r="6" fill="#873B02"/><circle cx="44" cy="34" r="6" fill="#873B02"/><ellipse cx="32" cy="42" rx="26" ry="9" fill="none" stroke="#24431D" stroke-width="3"/></svg>',
  decor:'<svg viewBox="0 0 64 64"><circle cx="32" cy="22" r="14" fill="#56D786" stroke="#24431D" stroke-width="3"/><path d="M22 38h20l-4 18H26z" fill="#02874C" stroke="#24431D" stroke-width="3" stroke-linejoin="round"/></svg>',
  rechaud:'<svg viewBox="0 0 64 64"><rect x="6" y="38" width="52" height="16" rx="8" fill="#24431D"/><ellipse cx="18" cy="36" rx="9" ry="4" fill="#C38F47"/><ellipse cx="32" cy="36" rx="9" ry="4" fill="#FFF2C3" stroke="#C38F47" stroke-width="2"/><ellipse cx="46" cy="36" rx="9" ry="4" fill="#C38F47"/><circle cx="18" cy="46" r="3" fill="#FFF2C3"/><circle cx="32" cy="46" r="3" fill="#FFF2C3"/><circle cx="46" cy="46" r="3" fill="#FFF2C3"/><path d="M12 28a7 7 0 0114 0M25 28a7 7 0 0114 0M39 28a7 7 0 0114 0" stroke="#24431D" stroke-width="2.500" fill="none"/></svg>',
  docinho:'<svg viewBox="0 0 64 64"><circle cx="32" cy="26" r="16" fill="#fff" stroke="#E9B070" stroke-width="3"/><path d="M22 20l5 2M34 16l4 4M28 30l5-2M38 30l3 4" stroke="#FBA3A0" stroke-width="3" stroke-linecap="round"/><path d="M18 34l4 20h20l4-20z" fill="#56D786" stroke="#873B02" stroke-width="3" stroke-linejoin="round"/></svg>'
};
const items = [
  {c:'Painéis',n:'Painel redondo',d:'O protagonista da mesa. Escolha o tema e a gente combina o resto.',i:'painel',p:'Consulte'},
  {c:'Boleiras',n:'Boleiras',d:'Altura e charme para o bolo brilhar na mesa principal.',i:'boleira',p:'Consulte'},
  {c:'Bandejas',n:'Bandejas e suportes',d:'Organizam docinhos e salgados com elegância.',i:'bandeja',p:'Consulte'},
  {c:'Decoração',n:'Peças decorativas',d:'Vasos, plantas e detalhes que fecham o cenário.',i:'decor',p:'Consulte'},
  {c:'Rechauds',n:'Rechaud Elétrico 3 cubas',d:'Comida quentinha o evento todo. 127 V, sem água.',i:'rechaud',p:'R$ 70,00'},
  {c:'Docinhos',n:'Docinhos',d:'Brigadeiros, beijinhos e mais para completar a mesa.',i:'docinho',p:'Consulte'}
];
const cats = ['Todos',...new Set(items.map(x=>x.c))];
const sel = new Set();
const $ = s=>document.querySelector(s);

$('#mq').innerHTML = Array(2).fill(['Painéis','Boleiras','Bandejas','Peças decorativas','Rechauds','Docinhos'].map(t=>t+' <span>✦</span>').join('')).join('').repeat(2);

$('#chips').innerHTML = cats.map((c,i)=>`<button class="chip${i?'':' on'}" data-c="${c}">${c}</button>`).join('');
$('#grid').innerHTML = items.map(x=>`
  <article class="card rv" data-c="${x.c}">
    <div class="ico">${ic[x.i]}</div><h3>${x.n}</h3><p>${x.d}</p>
    <span class="pill">${x.p}</span>
    <button class="add" data-add="${x.n}">Adicionar</button>
  </article>`).join('');

$('#chips').addEventListener('click',e=>{
  const b=e.target.closest('.chip'); if(!b) return;
  document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b));
  document.querySelectorAll('.card').forEach(c=>c.classList.toggle('hide',b.dataset.c!=='Todos'&&c.dataset.c!==b.dataset.c));
});

function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2200)}
function render(){
  $('#sel').innerHTML = sel.size ? [...sel].map(n=>`<span>${n}<button type="button" data-rm="${n}" aria-label="Remover">×</button></span>`).join('') : '<em>Nenhum item ainda. Escolha no catálogo ↑</em>';
  document.querySelectorAll('[data-add]').forEach(b=>{
    if(!b.classList.contains('add')) return;
    const on=sel.has(b.dataset.add); b.classList.toggle('in',on); b.textContent=on?'✓ No pedido':'Adicionar';
  });
}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-add]'); const r=e.target.closest('[data-rm]');
  if(a){const n=a.dataset.add; if(sel.has(n)){sel.delete(n)}else{sel.add(n);toast('Adicionado: '+n)} render()}
  if(r){sel.delete(r.dataset.rm);render()}
});
$('#data').min=new Date().toISOString().split('T')[0];
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  const nome=$('#nome').value.trim(), d=$('#data').value, o=$('#obs').value.trim();
  const dt=d?d.split('-').reverse().join('/'):'a combinar';
  const msg=`Olá, Encantô! ${nome?'Sou '+nome+'. ':''}Quero reservar para a data ${dt}.\n\nItens: ${sel.size?[...sel].join(', '):'ainda não escolhi, preciso de ajuda'}${o?'\n\nObs.: '+o:''}`;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,'_blank');
});
render();

// barra de progresso
addEventListener('scroll',()=>{const h=document.documentElement;$('#bar').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
const fine=matchMedia('(pointer:fine)').matches, calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(fine&&!calm){
  // rastro de brilhos
  let last=0;
  addEventListener('mousemove',e=>{
    const n=Date.now(); if(n-last<70) return; last=n;
    const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
    s.setAttribute('class','trail'); s.style.left=e.clientX+'px'; s.style.top=e.clientY+'px';
    s.style.color=['#C38F47','#FFF2C3','#56D786'][n%3];
    s.innerHTML='<use href="#star"/>'; document.body.appendChild(s); setTimeout(()=>s.remove(),800);
  });
  // tilt 3D nos cards
  document.querySelectorAll('.card').forEach(c=>{
    c.addEventListener('mousemove',e=>{
      const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      c.style.transform=`translateY(-8px) rotateY(${(x-.5)*10}deg) rotateX(${(.5-y)*10}deg)`;
      c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');
    });
    c.addEventListener('mouseleave',()=>c.style.transform='');
  });
  // parallax do selo
  const seal=document.querySelector('.seal');
  addEventListener('mousemove',e=>{const x=(e.clientX/innerWidth-.5)*14,y=(e.clientY/innerHeight-.5)*14;seal.style.translate=`${x}px ${y}px`});
}
// confete no hero
(()=>{
  if(calm||!fine||innerWidth<760) return;
  const cv=$('#conf'),ctx=cv.getContext('2d'),cols=['#FFF2C3','#56D786','#C38F47','#FBA3A0'];
  let w,h,P=[];
  const size=()=>{w=cv.width=cv.offsetWidth;h=cv.height=cv.offsetHeight};size();addEventListener('resize',size);
  for(let i=0;i<38;i++)P.push({x:Math.random()*2000,y:Math.random()*900,r:2+Math.random()*4,v:.25+Math.random()*.6,c:cols[i%4],a:Math.random()*6});
  (function loop(){
    ctx.clearRect(0,0,w,h);
    P.forEach(p=>{p.y+=p.v;p.a+=.02;p.x+=Math.sin(p.a)*.4;if(p.y>h)p.y=-10;ctx.globalAlpha=.55;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x%w,p.y,p.r,0,7);ctx.fill()});
    requestAnimationFrame(loop);
  })();
})();

const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%4)*80+'ms';io.observe(el)});

// menu do celular
(()=>{const b=document.getElementById('burger'),u=document.querySelector('.nav-in ul');if(!b)return;
const set=o=>{u.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
b.addEventListener('click',()=>set(!u.classList.contains('open')));
u.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
document.addEventListener('click',e=>{if(!e.target.closest('.nav-in'))set(false)});})();
