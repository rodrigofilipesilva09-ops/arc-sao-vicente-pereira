/* =====================================================================
   app.js  –  LÓGICA E PÁGINAS DO SITE
   Estrutura: 1) funções auxiliares  2) páginas (objeto P)  3) navegação
   Os dados estão em dados.js e as imagens em imagens.js.
   ===================================================================== */

/* ---------- 1. FUNÇÕES AUXILIARES ---------- */
/* Formata uma data AAAA-MM-DD em português */
const fmt=d=>new Date(d+"T12:00:00").toLocaleDateString("pt-PT",{day:"numeric",month:"long",year:"numeric"});
/* Caixa para conteúdo ainda não disponível */
const vazio=t=>`<div class="empty">${t}</div>`;
/* Cartão de um jogo (página inicial e página Sénior) */
const jogoCard=j=>`<div class="card"><span class="pill ${j.est==="Terminado"?"ok":""}">${j.est}</span> <span class="pill">${j.comp}</span><h3 style="margin-top:10px">${j.casa} <span class="mu">vs</span> ${j.fora}</h3><div class="score">${j.res||"–"}</div><div class="mu">${fmt(j.data)}${j.hora?" · "+j.hora:""}${j.nota?" · "+j.nota:""}<br>${j.loc||"Local por confirmar"}</div></div>`;
/* Jogos da equipa sénior, último jogo terminado e próximo jogo */
const sen=()=>JOGOS.filter(j=>j.eq===SENIOR).sort((a,b)=>a.data<b.data?-1:1);
const ultimo=()=>sen().filter(j=>j.est==="Terminado").pop();
const proximo=()=>sen().find(j=>j.est==="Por realizar");
/* Ligações às redes sociais */
const SOCIAL=`<a class="btn alt" href="https://www.facebook.com/ARCSVICENTE/" target="_blank" rel="noopener">Facebook</a> <a class="btn alt" href="https://www.instagram.com/arcsvpereira/" target="_blank" rel="noopener">Instagram</a> <a class="btn alt" href="https://www.zerozero.pt/equipa/s-vicente-pereira/10978" target="_blank" rel="noopener">Zerozero</a>`;
/* Cartões das equipas principais */
const eqCards=()=>EQUIPAS.map(e=>`<div class="card"><div class="ph">Fotografia da equipa por adicionar</div><h3 style="margin-top:12px">${e.nome}</h3><p class="mu">${e.info}</p></div>`).join("");
/* Tabela classificativa de uma competição (destaca o São Vicente Pereira) */
const tabela=c=>{const R=CL[c];if(!R)return vazio("Sem classificação confirmada.");return `<h3 style="margin:18px 0 8px">${c}</h3><div class="wrap"><table><thead><tr><th>Pos.</th><th>Clube</th><th>J</th><th>V</th><th>E</th><th>D</th><th>GM</th><th>GS</th><th>Pts</th></tr></thead><tbody>${R.map(r=>`<tr${/Vicente/.test(r[1])?' style="background:var(--bg);font-weight:700"':''}>${r.map((x,i)=>`<td>${i===8?'<b>'+x+'</b>':x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`};
/* Tabela de jogos de um escalão */
const jogosTab=eq=>`<div class="wrap"><table><thead><tr><th>Data</th><th>Jornada</th><th>Jogo</th><th>Resultado</th></tr></thead><tbody>${JOGOS.filter(j=>j.eq===eq).sort((a,b)=>a.data<b.data?1:-1).map(j=>`<tr><td>${fmt(j.data)}</td><td>${(j.nota||"").replace("Jornada ","J")}</td><td>${j.casa} – ${j.fora}</td><td><b>${j.res||"–"}</b></td></tr>`).join("")}</tbody></table></div>`;
/* Competição de cada escalão e posição atual dos seniores */
const ESCC={sub19:["Sub-19","Campeonato Distrital 1.ª Divisão Sub-19"],sub17:["Sub-17","Campeonato Distrital de Honra Sub-17"],sub15:["Sub-15","Campeonato Distrital 1.ª Divisão Sub-15"],sub13:["Sub-13","Campeonato Distrital Sub-13 Futebol de 9"]};
const posSen=()=>(CL["Campeonato SABSEG 2026/27"]||[]).find(r=>/Vicente/.test(r[1]));
/* Plantel: nomes, cartões dos escalões e página de cada escalão */
const nomes=l=>`<div class="grid">${l.map(n=>`<div class="card" style="padding:12px 16px"><b>${n}</b></div>`).join("")}</div>`;
const plantel=()=>`<p class="mu">${SEN.length} atletas de Seniores e Sub-23, segundo a ficha do clube na FPF. Posições, números e fotografias por adicionar.</p>`+nomes(SEN);
const escCards=()=>`<div class="grid">${ESC.map(e=>`<a class="card" href="#formacao-${e.id}" style="text-decoration:none"><span class="tag">${e.idade}</span><h3>${e.nome}</h3><p class="mu">${e.j.length} atletas</p></a>`).join("")}</div>`;
const escPage=e=>`<p><a href="#formacao">← Formação</a></p><h2 class="sec">${e.nome} (${e.idade})</h2><div class="grid"><div class="card"><div class="ph">Fotografia da equipa por adicionar</div></div><div class="card"><h3>Competição</h3><p>${ESCC[e.id]?ESCC[e.id][1]:"Por confirmar."}</p><h3>Treinadores</h3><p class="mu">Por confirmar.</p></div></div><h2 class="sec">Plantel</h2><p class="mu">${e.j.length} atletas inscritos, segundo a FPF. Apenas nomes: fotografias só com autorização dos encarregados de educação.</p>${nomes(e.j)}<h2 class="sec">Jogos e classificação</h2>${ESCC[e.id]?jogosTab(ESCC[e.id][0])+tabela(ESCC[e.id][1]):vazio("Sem jogos nem classificação confirmados para este escalão.")}<h2 class="sec">Notícias</h2>${vazio("Sem notícias deste escalão.")}`;
/* Cartão de notícia */
const newsCard=n=>`<article class="card"><div class="ph" style="aspect-ratio:16/6">Fotografia por adicionar</div><h3 style="margin-top:12px">${n.t}</h3><div class="mu">${fmt(n.d)}</div><p>${n.c}</p></article>`;
/* Grelha de fotografias da galeria */
const galGrid=ids=>`<div class="grid">${ids.map(k=>`<figure class="card" style="padding:0;margin:0;overflow:hidden"><img src="${IMG[k]}" alt="${CAP[k]}" loading="lazy" style="width:100%;aspect-ratio:4/3;object-fit:cover;display:block"><figcaption class="mu" style="padding:10px 14px">${CAP[k]}</figcaption></figure>`).join("")}</div>`;

/* ---------- 2. PÁGINAS ----------
   Cada chave de P é uma página: devolve o HTML que aparece no site. */
const P={

  /* --- Página inicial --- */
inicio:()=>`<section class="hero"><img class="herologo" src="${IMG.emb}" alt=""><span class="tag">#SomosSãoVicente</span><h1>A.R.C. São Vicente Pereira</h1><p><b>Mais que um clube, uma terra.</b> ${CLUB.nome}, desde 1976. Casa no ${CLUB.campo}, em São Vicente de Pereira Jusã.</p><p><a class="btn" href="#senior">Equipa sénior</a> <a class="btn alt" href="#jogos">Jogos e resultados</a></p></section>
<h2 class="sec">Sénior</h2><div class="grid">${ultimo()?`<div><span class="tag">Último resultado</span>${jogoCard(ultimo())}</div>`:""}${proximo()?`<div><span class="tag">Próximo jogo</span>${jogoCard(proximo())}</div>`:""}${posSen()?`<div><span class="tag">Classificação</span><div class="card"><div class="score">${posSen()[0]}.º</div><div class="mu">${posSen()[8]} pontos · ${posSen()[2]} jogos<br>Campeonato SABSEG 2026/27</div><p><a href="#classificacoes">Ver tabelas</a></p></div></div>`:""}</div>
<h2 class="sec">Equipas</h2><div class="grid">${eqCards()}</div><h2 class="sec">Formação</h2>${escCards()}
<h2 class="sec">Notícias</h2><div class="grid">${NOTICIAS.map(newsCard).join("")}</div>
<h2 class="sec">Instalações</h2>${galGrid(["gym1","bal3","sala"])}<p><a class="btn alt" href="#galeria">Ver galeria</a></p><h2 class="sec">Redes sociais</h2><p>${SOCIAL}</p>`,

  /* --- O Clube --- */
clube:()=>`<h2 class="sec">O Clube</h2><div class="grid"><div class="card"><h3>Ficha</h3><dl><dt>Nome</dt><dd>${CLUB.nome}</dd><dt>Fundação</dt><dd>${CLUB.fund}</dd><dt>Alcunha</dt><dd>${CLUB.alc}</dd><dt>Associação</dt><dd>${CLUB.assoc}</dd><dt>N.º FPF</dt><dd>${CLUB.fpf}</dd><dt>Presidente</dt><dd>${CLUB.pres}</dd></dl></div><div class="card"><h3>${CLUB.campo}</h3><p class="mu">Casa do clube, com capacidade de ${CLUB.lot}.</p><p>${CLUB.morada}</p></div></div>
<h2 class="sec">História, valores e identidade</h2>${vazio("A história detalhada, os valores e as cores oficiais ainda não foram confirmados em fontes públicas. Este espaço aguarda o texto e o emblema fornecidos pelo clube.")}`,

  /* --- Futebol Sénior --- */
senior:()=>`<h2 class="sec">Futebol Sénior</h2><div class="grid"><div class="card"><h3>Competição</h3><p>${COMP.sen}</p><p class="mu">AF Aveiro</p></div><div class="card"><h3>Treinador e equipa técnica</h3><p><b>Bruno Marques Carvalho</b>, treinador principal.</p><p class="mu">Treinador adjunto: Pedro Francisco Fonseca Oliveira. Delegado: Bruno Filipe Pereira Costa. Massagista: Bruna Gomes Silva. Fonte: relatório do jogo Fiães SC–São Vicente Pereira, de 22 de novembro.</p></div></div>
<h2 class="sec">Plantel</h2>${plantel()}
<h2 class="sec">Jogos</h2><div class="grid">${sen().reverse().map(jogoCard).join("")}</div>
<h2 class="sec">Classificação e estatísticas</h2>${tabela("Campeonato SABSEG 2026/27")}<h2 class="sec">Sub-23</h2>${jogosTab("Sub-23")}${tabela("Taça Esperanças Sub-23")}${tabela("Campeonato Distrital 2.ª Divisão (Sub-23)")}`,

  /* --- Formação --- */
formacao:()=>`<h2 class="sec">Formação</h2><div class="card" style="margin-bottom:16px"><span class="tag">Academia</span><h3>Academia de Futebol «Os Corvos»</h3><p class="mu">A formação do clube funciona sob esta designação. Contacto: <a href="mailto:formacao.svp@gmail.com">formacao.svp@gmail.com</a></p></div><p class="mu">Sete escalões, do Sub-19 ao Sub-6, segundo a ficha do clube na FPF.</p>${escCards()}`,

  /* --- Jogos e resultados --- */
jogos:()=>`<h2 class="sec">Jogos e resultados</h2><p class="mu">Escolhe uma equipa e uma competição, ou vê tudo por ordem.</p><div class="filters"><select id="fe" aria-label="Equipa"><option value="">Todas as equipas</option>${["Seniores","Sub-23","Sub-19","Sub-17","Sub-15","Sub-13"].map(x=>`<option>${x}</option>`).join("")}</select><select id="fc" aria-label="Competição"></select><select id="fo" aria-label="Ordem"><option value="a">Do primeiro ao último jogo</option><option value="d">Mais recentes primeiro</option></select></div><div id="tj"></div>`,

  /* --- Classificações --- */
classificacoes:()=>`<h2 class="sec">Classificações</h2><div class="filters"><select id="cs">${Object.keys(CL).map(c=>`<option>${c}</option>`).join("")}</select></div><div id="ct"></div><p class="mu">Classificações atuais fornecidas pelo clube, segundo a FPF.</p>`,

  /* --- Notícias --- */
noticias:()=>`<h2 class="sec">Notícias</h2><div class="grid">${NOTICIAS.map(newsCard).join("")}</div>`,

  /* --- Galeria --- */
galeria:()=>`<h2 class="sec">Galeria</h2><p class="mu">Fotografias fornecidas pelo clube. As categorias Equipa sénior, Formação, Jogos, Treinos e Eventos aguardam imagens autorizadas, com cuidado especial nos menores.</p><h2 class="sec">Instalações</h2>${galGrid(["gym1","gym2","gym3","adm1","adm2","sala","trein","bal3","bal4","bal6","bal7"])}${GAL.filter(g=>g!=="Instalações").map(g=>`<h2 class="sec">${g}</h2>${vazio("Sem fotografias por agora.")}`).join("")}`,

  /* --- Contactos --- */
contactos:()=>`<h2 class="sec">Contactos</h2><div class="grid"><div class="card"><h3>Clube</h3><p>${CLUB.morada}</p><p>Formação: <a href="mailto:formacao.svp@gmail.com">formacao.svp@gmail.com</a><br>E-mail: <a href="mailto:${CLUB.email}">${CLUB.email}</a><br><span class="mu">Telefone: indisponível</span></p><p><a class="btn alt" href="https://www.openstreetmap.org/search?query=${encodeURIComponent("Rua Parque Desportivo, São Vicente de Pereira Jusã")}" target="_blank" rel="noopener">Ver no mapa</a></p><p>${SOCIAL}</p></div>
<div class="card"><h3>Escreve-nos</h3><label for="n">Nome</label><input id="n"><label for="m">Mensagem</label><textarea id="m" rows="5"></textarea><p><button class="btn" id="env">Enviar por e-mail</button></p><p class="mu" style="font-size:13px">Abre a tua aplicação de e-mail com a mensagem preparada.</p></div></div>`
};

/* ---------- 3. NAVEGAÇÃO ----------
   Mostra a página indicada no endereço (#inicio, #jogos, #formacao-sub19...) */
function render(){
 const r=(location.hash||"#inicio").slice(1);const esc=ESC.find(e=>"formacao-"+e.id===r);const k=esc?"formacao":(P[r]?r:"inicio");
 document.getElementById("app").innerHTML=esc?escPage(esc):P[k]();
 document.getElementById("nav").innerHTML=ROTAS.map(([h,t])=>`<a href="#${h}" class="${h===k?"on":""}">${t}</a>`).join("");
 document.title=(k==="inicio"?"":ROTAS.find(x=>x[0]===k)[1]+" · ")+"A.R.C. São Vicente Pereira";
 window.scrollTo(0,0);
 if(k==="jogos"){const EQS=["Seniores","Sub-23","Sub-19","Sub-17","Sub-15","Sub-13"];
const CO=["Campeonato SABSEG 2026/27","Taça Esperanças Sub-23","Campeonato Distrital 2.ª Divisão (Sub-23)","Campeonato Distrital 1.ª Divisão Sub-19","Campeonato Distrital de Honra Sub-17","Campeonato Distrital 1.ª Divisão Sub-15","Campeonato Distrital Sub-13 Futebol de 9"];const comps=()=>{const e=fe.value,cur=fc.value;const cs=[...new Set(JOGOS.filter(j=>!e||j.eq===e).map(j=>j.comp))].sort((a,b)=>CO.indexOf(a)-CO.indexOf(b));fc.innerHTML='<option value="">Todas as competições</option>'+cs.map(c=>`<option>${c}</option>`).join("");if(cs.includes(cur))fc.value=cur};
const pill=j=>{if(!j.res)return "";const [a,b]=j.res.split("-").map(Number),c=j.casa==="S. Vicente Pereira",g=c?a-b:b-a;return g>0?'<span class="pill ok">V</span>':g<0?'<span class="pill">D</span>':'<span class="pill">E</span>'};
const f=()=>{const e=fe.value,c=fc.value,dir=fo.value==="a"?1:-1;let out="";
EQS.filter(x=>!e||x===e).forEach(eq=>{const L=JOGOS.filter(j=>j.eq===eq&&(!c||j.comp===c));[...new Set(L.map(j=>j.comp))].sort((a,b)=>CO.indexOf(a)-CO.indexOf(b)).forEach(cp=>{const G=L.filter(j=>j.comp===cp).sort((a,b)=>(a.data+a.hora<b.data+b.hora?-1:1)*dir);
out+=`<h2 class="sec" style="font-size:22px">${eq} <span class="mu" style="font-size:15px;text-transform:none">· ${cp}</span></h2><div class="wrap"><table><thead><tr><th>Jornada</th><th>Data</th><th>Hora</th><th>Jogo</th><th>Resultado</th><th></th><th>Local</th></tr></thead><tbody>${G.map(j=>`<tr><td>${(j.nota||"").replace("Jornada ","J")}</td><td>${fmt(j.data)}</td><td>${j.hora||"–"}</td><td>${j.casa} – ${j.fora}</td><td><b>${j.res||"–"}</b><div class="mu" style="font-size:12px">${j.est}</div></td><td>${pill(j)}</td><td class="mu">${j.loc||"–"}</td></tr>`).join("")}</tbody></table></div>`})});
tj.innerHTML=out||vazio("Sem jogos para esta seleção.")};
fe.onchange=()=>{comps();f()};fc.onchange=f;fo.onchange=f;comps();f()}
 if(k==="classificacoes"){const f=()=>{ct.innerHTML=tabela(cs.value)};cs.onchange=f;f()}if(k==="contactos"){env.onclick=()=>{location.href=`mailto:${CLUB.email}?subject=${encodeURIComponent("Contacto via site – "+n.value)}&body=${encodeURIComponent(m.value)}`}}
}

/* Emblema no cabeçalho e arranque do site */
document.getElementById("lg").src=IMG.emb;
addEventListener("hashchange",render);render();
