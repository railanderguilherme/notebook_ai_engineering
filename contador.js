// Contador de acessos (GoatCounter). Painel: https://railanderguilherme.goatcounter.com
const CODIGO_CONTADOR='railanderguilherme';

// Só conta no site publicado: fica desligado sem código e dentro de outras páginas (como no Claude).
if(CODIGO_CONTADOR&&self===top){
  window.goatcounter={no_onload:true};
  let ultimo='';
  const contar=()=>{
    const id=location.hash.slice(1)||'inicio';
    if(id===ultimo||!window.goatcounter.count)return;
    ultimo=id;
    const secao=Site.modulos.flatMap(m=>m.secoes).find(s=>s.id===id);
    window.goatcounter.count({path:'/'+id,title:secao?secao.nome:id});
  };
  const s=document.createElement('script');
  s.src='https://gc.zgo.at/count.v4.js';s.async=true;s.crossOrigin='anonymous';
  s.integrity='sha384-nRw6qfbWyJha9LhsOtSb2YJDyZdKvvCFh0fJYlkquSFjUxp9FVNugbfy8q1jdxI+';
  s.dataset.goatcounter='https://'+CODIGO_CONTADOR+'.goatcounter.com/count';
  s.onload=contar;
  document.body.append(s);
  addEventListener('hashchange',contar);
}
