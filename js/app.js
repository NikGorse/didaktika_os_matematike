// Usmerjanje, napredek, kartice, kviz, razvrščanje in izpiti
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],glavno=$('#glavno');
// tema: dokler ni ročne izbire, sledi napravi
const TEMNO=matchMedia('(prefers-color-scheme:dark)'),kor=document.documentElement;
const tema=t=>{kor.dataset.theme=t;$('#tema').setAttribute('aria-checked',t=='dark');$('meta[name=theme-color]').content=t=='dark'?'#06202a':'#ffffff'};
tema(kor.dataset.theme);
$('#tema').onclick=()=>{const t=kor.dataset.theme=='dark'?'light':'dark';try{localStorage.setItem('dom-tema',t)}catch(e){}tema(t)};
TEMNO.addEventListener('change',e=>{let r='';try{r=localStorage.getItem('dom-tema')}catch(x){}if(!r)tema(e.matches?'dark':'light')});
const KLJUC='dom-2026';let S={k:{},q:{},b:{},i:{},n:[],d:''};
try{S={...S,...JSON.parse(localStorage.getItem(KLJUC)||'{}')}}catch(e){}
const shrani=()=>{try{localStorage.setItem(KLJUC,JSON.stringify(S))}catch(e){}};
const DAN=864e5,danes=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAN)},RAZMIKI=[0,1,3,7,14,30];
const mesaj=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt())>>>0;return h.toString(36)};
const vejica=n=>String(+n.toFixed(2)).replace('.',',');
const mno=(n,a,b,c,d)=>n+' '+([d,a,b,c,c][n%100]||d);
// {a/b} → ulomek (deli pri zadnji poševnici zunaj oklepajev), [[ime|napis]] → slika
const ulomki=s=>s.replace(/\{([^{}]+)\}/g,(m,t)=>{let g=0,k=-1;for(let i=0;i<t.length;i++){if(t[i]=='(')g++;if(t[i]==')')g--;if(t[i]=='/'&&!g&&t[i-1]!='<')k=i}if(k<0)return m;const o=x=>{x=x.trim();if(x[0]!='('||x.at(-1)!=')')return x;let g=0;for(let i=0;i<x.length-1;i++){g+=(x[i]=='(')-(x[i]==')');if(!g)return x}return x.slice(1,-1)};return`<span class="u"><i>${o(t.slice(0,k))}</i><i>${o(t.slice(k+1))}</i></span>`});
const slika=(i,n='')=>{const v=SLIKE[i]();return`<figure${+v.match(/max-width:(\d+)/)[1]>440?' class="sir"':''}>${v}${n?`<figcaption>${n}</figcaption>`:''}</figure>`};
const H=s=>ulomki(s).replace(/\[\[(\w+)(?:\|([^\]]*))?\]\]/g,(m,i,n)=>slika(i,n));
const POG=Object.fromEntries(POGLAVJA.map(p=>[p.id,p]));
const KART=POGLAVJA.flatMap(p=>KARTICE[p.id].map(k=>({p:p.id,v:k[0],o:k[1],h:hash(k[0])}))),VPR=POGLAVJA.flatMap(p=>KVIZ[p.id].map(q=>({p:p.id,q,h:hash(q[0])})));
const napredek=id=>{const k=KART.filter(x=>x.p==id),q=VPR.filter(x=>x.p==id);return Math.round(100*(k.reduce((a,x)=>a+Math.min(3,S.k[x.h]?.[0]||0)/3,0)+q.filter(x=>S.q[x.h]).length)/(k.length+q.length))};
const trak=n=>`<div class="trak" role="img" aria-label="${n} % osvojeno"><i style="width:${n}%"></i></div>`;
const doIzpita=()=>{if(!S.d)return null;const[a,b,c]=S.d.split('-').map(Number);return Math.round(Date.UTC(a,b-1,c)/DAN)-danes()};
const noveDanes=()=>{const n=KART.filter(k=>!S.k[k.h]).length,d=doIzpita();return Math.min(n,d>0?Math.max(5,Math.ceil(n/Math.max(1,d-2))):12)};
const zapadle=()=>KART.filter(k=>S.k[k.h]&&S.k[k.h][1]<=danes());
const vrstaDanes=()=>{const ze=S.n[0]==danes()?S.n[1]:0;return[...mesaj(zapadle()),...KART.filter(k=>!S.k[k.h]).slice(0,Math.max(0,noveDanes()-ze))]};
const glava=(t,s,x='')=>`<div class="pas pglava"><h1>${t}</h1><p>${s}</p>${x}</div>`;
const pogHtml=p=>{const n=napredek(p.id);return`<a class="pog" href="#p-${p.id}"><div class="sl">${SLIKE[p.slika]()}</div><div class="opis"><b>${p.t}</b><span>${p.s}</span>${trak(n)}</div></a>`};
const izbiraPog=(id,v,vse='Vsa poglavja')=>`<select id="${id}"><option value="">${vse}</option>${POGLAVJA.map(p=>`<option value="${p.id}" ${p.id==v?'selected':''}>${p.t}</option>`).join('')}</select>`;

const TEME=[['Enačbe in vloga enačaja','enacbe',[1,1,1,1],'metode, enačaj, vodenje'],['Izpeljave ploščin, prostornin in dokazi','merjenje',[1,1,1,1],'trapez, deltoid, cev, Pitagora'],['Odštevanje negativnega števila','cela',[1,0,1,1],"modeli in njihove omejitve"],['Van Hiele in naloge o likih','ravninska',[1,0,1,1],'produktivna naloga, 2. in 3. stopnja'],['Ulomki: vidiki in veriženje','ulomki',[1,0,0,1],''],['Razmerja in sorazmerje','razmerja',[0,0,1,1],''],['Pojmovanja črke','algebra',[0,0,1,0],''],['Decimalna števila','decimalna',[0,1,0,0],''],['Funkcije po Sfardovi','funkcije',[1,0,0,0],'']];

const LETA=['24. 1. 23','7. 2. 23','18. 8. 23','30. 1. 24'];

const POGLEDI={
domov(){
  const v=vrstaDanes().length,d=doIzpita(),sk=Math.round(POGLAVJA.reduce((a,p)=>a+napredek(p.id),0)/POGLAVJA.length),slab=POGLAVJA.map(p=>[napredek(p.id),p]).sort((a,b)=>a[0]-b[0])[0][1];
  glavno.innerHTML=`<section class="pas junak"><div><h1>Zakaj je <span class="nw">3 − (−2)</span> enako 5?</h1><p style="margin-top:14px">Modeli za odštevanje negativnega števila so bili na treh od štirih izpitov. Reši račun z žetoni, nato nadaljuj s poglavji.</p><div class="vrsta"><a class="gumb" href="#poglavja">Začni z učenjem</a><a class="gumb s" href="#izpiti">Poskusni izpiti</a></div></div><div><div class="miza" id="jm"></div><div class="odziv" id="jo" aria-live="polite"></div></div></section>
<section class="pas danes"><div><span class="st">${v}</span><p>${v?'kartic čaka danes. Tiste, ki jih ne znaš, se vrnejo prej.':'Danes ni več kartic. Lahko vadiš posamezno poglavje.'}</p><a class="gumb" href="#kartice">${v?'Ponovi kartice':'Vadi kartice'}</a></div><div><span class="st kolo" style="--d:${sk}%"><span>${sk} %</span></span><p>snovi je osvojene. Najmanj napredka ima poglavje ${POG[slab.id].t}.</p><a class="gumb" href="#p-${slab.id}">Odpri poglavje</a></div><div><span class="st">${d===null?'?':d<0?'✓':d}</span><p><label for="di">${d===null?'Kdaj je izpit? Nove kartice razporedim do takrat.':d<0?'Izpit je mimo. Vpiši nov datum.':d==0?'Izpit je danes. Srečno!':'dni do izpita. Vsak dan '+noveDanes()+' novih kartic.'}</label></p><input type="date" id="di" value="${S.d}"></div></section>
<section class="pas"><div class="glava2"><h2>Kaj se na izpitih ponavlja</h2><p class="op">Štirje izpiti iz let 2023 in 2024. Močnejša barva pomeni, da je bila tema vključena.</p></div><div class="pogosto">${TEME.map(t=>`<a href="#p-${t[1]}"><span><b>${t[0]}</b>${t[3]?`<br><span class="op">${t[3]}</span>`:''}</span><span class="kv">${t[2].map((x,i)=>`<i class="${x?'d':''}" ${x?'':'aria-hidden="true"'}>${LETA[i]}</i>`).join('')}</span></a>`).join('')}</div></section>
<section class="pas sklep"><div class="glava2"><h2>Poglavja</h2><a href="#poglavja">Vsa poglavja in iskanje</a></div><div class="mreza">${POGLAVJA.map(pogHtml).join('')}</div></section>`;
  let k=0;const narisi=()=>{const W=Math.min(520,$('#jm').clientWidth-34),ks=zetoniKoraki(3,-2,false,W);$('#jm').innerHTML=ks[k][0];$('#jo').innerHTML=`<p>${ks[k][1]}</p><button class="gumb" type="button">${k<ks.length-1?'Naslednji korak':'Še enkrat'}</button> ${k==ks.length-1?'<a class="gumb s" href="#o-cela">Vsi modeli</a>':''}`;$('#jo .gumb').onclick=()=>{k=(k+1)%ks.length;narisi();$('#jo .gumb').focus()}};narisi();
  $('#di').onchange=e=>{S.d=e.target.value;shrani();POGLEDI.domov();$('#di').focus()}},
poglavja(){
  glavno.innerHTML=`<section class="pas"><div class="glava2"><h1>Poglavja</h1><input class="isci" id="isci" type="search" placeholder="Išči po vsebini, npr. reifikacija" aria-label="Išči po poglavjih"></div><div id="zad"></div><div class="mreza">${POGLAVJA.map(pogHtml).join('')}</div></section>`;
  const cisto=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),t=document.createElement('div'),kaz=POGLAVJA.flatMap(p=>p.raz.map((r,i)=>{t.innerHTML=r[1].replace(/\[\[.*?\]\]/g,' ').replace(/></g,'> <').replace(/\{([^{}]+)\}/g,'$1');return{p,i,n:r[0],b:t.textContent}}));
  $('#isci').oninput=e=>{const q=cisto(e.target.value.trim());if(q.length<2){$('#zad').innerHTML='';return}const z=kaz.filter(x=>cisto(x.n+' '+x.b).includes(q));
    $('#zad').innerHTML=`<p class="op" aria-live="polite">${z.length?'Zadetki v razdelkih: '+z.length:'Ni zadetkov. Poskusi s krajšo besedo.'}</p><div class="zad">${z.slice(0,12).map(x=>{const k=cisto(x.b).indexOf(q),o=document.createElement('i');o.textContent=x.b.slice(Math.max(0,k-50),Math.max(0,k)+100);return`<a href="#p-${x.p.id}-${x.i}"><b>${x.n}</b> · ${x.p.t}<span>… ${o.innerHTML} …</span></a>`}).join('')}</div>`}},
poglavje(id,r){const p=POG[id],i=POGLAVJA.indexOf(p),n=POGLAVJA[i+1],or=ORODJA.filter(o=>o.ch==id);
  glavno.innerHTML=glava(p.t,p.s,`<span class="iz">Na izpitu: ${p.izpit}</span>`)+`<div class="pas besedilo"><nav class="kazalo" aria-label="Vsebina poglavja" style="gap:0">${p.raz.map((x,j)=>`<a href="#p-${id}-${j}">${x[0]}</a>`).join('')}</nav><div>${p.raz.map((x,j)=>`<section class="raz" id="r${j}"><h2>${x[0]}</h2>${H(x[1])}</section>`).join('')}
<h2>Preizkusi se</h2><p class="vrsta" style="margin-top:14px"><a class="gumb" href="#kartice-${id}">Kartice</a><a class="gumb s" href="#kviz-${id}">Kviz</a>${or.map(o=>`<a class="gumb s" href="#o-${o.id}">${o.t}</a>`).join('')}${VRSTE.filter(v=>v.ch==id).map(v=>`<a class="gumb s" href="#vaja-${v.id}">Vaja: ${v.t}</a>`).join('')}</p>${n?`<p style="margin-top:26px">Naslednje poglavje: <a href="#p-${n.id}">${n.t}</a></p>`:''}</div></div>`;
  if(r!=null)$('#r'+r)?.scrollIntoView()},
orodja(){glavno.innerHTML=`<section class="pas"><div class="glava2"><h1>Orodja</h1><p>Prikazi, pri katerih premikaš, režeš in spreminjaš števila.</p></div><div class="mreza">${ORODJA.map(o=>`<a class="pog" href="#o-${o.id}"><div class="sl">${SLIKE[o.slika]()}</div><div class="opis"><b>${o.t}</b><span>${o.s}</span></div></a>`).join('')}</div></section>`},
orodje(id){const o=ORODJA.find(x=>x.id==id);glavno.innerHTML=glava(o.t,o.s)+`<section class="pas"><div id="or"></div><p style="margin-top:28px">Razlaga: <a href="#p-${o.ch}">${POG[o.ch].t}</a> · <a href="#orodja">Vsa orodja</a></p></section>`;o.zacni($('#or'))},
kartice(id){let vr=id?mesaj(KART.filter(k=>k.p==id)):vrstaDanes(),i=0,znal=0;
  glavno.innerHTML=`<section class="pas"><h1 style="margin-bottom:20px">Kartice</h1><div class="izbira"><label for="kp">Kaj ponavljaš?${izbiraPog('kp',id,'Današnje kartice')}</label></div><div class="oder" id="ko"></div></section>`;
  $('#kp').onchange=e=>location.hash='#kartice'+(e.target.value?'-'+e.target.value:'');const o=$('#ko');
  const kaz=()=>{if(i>=vr.length){o.innerHTML=`<div class="sredina"><h2>${vr.length?'Konec za zdaj':'Danes ni več kartic'}</h2><p style="margin-top:12px">${vr.length?`Ponovljenih kartic: ${vr.length}. Takoj znanih: ${znal}.`:'Izberi poglavje, če želiš vaditi še naprej.'}</p><p class="vrsta"><a class="gumb" href="#kviz${id?'-'+id:''}">Preveri se s kvizom</a><a class="gumb s" href="#domov">Domov</a></p></div>`;return}
    const k=vr[i];o.innerHTML=`<div class="meta"><span>${POG[k.p].t}</span><span>${i+1} / ${vr.length}</span></div><button class="kartica" type="button"><b>${ulomki(k.v)}</b><small>Povej odgovor, nato obrni kartico</small></button>`;
    const b=$('.kartica',o);b.focus({preventScroll:true});b.onclick=()=>{b.outerHTML=`<div class="kartica o2" style="cursor:auto"><small>${ulomki(k.v)}</small><b>${ulomki(k.o)}</b></div>`;const st=S.k[k.h]?.[0]||0;
      o.insertAdjacentHTML('beforeend',`<div class="ocena"><button class="gumb n1" data-o="0">Ne znam<small>še danes</small></button><button class="gumb n2" data-o="1">Delno<small>jutri</small></button><button class="gumb" data-o="2">Znam<small>čez ${mno(RAZMIKI[Math.min(5,st+1)],'dan','dneva','dni','dni')}</small></button></div>`);
      $$('.ocena button',o).forEach(x=>x.onclick=()=>oceni(+x.dataset.o));$('.ocena .n2',o).focus({preventScroll:true});}};
  const oceni=z=>{const k=vr[i],nova=!S.k[k.h],st=S.k[k.h]?.[0]||0;if(nova)S.n=[danes(),(S.n[0]==danes()?S.n[1]:0)+1];const ns=z==2?Math.min(5,st+1):z?Math.max(1,st):0;S.k[k.h]=[ns,danes()+(z==2?RAZMIKI[ns]:z)];if(z==2)znal++;if(!z)vr.push(k);shrani();i++;kaz()};kaz()},
kviz(id){glavno.innerHTML=`<section class="pas"><h1 style="margin-bottom:20px">Kviz</h1><div class="izbira"><label for="qp">Poglavje${izbiraPog('qp',id,'Vsa poglavja, 15 vprašanj')}</label></div><div class="oder" id="qo"></div></section>`;$('#qp').onchange=e=>location.hash='#kviz'+(e.target.value?'-'+e.target.value:'');
  const vs=id?VPR.filter(x=>x.p==id):VPR,sl=mesaj(vs.filter(x=>!S.q[x.h])),dob=mesaj(vs.filter(x=>S.q[x.h])),vr=[...sl,...dob].slice(0,id?99:15);
  igra($('#qo'),mesaj(vr).map(x=>({m:POG[x.p].t,p:x.p,v:x.q[0],o:mesaj(x.q[1]),d:x.q[1][0],r:x.q[2],s:x.q[3],on:ok=>{S.q[x.h]=ok?1:0;shrani()}})),()=>POGLEDI.kviz(id))},
vaje(){glavno.innerHTML=`<section class="pas"><div class="glava2"><h1>Vaje razvrščanja</h1><p>Prebereš primer in poveš, kam sodi. To zahteva skoraj vsaka izpitna naloga.</p></div><div class="seznami">${VRSTE.map(v=>`<a href="#vaja-${v.id}"><b>${v.t}</b><span>${v.s}</span><span>${S.b[v.id]!=null?`Najboljši rezultat: ${S.b[v.id]} od ${v.p.length}`:`Primerov: ${v.p.length}`}</span></a>`).join('')}</div></section>`},
vaja(id){const v=VRSTE.find(x=>x.id==id);glavno.innerHTML=`<section class="pas"><p><a href="#vaje">Vse vaje</a></p><h1>${v.t}</h1><p style="margin:10px 0 24px">${v.s} Razlaga: <a href="#p-${v.ch}">${POG[v.ch].t}</a></p><div class="oder" id="qo"></div></section>`;
  igra($('#qo'),mesaj(v.p).map(p=>({m:v.t,v:p[0],o:v.sk,d:v.sk[p[1]],r:p[2],dva:1})),()=>POGLEDI.vaja(id),t=>{S.b[id]=Math.max(S.b[id]||0,t);shrani()})},
izpiti(){const k=e=>{const s=S.i[e.id];return s?.m&&Object.keys(s.m).length?'Zadnja samoocena: '+vejica(vsota(e,s))+' od '+vejica(moznih(e)):s?.t&&Object.values(s.t).some(Boolean)?'Začeto, odgovori so shranjeni':''},kart=e=>`<a href="#izpit-${e.id}"><b>${e.t}</b><span>${e.s}</span>${k(e)?`<span><b style="font-size:15px">${k(e)}</b></span>`:''}</a>`;
  glavno.innerHTML=`<section class="pas"><h1>Izpiti</h1><p style="margin:12px 0 28px">Napiši odgovor, šele nato odpri vzorčnega in se oceni po merilih. Odgovori se shranjujejo v tem brskalniku.</p><h2 style="margin-bottom:14px">Pravi izpiti</h2><div class="seznami">${IZPITI.filter(e=>e.pravi).map(kart).join('')}</div><h2 style="margin:36px 0 14px">Poskusni izpiti</h2><p>Sestavljeni po istem vzorcu, večinoma iz tem, ki jih na štirih izpitih še ni bilo.</p><div class="seznami">${IZPITI.filter(e=>!e.pravi).map(kart).join('')}<a href="#izpit-nakljucni"><b>Naključni izpit</b><span>Štiri naloge iz različnih poglavij, vsakič drugače.</span></a></div></section>`},
izpit(id){let e=IZPITI.find(x=>x.id==id);const nak=id=='nakljucni';
  if(nak){const vse=mesaj(IZPITI.flatMap(x=>x.n)),ch=new Set,n=[];for(const x of vse)if(n.length<4&&!ch.has(x.ch)){ch.add(x.ch);n.push(x)}e={id,t:'Naključni izpit',s:n.map(x=>x.t).join(', '),n}}
  const s=nak?{t:{},m:{}}:S.i[id]={t:{},m:{},...S.i[id]},mz=moznih(e);
  const zac=['mize','duval','pita'];
  glavno.innerHTML=glava(e.t,e.s)+`<section class="pas"><p>${e.pravi?`Naloge so povzete po izpitu iz tega roka. ${id=='2023-02-07'?'Pogoj za pozitivno je bil 10,5 točke.':''}`:'Predlog časa: 90 minut.'} Vzorčni odgovori in razdelitev točk znotraj nalog so delo te strani, ne uradna rešitev.</p>${nak?'<p><button class="gumb s" type="button" id="drug">Drug izbor nalog</button></p>':''}${e.n.map((n,i)=>`<article class="naloga"><header><h2>${i+1}. ${n.t}</h2><span class="op">${vejica(n.d.reduce((a,d)=>a+d.m.reduce((b,m)=>b+m[0],0),0))} točk</span></header>${n.ch=='ravninska'&&n.t=='Pitagorov izrek'?slika('pita'):n.sl&&zac.includes(n.sl)?slika(n.sl):''}${n.d.map((d,j)=>{const k=i+'.'+j;return`<div class="del"><p class="q" id="q${i}-${j}">${ulomki(d.v)}</p><textarea data-t="${k}" aria-labelledby="q${i}-${j}" placeholder="Tvoj odgovor. Skice nariši na papir."></textarea><p style="margin:10px 0 0"><button class="gumb s" type="button" data-r="${k}" aria-expanded="false">Pokaži vzorčni odgovor</button></p><div data-o="${k}" hidden><div class="resitev">${H(d.o)}${!j&&n.sl&&!zac.includes(n.sl)?slika(n.sl):''}</div><fieldset class="merila"><legend>Kaj je v tvojem odgovoru?</legend>${d.m.map((m,q)=>`<label><input type="checkbox" data-m="${k}.${q}" ${s.m[k+'.'+q]?'checked':''}><span>${ulomki(m[1])}</span><em>${vejica(m[0])} t</em></label>`).join('')}</fieldset></div></div>`}).join('')}<p class="op">Snov: <a href="#p-${n.ch}">${POG[n.ch].t}</a></p></article>`).join('')}<div class="stanje"><span id="vs"></span><button class="gumb s" type="button" id="po" style="min-height:44px">Začni znova</button></div></section>`;
  const vs=()=>{const v=vsota(e,s);$('#vs').textContent=`Samoocena: ${vejica(v)} od ${vejica(mz)} točk${v>=mz/2?', nad polovico':''}`};vs();
  $$('textarea').forEach(t=>{t.value=s.t[t.dataset.t]||'';t.oninput=()=>{s.t[t.dataset.t]=t.value;shrani()}});
  $$('[data-r]').forEach(b=>b.onclick=()=>{const o=$(`[data-o="${b.dataset.r}"]`);o.hidden=!o.hidden;b.setAttribute('aria-expanded',!o.hidden);b.textContent=o.hidden?'Pokaži vzorčni odgovor':'Skrij vzorčni odgovor'});
  $$('[data-m]').forEach(c=>c.onchange=()=>{c.checked?s.m[c.dataset.m]=1:delete s.m[c.dataset.m];shrani();vs()});
  if(nak)$('#drug').onclick=()=>{POGLEDI.izpit(id);$('#drug').focus()};
  $('#po').onclick=e2=>{const b=e2.target;if(!b.dataset.da&&(Object.values(s.t).some(Boolean)||Object.keys(s.m).length)){b.dataset.da=1;b.textContent='Res izbrišem odgovore?';return}if(!nak){delete S.i[id];shrani()}POGLEDI.izpit(id);scrollTo(0,0)}}
};
const moznih=e=>e.n.reduce((a,n)=>a+n.d.reduce((b,d)=>b+d.m.reduce((c,m)=>c+m[0],0),0),0);
const vsota=(e,s)=>e.n.reduce((a,n,i)=>a+n.d.reduce((b,d,j)=>b+d.m.reduce((c,m,q)=>c+(s.m[`${i}.${j}.${q}`]?m[0]:0),0),0),0);
function igra(o,vr,znova,konec){let i=0,t=0;const nar=[];
  const kaz=()=>{if(i>=vr.length){konec&&konec(t);o.innerHTML=`<div class="sredina"><p class="velika">${t}/${vr.length}</p><p>${t==vr.length?'Vse pravilno.':t>=vr.length*.7?'Dobro gre. Poglej še zgrešene primere.':'Ponovi razlago in poskusi še enkrat.'}</p></div>${nar.map(x=>`<div class="razlaga"><p><b>${ulomki(x.v)}</b></p><p>Prav: ${ulomki(x.d)}. ${ulomki(x.r)}${x.p?` <a href="#p-${x.p}">Razlaga</a>`:''}</p></div>`).join('')}<p class="vrsta"><button class="gumb" type="button" id="zn">Še enkrat</button></p>`;$('#zn').onclick=znova;$('#zn').focus({preventScroll:true});return}
    const x=vr[i];o.innerHTML=`<div class="meta"><span>${x.m}</span><span>${i+1} / ${vr.length}</span></div>${trak(100*i/vr.length)}<p class="vpr" tabindex="-1">${ulomki(x.v)}</p>${x.s?slika(x.s):''}<div class="odg ${x.dva?'dva':''}">${x.o.map(a=>`<button type="button"><span>${ulomki(a)}</span></button>`).join('')}</div><div aria-live="polite" id="rz"></div>`;
    if(i)$('.vpr',o).focus({preventScroll:true});const bs=$$('.odg button',o);
    bs.forEach((b,j)=>b.onclick=()=>{const ok=x.o[j]==x.d;if(ok)t++;else nar.push(x);x.on&&x.on(ok);bs.forEach((c,k)=>{c.disabled=true;if(x.o[k]==x.d){c.className='prav';c.insertAdjacentHTML('beforeend','<span>✓</span>')}else if(c==b){c.className='nar';c.insertAdjacentHTML('beforeend','<span>✗</span>')}});
      $('#rz').innerHTML=`<div class="razlaga"><p><b>${ok?'Pravilno.':'Ni pravilno.'}</b> ${ulomki(x.r)}</p></div><p style="margin-top:14px"><button class="gumb" type="button">Naprej</button></p>`;const n=$('#rz button');n.onclick=()=>{i++;kaz()};n.focus({preventScroll:true})})};kaz()}

const MENI=[['domov','Domov'],['poglavja','Poglavja'],['orodja','Orodja'],['kartice','Kartice'],['kviz','Kviz'],['vaje','Vaje'],['izpiti','Izpiti']];
$('#nav').innerHTML=MENI.map(m=>`<a href="#${m[0]}">${m[1]}</a>`).join('');
let zadnji='';
function pojdi(){const h=decodeURIComponent(location.hash.slice(1))||'domov',[a,b,c]=h.split('-');let m=a,pot=a+'-'+b;
  if(a=='p'&&POG[b]){m='poglavja';if(zadnji==pot&&c!=null)$('#r'+c)?.scrollIntoView();else{POGLEDI.poglavje(b,c);if(c==null)scrollTo(0,0)}}
  else{if(a=='o'&&ORODJA.some(o=>o.id==b)){m='orodja';POGLEDI.orodje(b)}
    else if(a=='vaja'&&VRSTE.some(v=>v.id==b)){m='vaje';POGLEDI.vaja(b)}
    else if(a=='izpit'&&(h=='izpit-nakljucni'||IZPITI.some(e=>'izpit-'+e.id==h))){m='izpiti';POGLEDI.izpit(h.slice(6))}
    else if((a=='kartice'||a=='kviz')&&(!b||POG[b]))POGLEDI[a](b);
    else{m=MENI.some(x=>x[0]==a)?a:'domov';POGLEDI[m]()}scrollTo(0,0)}
  zadnji=pot;$$('#nav a').forEach(x=>x.getAttribute('href')=='#'+m?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
  const n=$('h1',glavno)?.textContent;document.title=(m=='domov'?'':n+' · ')+'Didaktika matematike'}
addEventListener('hashchange',()=>{pojdi();if(!glavno.contains(document.activeElement))glavno.focus({preventScroll:true})});
let sir=innerWidth;addEventListener('resize',()=>{if(Math.abs(innerWidth-sir)>40){sir=innerWidth;if(!location.hash||location.hash=='#domov')pojdi()}});
pojdi();
