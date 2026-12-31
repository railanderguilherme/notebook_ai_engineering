// Módulo 1: Introdução aos LLMs e ao ciclo de vida do projeto de IA generativa
Site.modulo({id:'modulo-1',secoes:[
{id:'m1-fundamentos',nome:'O que é um LLM',resumo:'Parâmetros, prompt, inferência e completion.'},
{id:'m1-fine-tuning',nome:'Fine-tuning',resumo:'Como especializar um modelo que já sabe muito.'},
{id:'m1-aplicacoes',nome:'Aplicações',resumo:'Redação, resumo, tradução, código e entidades nomeadas.'},
{id:'m1-antes',nome:'Antes do Transformer',resumo:'Por que as RNNs perdiam o contexto.'},
{id:'m1-atencao',nome:'Atenção',resumo:'Como cada palavra decide para quais outras olhar.'},
{id:'m1-embeddings',nome:'Embeddings',resumo:'De texto a tokens, de tokens a vetores.'},
{id:'m1-arquitetura',nome:'Arquitetura',resumo:'Encoder e decoder em uma tradução passo a passo.'},
{id:'m1-familias',nome:'Famílias de modelos',resumo:'BERT, T5, GPT e para que serve cada tipo.'},
{id:'m1-prompt',nome:'Engenharia de prompt',resumo:'Zero-shot, one-shot, few-shot e janela de contexto.'},
{id:'m1-geracao',nome:'Controles da geração',resumo:'Temperature, top-k, top-p e max new tokens.'},
{id:'m1-ciclo',nome:'Ciclo de vida do projeto',resumo:'Escopo, escolha do modelo, adaptação, avaliação e implantação.'}],
termos:[
['Alinhamento','Quanto as respostas do modelo seguem o que as pessoas esperam e consideram adequado.','m1-ciclo'],
['Modelo base','Modelo já treinado que serve de ponto de partida para o projeto.','m1-ciclo'],
['RLHF','Aprendizado por reforço com feedback humano: avaliações de pessoas orientam o ajuste do modelo.','m1-ciclo'],
['Aprendizado em contexto','Incluir exemplos da tarefa no próprio prompt para o modelo entender o que se espera.','m1-prompt'],
['Atenção multicabeça','Vários conjuntos de pesos de atenção em paralelo, cada um captando um aspecto da linguagem.','m1-atencao'],
['Completion','Texto que o modelo gera em resposta ao prompt.','m1-fundamentos'],
['Decoder','Parte do Transformer que gera a saída, um token por vez.','m1-arquitetura'],
['Embedding','Vetor que representa um token; significados parecidos ficam próximos.','m1-embeddings'],
['Encoder','Parte do Transformer que lê a entrada e cria uma representação do seu significado.','m1-arquitetura'],
['Engenharia de prompt','Ajustar o prompt em várias tentativas para melhorar a resposta.','m1-prompt'],
['Few-shot','Prompt com vários exemplos da tarefa.','m1-prompt'],
['Fine-tuning','Treinamento adicional que especializa um modelo já treinado.','m1-fine-tuning'],
['Greedy decoding','Escolher sempre o token mais provável.','m1-geracao'],
['Inferência','Ato de usar o modelo treinado para gerar texto.','m1-fundamentos'],
['Janela de contexto','Limite de texto que o modelo consegue considerar de uma vez.','m1-prompt'],
['LLM','Modelo de linguagem grande, treinado com enormes volumes de texto.','m1-fundamentos'],
['Max new tokens','Número máximo de tokens que a resposta pode ter.','m1-geracao'],
['NER','Reconhecimento de entidades nomeadas: encontrar e classificar pessoas, lugares, datas e organizações.','m1-aplicacoes'],
['One-shot','Prompt com um único exemplo da tarefa.','m1-prompt'],
['Parâmetros','Valores aprendidos no treinamento; funcionam como a memória do modelo.','m1-fundamentos'],
['Prompt','Texto de entrada, em linguagem natural, enviado ao modelo.','m1-fundamentos'],
['Random sampling','Sortear o próximo token de acordo com as probabilidades.','m1-geracao'],
['RNN','Rede neural recorrente, que lê o texto em sequência e tende a perder o contexto distante.','m1-antes'],
['Self-attention','Mecanismo que mede a importância de cada palavra para todas as outras da frase.','m1-atencao'],
['Temperature','Controle que concentra ou espalha as probabilidades antes do sorteio.','m1-geracao'],
['Token','Unidade de texto que o modelo processa: uma palavra ou parte dela.','m1-embeddings'],
['Tokenização','Dividir o texto em tokens e converter cada um em número.','m1-embeddings'],
['Top-k','Limitar o sorteio aos k tokens mais prováveis.','m1-geracao'],
['Top-p','Limitar o sorteio ao menor grupo de tokens cuja probabilidade soma p.','m1-geracao'],
['Transformer','Arquitetura de 2017 baseada em atenção, que processa as palavras em paralelo.','m1-antes'],
['Zero-shot','Prompt só com a instrução e o dado, sem exemplos.','m1-prompt']]});

// 1. Prompt, inferência e completion
{const c=$('#c-fluxo'),svg=$('svg',c),cam=[3,5,5,3],pt=cam.map((n,x)=>Array.from({length:n},(_,i)=>[15+x*40,45+(i-(n-1)/2)*18]));
svg.innerHTML=pt.slice(1).flatMap((l,x)=>l.flatMap(b=>pt[x].map(a=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`))).join('')+pt.flatMap((l,x)=>l.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" style="animation-delay:${x*.2}s"/>`)).join('');
$('#prom').innerHTML='Explique o que é a chuva para uma criança.'.split(' ').map(w=>tk(w,0)).join('');
const W='A chuva é água que subiu para o céu, virou nuvem e agora está voltando para casa.'.split(' ');let t,feito=false;
const vai=()=>{clearInterval(t);let n=0;$('.motor',c).classList.add('on');t=setInterval(()=>{$('#compl').innerHTML=W.slice(0,++n).map((w,i)=>tk(w,i)).join('');if(n>=W.length){clearInterval(t);$('.motor',c).classList.remove('on')}},190)};
$('#compl').innerHTML=W.map((w,i)=>tk(w,i)).join('');
$('button',c).addEventListener('click',vai);aoVer(c,v=>{if(v&&!feito&&!calmo){feito=true;vai()}})}

// 2. Fine-tuning: estante
{const c=$('#c-ft'),L=['História','Moqueca','Física','Direito','Feijoada','Esportes','Poesia','Acarajé','Economia','Biologia','Pão de queijo','Geografia','Música','Tacacá','Astronomia','Cinema','Vatapá','Medicina'],cul=[1,4,7,10,13,16],H=[78,66,90,72,84,95,70,80,88,68,92,76,85,70,94,74,82,90];
const e=$('.estante',c);e.innerHTML=L.map((n,i)=>`<div class="livro ${cul.includes(i)?'cul':i>9?'some':''}" style="--h:${H[i]}%;--c:${CORES[(i*2)%5]}">${n}</div>`).join('');
const R=['“É uma comida típica brasileira feita com feijão.” Correto, mas genérico.','“É um bolinho de feijão-fradinho frito em azeite de dendê, servido com vatapá, caruru e camarão seco. É um símbolo da Bahia.” Preciso, com o vocabulário da área.'];
const f=v=>{e.classList.toggle('afinado',!!v);$('#ft-r').textContent=R[v]};escolha($('[role=group]',c),f);f(0)}

// 3. Aplicações
{const c=$('#c-apl'),ent=(w,t,k)=>`<span class="ent" style="--c:${k}">${w}<small>${t}</small></span>`;
const T=[['Entidades','Na segunda-feira, Ana Souza abriu em Recife a nova sede da Editora Aurora.',['Na ',ent('segunda-feira','data','var(--sol)'),', ',ent('Ana Souza','pessoa','var(--rosa)'),' abriu em ',ent('Recife','lugar','var(--menta)'),' a nova sede da ',ent('Editora Aurora','organização','var(--ceu)'),'.']],
['Redação','Escreva a abertura de uma redação sobre leitura.','Ler é viajar sem sair do lugar. A cada página, conhecemos pessoas, épocas e ideias que mudam nosso jeito de ver o mundo.'],
['Resumo','Bia: a reunião mudou para quinta.\nLeo: mesmo horário?\nBia: não, às 15h. Leve o relatório.','A reunião passou para quinta, às 15h. Leo deve levar o relatório.'],
['Tradução','The model predicts the next word.','O modelo prevê a próxima palavra.'],
['Código','Em Python, crie uma função que some dois números.','def somar(a, b):\n    return a + b']];
const g=$('.botoes',c);g.innerHTML=T.map((t,i)=>`<button data-v="${i}" aria-pressed="${!i}">${t[0]}</button>`).join('');let t;
const f=(i,anima=true)=>{clearInterval(t);$('.in',c).textContent=T[i][1];const o=$('.out',c),p=Array.isArray(T[i][2])?T[i][2]:T[i][2].split(/(?<=\s)/),html=Array.isArray(T[i][2]);
o.style.whiteSpace=i===4?'pre-wrap':'';o.style.fontFamily=i===4?'ui-monospace,monospace':'';let n=0;const m=()=>{const s=p.slice(0,n).join('');html?o.innerHTML=s:o.textContent=s};
if(calmo||!anima){n=p.length;return m()}o.textContent='';t=setInterval(()=>{n++;m();if(n>=p.length)clearInterval(t)},html?170:90)};
escolha(g,f);f(0,false)}

// 4. RNN x Transformer e ambiguidade
{const c=$('#c-rnn'),W='O livro que comprei ontem na feira perto de casa é ótimo'.split(' '),u=W.length-1,a=$('.a',c),b=$('.b',c),svg=$('svg',c);
a.innerHTML=b.innerHTML=W.map(w=>tk(w)).join('');const A=$$('.tk',a),B=$$('.tk',b);let n=u,t,feito=false;
const des=()=>{A.forEach((e,i)=>{e.style.background=i<=n?'var(--rosa)':'';e.style.opacity=i<=n?Math.max(.18,.8**(n-i)):.35});
B.forEach((e,i)=>e.style.background=n<0?'':i===1||i===u?'var(--coral)':'var(--ceu)');arcos(svg,n<0?[]:[{de:B[u],para:B[1],peso:.32}])};
const vai=()=>{clearInterval(t);n=-1;des();t=setInterval(()=>{n++;des();if(n>=u)clearInterval(t)},480)};
$('button',c).addEventListener('click',vai);aoMedir(c,des);aoVer(c,v=>{if(v&&!feito&&!calmo){feito=true;vai()}});

const d=$('#c-amb'),p=$('.tks',d);p.innerHTML='O professor ensinou os alunos com o livro'.split(' ').map(w=>tk(w)).join('');const P=$$('.tk',p);let v=0;
const X=['“Com o livro” se liga a “ensinou”: o livro foi o material usado na aula.','“Com o livro” se liga a “alunos”: a aula foi para os alunos que estavam com o livro.'];
const g=()=>{const al=v?4:2;P.forEach((e,i)=>e.style.background=i>=5?'var(--sol)':i===al?'var(--coral)':'var(--nevoa)');arcos($('svg',d),[{de:P[7],para:P[al],peso:.35}]);$('#amb-t').textContent=X[v]};
escolha($('[role=group]',d),x=>{v=x;g()});aoMedir(d,g)}

// 5. Atenção
{const c=$('#c-at'),F=[{w:'Maria sentou no banco da praça para descansar'.split(' '),s:3,
h:[{3:{1:5,5:6,7:3},1:{3:6,7:3},5:{3:6},7:{1:5,3:4},0:{1:3},2:{3:5},4:{5:5},6:{7:5}},{1:{0:8},7:{0:8,1:3},0:{1:7,7:4},3:{1:7},5:{3:7},2:{3:5},4:{5:5},6:{7:5}},null]},
{w:'Maria foi ao banco sacar dinheiro para viajar'.split(' '),s:3,
h:[{3:{4:5,5:7},4:{5:7,3:4},5:{4:6,3:5},7:{5:6,1:2},1:{3:5},0:{1:3},2:{3:5},6:{7:5}},{1:{0:8},4:{0:8,1:3},7:{0:8,4:2},0:{1:6,4:4,7:3},3:{1:7},5:{4:7},2:{3:5},6:{7:5}},null]}];
let f=0,h=0,s=3;const p=$('.at .tks',c),svg=$('svg',c);
const pesos=()=>{const n=F[f].w.length,m=F[f].h[h],r=Array.from({length:n},(_,i)=>i===s?1:m?(m[s]?.[i]||0)+.3:4/(Math.abs(i-s)**2)+.1),t=r.reduce((a,b)=>a+b);return r.map(x=>x/t)};
const des=()=>{const P=pesos(),B=$$('button',p);B.forEach((b,i)=>{b.classList.toggle('eu',i===s);b.setAttribute('aria-pressed',i===s);b.style.fontWeight=i===s?800:Math.round(300+Math.min(1,P[i]*2)*600);b.style.background=i===s?'':`color-mix(in srgb,var(--coral) ${Math.round(Math.min(1,P[i]*1.9)*90)}%,var(--nevoa))`});
arcos(svg,P.map((x,i)=>({de:B[s],para:B[i],peso:x,i})).filter(l=>l.i!==s&&l.peso>.05));
const o=P.map((x,i)=>[x,i]).filter(x=>x[1]!==s).sort((a,b)=>b[0]-a[0]).slice(0,2),w=F[f].w;
$('#at-t').innerHTML=`<strong>“${w[s]}”</strong> olha principalmente para “${w[o[0][1]]}” (${pct(o[0][0])}) e “${w[o[1][1]]}” (${pct(o[1][0])}).`+(s===3&&h===0?(f?' Com dinheiro por perto, é a instituição financeira.':' Com praça e sentar por perto, é o assento.'):'')};
const monta=()=>{p.innerHTML=F[f].w.map((w,i)=>`<button class="tk" data-i="${i}">${w}</button>`).join('');des()};
p.addEventListener('click',e=>{const b=e.target.closest('button');if(b){s=+b.dataset.i;des()}});
escolha($('#at-f'),v=>{f=v;s=3;monta()});escolha($('#at-h'),v=>{h=v;des()});monta();aoMedir(c,des)}

// 6. Embeddings
{const c=$('#c-emb'),m=$('.mapa2',c),G=[['gato',20,18,0],['cachorro',34,27,0],['cavalo',17,36,0],['rei',72,14,1],['rainha',84,24,1],['príncipe',68,30,1],['pão',26,68,2],['queijo',41,76,2],['café',21,85,2],['carro',75,63,4],['ônibus',86,73,4],['bicicleta',70,82,4]];
$('.vet').innerHTML='<i></i>'.repeat(24);
m.insertAdjacentHTML('beforeend',G.map((g,i)=>`<button data-i="${i}" style="left:${g[1]}%;top:${g[2]}%;--c:${CORES[g[3]]}">${g[0]}</button>`).join(''));
const f=i=>{const a=G[i],v=G.map((g,j)=>[Math.hypot(g[1]-a[1],(g[2]-a[2])*.82),j]).filter(x=>x[1]!==i).sort((x,y)=>x[0]-y[0]).slice(0,2).map(x=>G[x[1]]);
$('svg',m).innerHTML=v.map(b=>`<line x1="${a[1]}" y1="${a[2]}" x2="${b[1]}" y2="${b[2]}"/>`).join('');$$('button',m).forEach((b,j)=>{b.classList.toggle('eu',i===j);b.setAttribute('aria-pressed',i===j)});
$('#emb-t').textContent=`“${a[0]}” fica perto de “${v[0][0]}” e “${v[1][0]}”.`;
$$('.vet i').forEach((e,k)=>e.style.opacity=.08+.9*Math.abs(Math.sin(k*1.7+a[3]*2.3+a[1]*.012+a[2]*.009)))};
m.addEventListener('click',e=>{const b=e.target.closest('button');if(b)f(+b.dataset.i)});f(3)}

// 7. Arquitetura: tradução passo a passo
{const c=$('#c-arq'),E=[['Tokenização','A frase é dividida em tokens, com o mesmo tokenizador usado no treinamento.'],['Embedding','Cada número vira um vetor, somado à informação de posição.'],['Encoder','As camadas de atenção e feed-forward geram uma representação profunda da frase.'],['Início do decoder','Um token de início dispara a geração, guiada pela representação do encoder.'],['Geração iterativa','Cada token previsto volta ao decoder para prever o próximo, até sair o token de fim.'],['Detokenização','Os tokens gerados voltam a ser texto.']];
const fr=[['J’',214],['aime',893],['l’',57],['apprentissage',4021],['automatique',1788]],pt=[['Eu',.88],['amo',.79],['aprendizado',.84],['de',.93],['máquina',.96],['&lt;fim&gt;',.97]];
const ol=$('.etapas',c);ol.innerHTML=E.map((e,i)=>`<li><button data-i="${i}"><strong>${e[0]}</strong>${e[1]}</button></li>`).join('');
let n=0,g=0,toca=false,feito=false,t;const bp=$('.play',c);
const des=()=>{$$('button',ol).forEach((b,i)=>i===n?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
$$('.bl',c).forEach(b=>b.classList.toggle('on',b.dataset.e.split(' ').includes(''+n)));
$('#arq-n').textContent=E[n][0];$('#tk-fr').innerHTML=fr.map((x,i)=>tk(`${x[0]} <small>${x[1]}</small>`,i)).join('');
const q=n<3?0:n===3?0:n===4?g:6;$('#tk-pt').innerHTML=n<3?'':tk('&lt;início&gt;',4)+pt.slice(0,q).map((x,i)=>tk(x[0],i)).join('');
$('#arq-p').innerHTML=n===3?`Próximo token mais provável: <b>Eu</b>, ${pct(.88)}`:n===4&&g?`Token escolhido: <b>${pt[g-1][0]}</b>, ${pct(pt[g-1][1])}`:'A saída indica quais tokens são os mais prováveis.';
$('#arq-f').textContent=n===5?'Eu amo aprendizado de máquina':''};
const para=()=>{toca=false;clearTimeout(t);bp.textContent=n===5?'Rever':'Assistir'};
const av=()=>{if(n===4&&g<6)g++;else if(n<5){n++;g=n===4?1:0}des();if(n===5)para();else if(toca)t=setTimeout(av,n===4?850:2300)};
const ir=i=>{para();n=i;g=i===4?6:0;des();para()};
ol.addEventListener('click',e=>{const b=e.target.closest('button');if(b)ir(+b.dataset.i)});
bp.addEventListener('click',()=>{if(toca)return para();const dg=$('.diag',c);if(feito&&dg.getBoundingClientRect().top>innerHeight*.5)dg.scrollIntoView({behavior:calmo?'auto':'smooth'});if(n===5){n=0;g=0;des()}toca=true;bp.textContent='Pausar';clearTimeout(t);t=setTimeout(av,1200)});
$('.ant',c).addEventListener('click',()=>ir(Math.max(0,n-1)));$('.seg',c).addEventListener('click',()=>ir(Math.min(5,n+1)));
des();aoVer($('.diag',c),v=>{if(v&&!feito&&!calmo){feito=true;if(!toca&&n===0)bp.click()}});new IntersectionObserver(e=>{if(!e.at(-1).isIntersecting&&toca)para()}).observe(c)}

// 8. Zero, one e few-shot
{const c=$('#c-shot'),X=[['Adorei o filme, vou ver de novo.','positiva'],['A cadeira quebrou no primeiro dia.','negativa'],['Atendimento rápido e gentil.','positiva']];
const P=['“O roteiro foi escrito por uma equipe de…” Continuou o texto e não classificou.','“Negativa, porque o roteiro…” Acertou, mas fugiu do formato.','“negativa” Acertou e seguiu o formato.'],T=[31,49,85];
const f=v=>{const k=v===3?2:v;$('.jan',c).innerHTML='<div class="sol"><strong>Instrução</strong><br>Classifique a avaliação como positiva ou negativa.</div>'+X.slice(0,v).map((x,i)=>`<div class="ex" style="animation-delay:${i*.12}s;animation-fill-mode:backwards">Avaliação: ${x[0]}<br>Sentimento: <strong>${x[1]}</strong></div>`).join('')+'<div class="lilas">Avaliação: O roteiro não me convenceu.<br>Sentimento:</div>';
$('#shot-m').textContent=`Janela de contexto: ${T[k]} de 100 tokens ocupados`;$('.med i',c).style.width=T[k]+'%';$('#s-p').textContent=P[k];$('#s-g').textContent=k?'“negativa” Já acertava sem exemplos.':'“negativa” Acertou só com a instrução.'};
escolha($('[role=group]',c),f);f(0)}

// 9. Laboratório de geração (contas reais sobre notas ilustrativas)
{const W=[['manteiga',4],['queijo',3.4],['ovo',2.6],['requeijão',2.4],['geleia',2.2],['presunto',2],['mel',1.5],['atum',.6],['saudade',-.6],['parafuso',-1.8]];
let met=1,eleita=-1,cont=null;const T=$('#g-t'),K=$('#g-k'),Q=$('#g-p'),n1=x=>(+x).toLocaleString('pt-BR');
const dist=()=>{if(!met)return W.map((_,i)=>i?0:1);let p=W.map(w=>Math.exp(w[1]/T.value));let s=p.reduce((a,b)=>a+b);p=p.map((x,i)=>i<K.value?x/s:0);s=p.reduce((a,b)=>a+b);p=p.map(x=>x/s);
let ac=0;p=p.map(x=>{const fica=ac<Q.value-1e-9;ac+=x;return fica?x:0});s=p.reduce((a,b)=>a+b);return p.map(x=>x/s)};
$('#g-b').innerHTML=W.map(w=>`<div class="bar"><span>${w[0]}</span><div><i></i><b></b></div><span></span></div>`).join('');
const des=()=>{const p=dist();$$('#g-b .bar').forEach((b,i)=>{b.classList.toggle('fora',!p[i]);b.classList.toggle('eleita',i===eleita);$('i',b).style.width=p[i]*100+'%';b.lastElementChild.textContent=p[i]&&p[i]<.01?'<1%':pct(p[i]);$('b',b).textContent=cont?cont[i]+'×':''});
$('#o-t').textContent=n1(T.value);$('#o-k').textContent=K.value;$('#o-p').textContent=n1(Q.value);[T,K,Q].forEach(e=>e.disabled=!met);
$('#g-w').textContent=eleita<0?'…':W[eleita][0];$('#g-w').style.setProperty('--c',eleita<0?'var(--nevoa)':'var(--coral)')};
const sorteia=p=>{let r=Math.random();for(let i=0;i<p.length;i++)if((r-=p[i])<0)return i;return p.findLastIndex(x=>x>0)};
const muda=()=>{eleita=-1;cont=null;const q=dist().filter(x=>x).length;$('#g-s').textContent=met?(q===1?'Só uma palavra passa pelos filtros: o resultado será sempre o mesmo.':`${q} palavras disputam o sorteio.`):'No greedy, a mais provável sempre vence.';des()};
const solta=()=>$$('#g-pre button').forEach(b=>b.setAttribute('aria-pressed',false));
const PR=[[.3,3,.8],[1,6,.9],[1.8,10,1]];
escolha($('#g-pre'),v=>{[T.value,K.value,Q.value]=PR[v];met=1;$$('#g-met button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==='1'));muda()});
escolha($('#g-met'),v=>{met=v;solta();muda()});[T,K,Q].forEach(e=>e.addEventListener('input',()=>{solta();muda()}));
let t;$('#g-1').addEventListener('click',()=>{clearInterval(t);cont=null;const fim=()=>{eleita=sorteia(dist());des();$('#g-s').textContent=`Escolhida: ${W[eleita][0]}.`};if(calmo||!met)return fim();
const viv=dist().map((x,i)=>x?i:-1).filter(i=>i>=0);let k=0;t=setInterval(()=>{if(++k>8){clearInterval(t);return fim()}eleita=viv[k%viv.length];des()},80)});
$('#g-50').addEventListener('click',()=>{clearInterval(t);const p=dist();cont=W.map(()=>0);for(let i=0;i<50;i++)cont[sorteia(p)]++;eleita=cont.indexOf(Math.max(...cont));des();$('#g-s').textContent=`Em 50 escolhas, saíram ${cont.filter(x=>x).length} palavras diferentes. A mais frequente foi ${W[eleita][0]}, ${cont[eleita]} vezes.`});
$$('#g-pre button')[1].click();

const R='Pão quentinho com manteiga combina com café passado na hora. Uma fruta completa o prato e deixa a manhã mais leve.'.split(' '),mx=$('#mx'),d=()=>{const n=+mx.value;$('#mx-o').innerHTML=R.map((w,i)=>tk(w,i,i<n?'':'cort')).join('');$('#o-mx').textContent=n+' tokens';$('#mx-t').textContent=n<R.length?'A resposta foi interrompida pelo limite, mesmo com a ideia pela metade.':`O modelo terminou sozinho em ${R.length} tokens. (Aqui, cada palavra conta como um token.)`};mx.addEventListener('input',d);d()}

// 10. Ciclo de vida do projeto. Cada quadro: [etapa, desempenho, técnicas usadas, texto]
{const c=$('#c-ciclo'),li=$$('.trilha li',c),bp=$('.play',c);
const Q=[[[0,0,0,'<strong>Uma tarefa, bem definida.</strong> O modelo só precisa resumir chamados de atendimento. Fica claro o que medir.'],[1,0,0,'<strong>Modelo base já treinado.</strong> Não é preciso começar do zero.'],[2,0,1,'<strong>Primeira tentativa: engenharia de prompt.</strong> Boas instruções e alguns exemplos.'],[3,64,1,'<strong>Ainda abaixo da meta.</strong> O projeto volta para a adaptação.'],[2,64,2,'<strong>Segunda rodada: fine-tuning.</strong> O modelo treina com chamados e bons resumos.'],[3,79,2,'<strong>Melhorou, mas falta um pouco.</strong> Mais uma volta.'],[2,79,3,'<strong>Terceira rodada: RLHF.</strong> Pessoas avaliam as respostas e orientam o ajuste.'],[3,91,3,'<strong>Meta atingida.</strong> O modelo pode seguir para a implantação.'],[4,91,3,'<strong>Pronto para uso.</strong> O modelo é otimizado e integrado à aplicação.']],
[[0,0,0,'<strong>Muitas tarefas ao mesmo tempo.</strong> Resumir, traduzir, responder e programar. Fica difícil saber o que priorizar.'],[1,0,0,'<strong>Precisa de um modelo maior.</strong> Várias capacidades pedem mais recursos computacionais.'],[2,0,1,'<strong>Primeira tentativa: engenharia de prompt.</strong> Cada tarefa pede um prompt diferente.'],[3,41,1,'<strong>Longe da meta.</strong> O projeto volta para a adaptação.'],[2,41,2,'<strong>Segunda rodada: fine-tuning.</strong> São necessários exemplos de todas as tarefas.'],[3,55,2,'<strong>Avanço pequeno.</strong> Mais uma volta.'],[2,55,3,'<strong>Terceira rodada: RLHF.</strong> Há muito mais respostas para avaliar.'],[3,66,3,'<strong>Tempo gasto, meta não atingida.</strong>'],[0,66,3,'<strong>De volta ao começo.</strong> A saída é reduzir o escopo e focar no que mais importa.']]];
let v=0,n=0,toca=false,feito=false,t;
const des=()=>{const [e,p,k,x]=Q[v][n],max=Math.max(...Q[v].slice(0,n+1).map(q=>q[0]));
li.forEach((l,i)=>{l.classList.toggle('on',i===e);l.classList.toggle('foi',i!==e&&i<=max);i===e?l.setAttribute('aria-current','step'):l.removeAttribute('aria-current')});
$('#ci-t').innerHTML=x;$('#ci-n').textContent=p?p+'%':'ainda não avaliado';const b=$('.nivel i',c);b.style.width=p+'%';b.classList.toggle('ok',p>=85);
$$('.tec .tk',c).forEach((s,i)=>s.classList.toggle('on',i<k));
const volta=n>0&&e<Q[v][n-1][0];arcos($('.arcos',c),volta?[{de:li[Q[v][n-1][0]],para:li[e],peso:.4}]:[])};
const para=()=>{toca=false;clearTimeout(t);bp.textContent=n===8?'Rever':'Assistir'};
const av=()=>{n++;des();if(n===8)para();else t=setTimeout(av,2600)};
const vai=()=>{if(n===8){n=0;des()}toca=true;bp.textContent='Pausar';clearTimeout(t);t=setTimeout(av,1800)};
bp.addEventListener('click',()=>toca?para():vai());
$('.ant',c).addEventListener('click',()=>{n=Math.max(0,n-1);para();des()});$('.seg',c).addEventListener('click',()=>{n=Math.min(8,n+1);para();des()});
escolha($('[role=group]',c),x=>{v=x;n=0;des();calmo?para():vai()});
aoMedir(c,des);des();aoVer(c,x=>{if(x&&!feito&&!calmo){feito=true;if(!toca&&!n)vai()}});
new IntersectionObserver(e=>{if(!e.at(-1).isIntersecting&&toca)para()}).observe(c)}
