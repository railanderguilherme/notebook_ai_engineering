// Base comum a todos os módulos: navegação, mapa do início, glossário e ferramentas das animações.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const CORES=['var(--ceu)','var(--sol)','var(--rosa)','var(--menta)','var(--lilas)'];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const tk=(w,i=0,cls='')=>`<span class="tk ${cls}" style="--c:${CORES[i%5]}">${w}</span>`;
const pct=(x,d=0)=>(x*100).toFixed(d).replace('.',',')+'%';

// Grupo de botões de escolha única
function escolha(grupo,fn){const bs=$$('button',grupo);bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(+b.dataset.v)}))}
// Roda fn(true) quando a cena aparece e fn(false) quando sai da tela
function aoVer(el,fn){new IntersectionObserver(es=>fn(es.at(-1).isIntersecting),{threshold:.35}).observe(el)}
// Desenha arcos entre elementos. ligs: [{de,para,peso}]
function arcos(svg,ligs){const o=svg.getBoundingClientRect();if(!o.width)return;
  svg.innerHTML=ligs.map(({de,para,peso})=>{const a=de.getBoundingClientRect(),b=para.getBoundingClientRect(),x1=a.x+a.width/2-o.x,x2=b.x+b.width/2-o.x,y1=a.y-o.y,y2=b.y-o.y,
    h=Math.min(80,18+Math.abs(x2-x1)*.22),t=Math.min(y1,y2)-h;return `<path d="M${x1} ${y1}C${x1} ${t} ${x2} ${t} ${x2} ${y2}" stroke-width="${Math.max(1.5,peso*16)}" opacity="${Math.min(1,.35+peso*1.6)}"/>`}).join('')}
function aoMedir(el,fn){new ResizeObserver(fn).observe(el);document.fonts?.ready.then(fn)}

const Site={modulos:[],
  // Cada módulo se registra com {id, secoes:[{id,nome,resumo}], termos:[[termo,definição,idSeção]]}
  modulo(m){this.modulos.push(m)},
  iniciar(){
    for(const m of this.modulos){const nav=$('.indice',$('#'+m.id));if(nav)nav.innerHTML=m.secoes.map(s=>`<a href="#${s.id}">${s.nome}</a>`).join('')}
    $('#mapa').innerHTML=this.modulos.flatMap(m=>m.secoes).map((s,i)=>`<a class="lin" href="#${s.id}" style="--c:${CORES[i%5]}"><strong>${s.nome}</strong><span>${s.resumo}</span></a>`).join('');
    const termos=this.modulos.flatMap(m=>m.termos).sort((a,b)=>a[0].localeCompare(b[0],'pt')),limpa=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const lista=()=>{const q=limpa($('#g-q').value.trim()),r=termos.filter(t=>limpa(t[0]+' '+t[1]).includes(q));
      $('#gl').innerHTML=r.map(t=>`<div><dt>${t[0]}</dt><dd>${t[1]}</dd><a href="#${t[2]}">Ver a explicação</a></div>`).join('');$('#gl-v').hidden=r.length>0};
    $('#g-q').addEventListener('input',lista);lista();
    const rota=()=>{let el=null;try{el=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{}
      const pg=el?.closest('.pagina')||$('#inicio');
      $$('.pagina').forEach(p=>p.classList.toggle('oculta',p!==pg));
      $$('[data-nav]').forEach(a=>a.dataset.nav===pg.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
      if(el&&el!==pg)el.scrollIntoView();else scrollTo(0,0)};
    addEventListener('hashchange',rota);rota();document.fonts?.ready.then(()=>location.hash&&scrollY<4&&rota());
  }};

// Animação do início: gera uma frase token a token
{const M=$('#maq'),fr=$('.frase',M),cs=$('.cands',M),bt=$('#maq-play');
const base=['O','modelo','lê','o','texto','e'],R=[[['prevê',.58],['escreve',.21],['calcula',.14],['dorme',.01]],[['a',.66],['o',.19],['uma',.11],['sempre',.02]],[['próxima',.71],['melhor',.14],['última',.08],['outra',.04]],[['palavra',.83],['frase',.09],['letra',.04],['curva',.01]]];
let n=0,fase=0,vis=false,toca=!calmo,t;
const des=()=>{const w=[...base,...R.slice(0,n).map(r=>r[0][0])];fr.innerHTML=w.map((x,i)=>tk(x,i,i===w.length-1&&n&&fase===0?'novo':'')).join('')+(n<4?'<span class="tk vaga">…</span>':'');
  const r=R[Math.min(n,3)];if(fase===0){cs.innerHTML=r.map(c=>`<div class="cand"><span>${c[0]}</span><div><i></i></div><span>${pct(c[1])}</span></div>`).join('');cs.offsetWidth}
  $$('.cand',cs).forEach((c,i)=>{$('i',c).style.width=r[i][1]*100+'%';c.classList.toggle('ok',i===0&&(fase===1||n===4))})};
const passo=()=>{if(n===4){n=0;fase=0}else if(fase===0)fase=1;else{fase=0;n++}des();prog()};
const prog=()=>{clearTimeout(t);if(toca&&vis)t=setTimeout(passo,n===4?3600:fase?800:1300)};
if(calmo)n=4;des();bt.textContent=toca?'Pausar':'Assistir';
bt.addEventListener('click',()=>{toca=!toca;bt.textContent=toca?'Pausar':'Continuar';toca&&vis?passo():prog()});
aoVer(M,v=>{vis=v;prog()})}
