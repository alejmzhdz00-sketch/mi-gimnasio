{
/* ───────── utilidades ───────── */
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const ymd=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const fch=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d,12)};
const mas=(s,n)=>{const d=fch(s);d.setDate(d.getDate()+n);return ymd(d)};
const ds=s=>(fch(s).getDay()+6)%7; // lunes = 0
const DIAS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const f=(n,d=0)=>n==null?'–':Number(n).toLocaleString('es-ES',{maximumFractionDigits:d,useGrouping:'always'});
const corta=s=>fch(s).toLocaleDateString('es-ES',{day:'numeric',month:'short'});
const larga=s=>{const t=fch(s).toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'});return t[0].toUpperCase()+t.slice(1)};
const num=v=>{v=String(v??'').trim().replace(',','.');if(v==='')return null;const n=Number(v);return Number.isFinite(n)&&n>=0?n:NaN};
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const hm=h=>{if(h==null)return'–';const m=Math.round(h*60);return Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')};
const copia=o=>JSON.parse(JSON.stringify(o));
const ico={
 izq:'M15 5l-7 7 7 7',der:'M9 5l7 7-7 7',aj:'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5',x:'M6 6l12 12M18 6L6 18',ok:'M5 13l4 4L19 7',play:'M7 4.5v15l12-7.5z',sub:'M12 19V5M6 11l6-6 6 6',baj:'M12 5v14M6 13l6 6 6-6',lap:'M4 20l1-4L16 5l3 3L8 19z',cod:'M4 6v12M8 6v12M11 6v12M15 6v12M17.5 6v12M20 6v12',
 hoy:'M4 11l8-7 8 7v9H4zM10 20v-6h4v6',agenda:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 15h.01M12 15h.01M15 15h.01',aro:'M12 3a9 9 0 110 18 9 9 0 010-18M9 15v-3M12 15V9M15 15v-4',camp:'M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4',entreno:'M3 12h18M6 7v10M9 5v14M15 5v14M18 7v10',comida:'M7 3v8M4 3v5a3 3 0 006 0V3M7 11v10M17 3c-3 2-3 8 0 10v8M17 3v18',avances:'M4 20V4M4 20h16M8 15l4-5 3 3 5-7',diario:'M6 3h13v18H6zM6 3a2 2 0 00-2 2v14a2 2 0 002 2M10 8h5M10 12h5'};
const svg=n=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ico[n]}"/></svg>`;
// Fotos (renders propios, ver README): según el nombre y, si no dice nada, siempre la misma para el mismo nombre
const semilla=t=>[...String(t)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const LUCHA=[[/muay|thai|kick|mma|marcial|karate|judo|taekwondo|jiu/,'muaythai'],[/boxe/,'guantes']];
const CUERPO=[[/piern|cuadricep|femoral|glute|gemelo|tren inferior/,'pierna'],[/torso|pecho|pectoral|espalda|abdom|tren superior/,'torso']];
const FOTOS={m:[...LUCHA,...CUERPO],d:[...LUCHA,[/futbol|rugby|fut/,'futbol'],[/balon|basket|voley|volei/,'baloncesto'],[/tenis|padel|squash|badminton|pickle/,'tenis'],[/nata|nadar|agua|surf|piscina|water|buceo|vela|kayak|remo/,'agua'],[/crossfit|pesas|fuerza/,'kettlebell']],
 g:[...LUCHA,[/kettlebell|pesa rusa/,'kettlebell'],[/mancuerna|curl|lateral|martillo/,'mancuerna'],[/barra|press|sentadilla|muerto|cadera/,'barra'],...CUERPO]};
const AZAR={d:['cronometro'],m:['manzana','shaker','huevos'],g:['mancuerna','disco','kettlebell','barra']};
const portada=(t,k='g')=>{const n=norm(t),l=AZAR[k];return`<img src="img/${(FOTOS[k]||[]).find(([e])=>e.test(n))?.[1]||l[(semilla(t)>>>4)%l.length]}.webp" alt="">`};
const mini=(t,k)=>`<div class="port">${portada(t,k)}</div>`;
const linea=(v,m)=>m?`<div class="linea"><i style="width:${Math.min(100,(v||0)/m*100)}%"></i></div>`:'';
let tT;const toast=t=>{const e=$('#toast');if(!e.showPopover)($('#dlg').open?$('#dlg'):document.body).append(e);e.textContent=t;e.hidden=false;try{e.hidePopover();e.showPopover()}catch{}clearTimeout(tT);tT=setTimeout(()=>{e.hidden=true;try{e.hidePopover()}catch{}},3200)};

/* ───────── datos ───────── */
const COL=['ajustes','ejercicios','rutinas','entrenos','comidas','alimentos','dias','pasos'];
const S=Object.fromEntries(COL.map(c=>[c,{}]));
let modo='cargando',base=null,rutaU='';
const enCurso={},pend={};
const avisa=t=>{$('#aviso').hidden=!t;$('#aviso .w').textContent=t||''};
const guardaLocal=c=>{try{localStorage.setItem('gim:'+c,JSON.stringify(S[c]))}catch{toast('No queda sitio para guardar en este móvil. Exporta una copia en Ajustes.')}};
async function envia(c,id){
  const k=c+'/'+id;if(enCurso[k]){pend[k]=1;return}
  enCurso[k]=1;
  for(let i=0;;){
    pend[k]=0;
    try{const r=base.doc(`${rutaU}/lists/${c}/${id}`);await(S[c][id]?r.set(copia(S[c][id])):r.delete());i=0}
    catch(e){
      if(e?.code==='unavailable'&&i++<3){await new Promise(r=>setTimeout(r,800*i+Math.random()*600));continue}
      toast(e?.code==='quota_exceeded'?'El espacio de datos está lleno: no se ha guardado.':'No se ha podido guardar. Revisa la conexión y repite el cambio.');
    }
    if(!pend[k])break;
  }
  delete enCurso[k];
}
const pon=(c,id,d)=>{if(modo==='cargando'){toast('Espera: aún se están abriendo tus datos.');return false}S[c][id]=d;modo==='nube'?envia(c,id):guardaLocal(c);return true};
const quita=(c,id)=>{delete S[c][id];modo==='nube'?envia(c,id):guardaLocal(c)};
const esp={};const luego=(c,id,d)=>{S[c][id]=d;const k=c+'/'+id;clearTimeout(esp[k]?.t);const g=()=>{delete esp[k];pon(c,id,S[c][id])};esp[k]={g,t:setTimeout(g,600)}};
const vuelca=()=>Object.values(esp).forEach(e=>{clearTimeout(e.t);e.g()});
addEventListener('pagehide',vuelca);document.addEventListener('visibilitychange',()=>document.hidden?vuelca():pintaSiPuede());

function abreLocal(aviso){
  for(const c of COL)try{S[c]=JSON.parse(localStorage.getItem('gim:'+c))||{}}catch{S[c]={}}
  modo='local';avisa(aviso);listo();
}
async function abre(){
  if(!self.claude?.use)return abreLocal(matchMedia('(display-mode: standalone)').matches||navigator.standalone?'':'Para instalarla en el iPhone: Compartir, Añadir a pantalla de inicio. Hazlo antes de apuntar nada, porque allí los datos empiezan de cero.');
  const tarde=setTimeout(()=>avisa('No se pueden abrir tus datos todavía. Se sigue intentando; revisa la conexión.'),10000);
  const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);const id=await user?.id?.();
  if(!db||!id){clearTimeout(tarde);return abreLocal('Sin acceso a tu cuenta: lo que apuntes se queda solo en este navegador.')}
  base=db;rutaU='data/users/'+id;const falta=new Set(COL);
  for(const c of COL)db.collection(`${rutaU}/lists/${c}`).onSnapshot(q=>{
    if(q.metadata.fromCache&&falta.has(c))return;
    const n={};q.docs.forEach(d=>n[d.id]=copia(d.data()));
    for(const k of new Set([...Object.keys(enCurso),...Object.keys(esp)])){const[cc,i]=k.split('/');if(cc===c)S[c][i]?n[i]=S[c][i]:delete n[i]}
    const igual=JSON.stringify(orden(n))===JSON.stringify(orden(S[c]));S[c]=n;
    if(falta.delete(c)&&!falta.size){clearTimeout(tarde);avisa('');modo='nube';listo()}else if(!falta.size&&!igual)pintaSiPuede();
  },()=>{clearTimeout(tarde);avisa('Se ha perdido la conexión con tus datos. Cierra y vuelve a abrir la app.')});
}
const orden=o=>Object.keys(o).sort().map(k=>[k,o[k]]);

const MOM=[['des','Desayuno'],['alm','Media mañana'],['com','Comida'],['mer','Merienda'],['cen','Cena']].map(([id,n])=>({id,n}));
const TDIA=[['des','Descanso'],['pie','Pierna'],['tor','Torso']].map(([id,n])=>({id,n,obj:{}}));
// tipos: rutinas de macros. semana[0-6]: rutina de ejercicios de cada día. plan[0-6]: rutina de macros y deportes. hist: cómo estaba todo antes de cada cambio
const aj=()=>({momentos:MOM,semana:{},obj:{},tipos:TDIA,plan:{},hist:[],registros:[],ocultos:[],...S.ajustes.yo});
const HK=['obj','tipos','plan','semana'],hay=o=>Object.values(o||{}).some(v=>v!=null&&v!=='');
const ajPon=o=>{const a=aj(),n={...a,...o},ay=mas(ymd(),-1),j=x=>JSON.stringify(HK.map(k=>x[k])),u=a.hist[a.hist.length-1];
  if(j(a)!==j(n)&&u?.hasta!==ay&&(hay(a.obj)||hay(a.semana)||hay(a.plan)||a.tipos.some(t=>hay(t.obj))))n.hist=[...a.hist,{hasta:ay,...Object.fromEntries(HK.map(k=>[k,copia(a[k])]))}].slice(-100);
  return pon('ajustes','yo',n)};
const ajEn=d=>{const a=aj(),h=a.hist.find(h=>d<=h.hasta);return h?{...a,...h}:a};
const planSem=(a,i)=>({tipo:a.plan[i]?.tipo||null,rut:a.semana[i]||null,dep:a.plan[i]?.dep||[]});
const planDe=d=>dia(d).plan||planSem(ajEn(d),ds(d));
const tipoDe=(a,id)=>a.tipos.find(t=>t.id===id);
const objT=(a,id)=>({...a.obj,...Object.fromEntries(Object.entries(tipoDe(a,id)?.obj||{}).filter(([,v])=>v!=null))});
const objDe=d=>objT(ajEn(d),planDe(d).tipo);
const objTx=o=>[o.kcal&&f(o.kcal)+'\u00a0kcal',o.p&&'P\u00a0'+f(o.p),o.c&&'H\u00a0'+f(o.c),o.g&&'G\u00a0'+f(o.g)].filter(Boolean).join(' · ');
const depDe=d=>dia(d).dep||[];
const depTx=x=>[x.min&&f(x.min)+' min',x.km&&f(x.km,2)+' km'].filter(Boolean).join(' · ');
const minDep=d=>depDe(d).length?depDe(d).reduce((t,x)=>t+(x.min||0),0):null;
const dia=d=>S.dias[d]||{};
// Cosas que hacer: viven en cada día, así van en la copia de datos
const tarDe=d=>[...(dia(d).tareas||[])].sort((a,b)=>!!a.ok-!!b.ok||(a.h||'99').localeCompare(b.h||'99'));
const tarPon=(d,l)=>pon('dias',d,{...dia(d),tareas:l});
const tarPend=d=>tarDe(d).filter(x=>!x.ok).length;
const tarHora=(d,h)=>{const x=fch(d);x.setHours(...h.split(':').map(Number),0,0);return x};
const tarAtras=()=>Object.keys(S.dias).filter(d=>d<ymd()&&tarPend(d)).sort();
// Una web cerrada no puede sonar ni leer Salud: lo hace un atajo que la persona crea una vez en su iPhone
const ATAJOS={
 pasos:{n:'Pasos gym',t:'Traer los pasos de Salud',q:'Lee en Salud tus pasos de hoy y los copia. Vuelves aquí y tocas «Pegar».',p:['Busca la acción de buscar muestras de salud. Tipo: Pasos. Fecha de inicio: es hoy.','Añade la de calcular estadísticas y elige Suma.','Añade la de copiar al portapapeles.']},
 alarma:{n:'Alarma gym',t:'Alarmas para hoy',q:'Crea una alarma de verdad en la app Reloj. Sirve para las próximas 24 horas, porque las alarmas de Reloj no llevan fecha.',p:['Busca la acción de obtener fechas de la entrada y ponle como entrada «Entrada de atajo».','Añade la de crear una alarma y pon como hora el resultado anterior («Fechas»).']},
 aviso:{n:'Aviso gym',t:'Avisos para otros días',q:'Crea un recordatorio con su día y su hora en la app Recordatorios, que te avisa con una notificación.',p:['Busca la acción de obtener fechas de la entrada y ponle como entrada «Entrada de atajo».','Añade la de añadir un recordatorio. Como texto, «Entrada de atajo»; como alerta, a la hora de «Fechas».']}};
const atOk=k=>(aj().atajos||[]).includes(k);
let AT=null; // atajo pendiente de lanzar cuando se termine de configurar
const lanza=(k,t='')=>{if(!atOk(k)){AT={k,t};ventana('atajo:'+k);return}
  const l=document.createElement('a');l.href='shortcuts://run-shortcut?name='+encodeURIComponent(ATAJOS[k].n)+(t?'&input=text&text='+encodeURIComponent(t):'');l.click()};
const tarAvisa=(d,x)=>{const w=tarHora(d,x.h),m=w-Date.now();if(m<=0){toast('Esa hora ya ha pasado.');return}
  m<864e5?lanza('alarma',x.h):lanza('aviso',`${x.t} ${d.slice(8)}/${d.slice(5,7)}/${d.slice(0,4)} ${x.h}`)};
const filaT=(d,x)=>`<div class="li tar ${x.ok?'ok':''}">${b('tarOk',svg('ok'),'ok',d+':'+x.id,`aria-pressed="${!!x.ok}" aria-label="${x.ok?'Desmarcar':'Marcar como hecho'}: ${esc(x.t)}"`)}<button type="button" class="txt" data-a="dlg" data-v="tarea:${d}:${x.id}"><b>${esc(x.t)}</b>${x.h?`<br><span class="sub num">${esc(x.h)}</span>`:''}</button>${x.h&&!x.ok&&tarHora(d,x.h)>Date.now()?bi('tarAl','camp','Poner aviso en el iPhone: '+x.t,d+':'+x.id):''}</div>`;
const pasosDe=d=>{const p=S.pasos[d];return p?.n??null};
const itemsDe=d=>S.comidas[d]?.items||[];
const suma=l=>l.reduce((a,x)=>({kcal:a.kcal+x.kcal,p:a.p+x.p,c:a.c+x.c,g:a.g+x.g}),{kcal:0,p:0,c:0,g:0});
const entrenos=()=>Object.entries(S.entrenos).map(([id,e])=>({id,...e})).sort((a,b)=>b.fecha.localeCompare(a.fecha)||(b.inicio||0)-(a.inicio||0));
const hechos=()=>entrenos().filter(e=>e.fin);
const abierto=()=>entrenos().find(e=>!e.fin);
const valida=s=>s.ok&&(s.reps!=null||s.seg!=null);
const vol=e=>e.ejs.reduce((t,x)=>t+x.series.filter(valida).reduce((a,s)=>a+(s.kg||0)*(s.reps||0),0),0);
const serieT=(s,t)=>t==='tiempo'?f(s.seg)+' s':t==='reps'?f(s.reps)+' rep':`${f(s.kg??0,2)} × ${f(s.reps)}`;
const ultima=(ej,sin)=>{for(const e of hechos()){if(e.id===sin)continue;const x=e.ejs.find(x=>x.ej===ej);const l=x?.series.filter(valida);if(l?.length)return{fecha:e.fecha,series:l}}};
const ejLista=()=>Object.entries(S.ejercicios).map(([id,e])=>({id,...e})).sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'));
const rutLista=()=>Object.entries(S.rutinas).map(([id,e])=>({id,...e})).sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'));

/* ───────── vistas ───────── */
const U={tab:'hoy',com:'dia',mes:'',dia:ymd(),ses:null,rango:30,gEj:'',gMet:'max',busca:''};
let hoyVisto=ymd();
const TABS=[['hoy','Hoy'],['entreno','Entreno'],['comida','Comida'],['avances','Avances'],['diario','Diario'],['agenda','Calendario']];
const b=(a,t,cl='',v='',extra='')=>`<button type="button" data-a="${a}" data-v="${esc(v)}" class="${cl}" ${extra}>${t}</button>`;
const bi=(a,n,l,v='')=>b(a,svg(n),'ico',v,`aria-label="${esc(l)}"`);
const navDia=()=>`<div class="fila">${bi('dia','izq','Día anterior',-1)}<div style="text-align:center"><h1 style="font-size:20px">${U.dia===ymd()?'Hoy':U.dia===mas(ymd(),-1)?'Ayer':esc(larga(U.dia))}</h1>${U.dia>=mas(ymd(),-1)?`<p class="sub">${esc(larga(U.dia))}</p>`:b('diaHoy','Volver a hoy','lin')}</div>${bi('dia','der','Día siguiente',1)}</div>`;
const play=(a,v,l)=>b(a,svg('play'),'play',v,`aria-label="${esc(l)}"`);
const cabT=(t,s='')=>`<div class="fila"><div><h1>${t}</h1>${s?`<p class="sub">${s}</p>`:''}</div>${bi('ajustes','aj','Ajustes')}</div>`;

const pildora=()=>{const t=tipoDe(ajEn(U.dia),planDe(U.dia).tipo);return`<div style="text-align:center;margin-top:6px">${b('dlg',`${t?'Macros: '+esc(t.n):'Sin rutina de macros'}<span class="sub"> · ${dia(U.dia).plan?'solo este día':'Cambiar'}</span>`,'pil','hoyPlan',`aria-label="Rutina de macros: ${t?esc(t.n):'sin poner'}. Cambiar este día"`)}</div>`};
// Rueda de calorías (vuelta entera = 100 % del objetivo) con una barra por macro. En blanco, lo que pasa del objetivo
const MACS=[['p','Proteína','#3987e5'],['c','Hidratos','#199e70'],['g','Grasa','#c98500']];
const macD=d=>({t:suma(itemsDe(d)),o:objDe(d),n:itemsDe(d).length});
const macTx=({t,o,n})=>n?[`${f(t.kcal)}${o.kcal?' de '+f(o.kcal):''} kcal`,...MACS.map(([k,m])=>`${m} ${f(t[k])}${o[k]?' de '+f(o[k]):''} g`)].join(', '):'nada apuntado';
const aro=({t,o})=>{const R=44,C=2*Math.PI*R,q=k=>o[k]?t[k]/o[k]:0,arc=(v,c)=>v>0?`<circle cx="50" cy="50" r="${R}" fill="none" stroke="${c}" stroke-width="9" stroke-dasharray="${C*Math.min(1,v)} ${C}" transform="rotate(-90 50 50)"/>`:'',K=q('kcal');
  return`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${R}" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="9"/>${arc(K,'var(--luz)')}${arc(K-1,'#fff')}${MACS.map(([k,,c],i)=>{const x=24+i*19,H=44,v=q(k),a=Math.min(1,v)*H,z=Math.min(1,Math.max(0,v-1))*H;return`<rect x="${x}" y="28" width="14" height="${H}" rx="2.5" fill="${c}" fill-opacity=".22"/>${a?`<rect x="${x}" y="${72-a}" width="14" height="${a}" rx="${Math.min(2.5,a/2)}" fill="${c}"/>`:''}${z?`<rect x="${x}" y="28" width="14" height="${Math.max(3,z)}" rx="1.5" fill="#fff"/>`:''}<rect x="${x}" y="28" width="14" height="${H}" rx="2.5" fill="none" stroke="${c}" stroke-width="2"/>`}).join('')}</svg>`};
const DISCOS=[['p','Proteína','rojo',170],['c','Hidratos','azul',170],['g','Grasa','ama',170],['pasos','Pasos','verde',170],['sueno','Sueño','blanco',170]];
const V={
hoy(){
  const a=aj(),o=objDe(U.dia),m=suma(itemsDe(U.dia)),d=dia(U.dia),ve=k=>!a.ocultos.includes(k);
  const val={p:m.p,c:m.c,g:m.g,pasos:pasosDe(U.dia),sueno:d.sueno?.h??null};
  const txt={p:f(m.p)+' g',c:f(m.c)+' g',g:f(m.g)+' g',pasos:f(val.pasos),sueno:hm(val.sueno).replace(' min','')};
  const met={p:o.p&&f(o.p)+' g',c:o.c&&f(o.c)+' g',g:o.g&&f(o.g)+' g',pasos:o.pasos&&f(o.pasos),sueno:o.sueno&&hm(o.sueno).replace(' min','')};
  const D=DISCOS.filter(x=>ve(x[0]));
  const cab=`<div class="fila" style="margin-bottom:14px"><div class="marca">Mi <span>gimnasio</span></div>${bi('irCal','aro','Calendario de macros')}${bi('ajustes','aj','Ajustes')}</div>`+navDia()+pildora()+`<div style="margin-top:14px"><span class="big" style="font-size:62px">${f(m.kcal)}</span> <span class="sub">kcal${o.kcal?` de ${f(o.kcal)}`:''}</span></div>`+
   (D.length?`<div class="barra">${D.map(([k,n,c,h])=>`<button type="button" class="disco" data-a="disco" data-v="${k}" style="height:${h}px" aria-label="${n}: ${txt[k]}${met[k]?' de '+met[k]:''}"><i style="height:${o[k]&&val[k]?Math.min(100,val[k]/o[k]*100):0}%"></i></button>`).join('')}</div><div class="pies">${D.map(([k,n])=>`<div>${n}<b class="num">${txt[k]}</b>${met[k]?'de '+met[k]:''}</div>`).join('')}</div>`:'')+
   (Object.values(o).some(Boolean)?'':`<p style="margin-top:14px">${b('irMac','Poner mis macros','pri')}</p>`);
  const nR=x=>x.ejercicios.length,act=abierto(),pl=planDe(U.dia),rid=pl.rut,r=S.rutinas[rid],dh=depDe(U.dia),dp=pl.dep.filter(x=>!dh.some(y=>y.pl===x.id)),he=hechos().filter(e=>e.fecha===U.dia);
  let h='',hE='';
  if(ve('entreno'))hE=`<section><div class="fila"><h2>Entreno y deporte</h2>${b('dlg','Añadir deporte','lin','dep:')}</div>`+
    he.map(filaE).join('')+
    (act?`<div class="vacio"><p><b>${esc(act.nombre)}</b> está a medias.</p>${b('ses','Seguir entrenando','pri',act.id)}</div>`:he.length?'':r?`<div class="hero" style="margin-bottom:10px"><div class="img">${portada(r.nombre)}</div><div class="fila"><div><h2>${esc(r.nombre)}</h2><p class="sub" style="color:#ddd">${nR(r)} ejercicio${nR(r)===1?'':'s'}: ${r.ejercicios.slice(0,3).map(x=>esc(S.ejercicios[x.ej]?.nombre||x.nombre)).join(', ')}${nR(r)>3?'…':''}</p></div>${U.dia===ymd()?play('empieza',rid,'Empezar '+r.nombre):''}</div></div>`:dh.length||dp.length?'':`<div class="vacio"><p>${hay(a.semana)||hay(a.plan)?'No hay rutina ni deporte previstos para este día.':'Aún no has organizado tu semana.'}</p>${b('tab','Organizar mi semana','','entreno')}</div>`)+
    dh.map(x=>`<div class="li">${mini(x.n,'d')}<button type="button" class="txt" data-a="dlg" data-v="dep:${x.id}"><b>${esc(x.n)}</b><br><span class="sub">${depTx(x)}</span></button>${b('dlg',svg('ok'),'ok','dep:'+x.id,`aria-pressed="true" aria-label="${esc(x.n)} hecho. Cambiar"`)}</div>`).join('')+
    dp.map(x=>`<div class="li">${mini(x.n,'d')}<button type="button" class="txt" data-a="dlg" data-v="dep:p-${x.id}"><b>${esc(x.n)}</b><br><span class="sub">Previsto${x.min?', '+f(x.min)+' min':''}</span></button>${U.dia<=ymd()?b('depOk',svg('ok'),'ok',x.id,`aria-pressed="false" aria-label="Marcar ${esc(x.n)} como hecho"`):''}</div>`).join('')+`</section>`;
  if(ve('registros')){const B=(t,k,v,sb,mt,mas='')=>`<div><span class="sub">${esc(t)}</span>${v==='–'?'<b class="v" style="color:var(--luz)">Apuntar</b>':`<b class="v num">${v}</b>`}${sb?`<span class="sub">${sb}</span>`:''}${mt||''}<button type="button" class="toca" data-a="dlg" data-v="${esc(k)}" aria-label="${v==='–'?`Apuntar ${esc(t)}`:`Cambiar ${esc(t)}: ${v}`}"></button>${mas}</div>`;
   h+=`<section><div class="fila"><h2>Mi día</h2>${b('dlg','Añadir registro','lin','registro:')}</div><div class="blo">
    ${B('Pasos','pasos',f(val.pasos),o.pasos?'Objetivo '+f(o.pasos):'Cuenta o apunta',linea(val.pasos,o.pasos))}
    ${B('Sueño','sueno',hm(d.sueno?.h),d.sueno?.a&&d.sueno?.l?`${esc(d.sueno.a)} a ${esc(d.sueno.l)}`:o.sueno?'Objetivo '+hm(o.sueno):'Anoche',linea(val.sueno,o.sueno))}
    ${B('Peso','peso',d.peso!=null?f(d.peso,1)+' kg':'–',o.peso?'Objetivo '+f(o.peso,1)+' kg':'')}
    ${a.registros.map(x=>B(x.n,'reg:'+x.id,d.reg?.[x.id]!=null?f(d.reg[x.id],2):'–',esc(x.u)+(x.meta?` de ${f(x.meta,2)}`:''),'',b('regMas','+1','uno',x.id,`aria-label="Sumar 1 a ${esc(x.n)}"`))).join('')}</div></section>`}
  h+=hE;
  if(ve('tareas')){const l=tarDe(U.dia),n=U.dia===ymd()?tarAtras().reduce((t,d)=>t+tarPend(d),0):0;
   h+=`<section><div class="fila"><h2>Cosas que hacer</h2>${b('dlg','Añadir','lin','tarea:'+U.dia+':')}</div><div class="caja lista">${l.map(x=>filaT(U.dia,x)).join('')||`<p class="sub">Nada apuntado para ${U.dia===ymd()?'hoy':'este día'}.</p>`}</div>${n?b('irAg',n===1?'Tienes 1 cosa sin hacer de otro día':`Tienes ${n} cosas sin hacer de otros días`,'lin'):''}</section>`}
  if(ve('notas'))h+=`<section><div class="fila"><h2>Diario</h2>${b('tab',d.texto?'Editar':'Escribir','lin','diario')}</div><p class="caja" style="white-space:pre-wrap">${d.texto?esc(d.texto):'<span class="sub">Nada escrito este día.</span>'}</p></section>`;
  return[cab,h];
},
entreno(){
  if(U.ses&&S.entrenos[U.ses])return V.sesion();
  const a=aj(),h=ymd(),lun=mas(h,-ds(h)),he=hechos(),act=abierto();
  const nEj=ejLista().length,R=rutLista();
  return[cabT('Entreno')+`<h2 style="margin:18px 0 4px">Mi semana</h2><p class="sub">Toca un día para poner su rutina, sus deportes y sus macros.</p><div style="margin-top:8px">${DIAS.map((n,i)=>{const fe=mas(lun,i),p=planSem(a,i),t=tipoDe(a,p.tipo),r=S.rutinas[p.rut],e=he.some(e=>e.fecha===fe)||depDe(fe).length;
   const l=[r?.nombre,...p.dep.map(x=>x.n+(x.min?' '+x.min+' min':''))].filter(Boolean),o=objTx(objT(a,p.tipo));
   return`<div class="li dsem ${fe===h?'hoy':''} ${e?'hecho':''}"><b aria-hidden="true">${n==='Miércoles'?'X':n[0]}</b>${b('dlg',`<b>${n}</b>${fe===h?'<span class="sub"> · Hoy</span>':''}<br><span class="sub" style="color:${l.length?'#fff':''}">${esc(l.join(' · '))||'Sin rutina ni deporte'}</span>${t||o?`<br><span class="sub num">${[t&&'Macros '+esc(t.n),o].filter(Boolean).join(': ')}</span>`:''}`,'txt','semana:'+i,e?`aria-description="Hecho esta semana"`:'')}${svg('der')}</div>`}).join('')}</div>`,
  (act?`<section class="vacio"><p><b>${esc(act.nombre)}</b> está a medias.</p>${b('ses','Seguir entrenando','pri',act.id)}</section>`:'')+
  `<section><div class="fila"><h2>Mis rutinas</h2>${nEj?b('dlg','Nueva rutina','lin','rutina:'):''}</div>${
   !nEj?`<div class="vacio"><h3>Empieza por tus ejercicios</h3><p>Escribe los que haces en tu gimnasio. Después los agrupas en rutinas y eliges los días.</p>${b('dlg','Añadir mis ejercicios','pri','varios')}</div>`:
   !R.length?`<div class="vacio"><p>Ya tienes ${nEj} ejercicio${nEj>1?'s':''}. Agrúpalos en una rutina.</p>${b('dlg','Crear mi primera rutina','pri','rutina:')}</div>`:
   `<div class="tapas">${R.map(r=>`<div class="tapa"><div class="img">${portada(r.nombre)}</div><button type="button" class="toca" data-a="dlg" data-v="rutina:${r.id}" aria-label="Editar ${esc(r.nombre)}"></button>${act?'':play('empieza',r.id,'Empezar '+r.nombre)}<button type="button" class="txt" data-a="dlg" data-v="rutina:${r.id}"><b>${esc(r.nombre)}</b><br><span class="sub">${r.ejercicios.length} ejercicio${r.ejercicios.length===1?'':'s'} · Editar</span></button></div>`).join('')}</div>`}
   ${!act&&nEj?b('empieza','Entreno libre, sin rutina','lin'):''}</section>
  <section><div class="fila"><h2>Mis ejercicios</h2>${nEj?b('dlg','Añadir','lin','varios'):''}</div>${ejFilas()||'<p class="sub">Todavía no hay ninguno.</p>'}</section>
  <section><h2>Entrenos hechos</h2>${he.slice(0,60).map(e=>filaE(e,1)).join('')||'<p class="sub">Aquí saldrá cada entreno que termines.</p>'}</section>`];
},
sesion(){
  const id=U.ses,e=S.entrenos[id];
  const tot=e.ejs.reduce((t,x)=>t+x.series.length,0),hec=e.ejs.reduce((t,x)=>t+x.series.filter(valida).length,0);
  return[`<div class="fila">${bi('sesSal','izq','Volver')}<div style="flex:1"></div>${b('dlg',e.fin?'Editar datos':'Terminar',e.fin?'':'pri','terminar')}</div><div class="disc">${portada(e.nombre)}</div><div style="text-align:center"><h1>${esc(e.nombre)}</h1><p class="sub">${esc(larga(e.fecha))}</p></div><div class="pista"><i id="pI" style="width:${tot?hec/tot*100:0}%"></i></div><div class="fila sub num"><span id="pT">${hec} de ${tot} series</span><span id="pM">${e.fin?(e.dur!=null?e.dur+' min':''):minutos(e)}</span></div>`,
  e.ejs.map((x,i)=>{const u=ultima(x.ej,id),una=x.tipo!=='kg';
   return`<div class="ejer"><div class="fila"><div><h3>${esc(x.nombre)}</h3><p class="sub">${[x.obj&&'Objetivo '+esc(x.obj),u&&'Última vez, '+corta(u.fecha)].filter(Boolean).join('. ')||'Primera vez que lo registras'}</p></div>${bi('dlg','x','Quitar '+x.nombre,'quitaEj:'+i)}</div>
   <div class="serie cab ${una?'una':''}"><span></span><span>Anterior</span>${una?'':'<span>kg</span>'}<span>${x.tipo==='tiempo'?'segundos':'reps'}</span><span>Hecha</span></div>
   ${x.series.map((s,j)=>{const p=u?.series[j],k=i+'-'+j;return`<div class="serie ${una?'una':''}"><b style="text-align:center">${j+1}</b>${p?b('igual',serieT(p,x.tipo),'ant num',k,`aria-label="Copiar la serie anterior: ${serieT(p,x.tipo)}"`):'<span class="cab">–</span>'}${una?'':`<input inputmode="decimal" data-s="${k}-kg" id="s${k}kg" aria-label="Kilos, serie ${j+1}" value="${s.kg!=null?f(s.kg,2):''}">`}<input inputmode="numeric" data-s="${k}-${x.tipo==='tiempo'?'seg':'reps'}" id="s${k}r" aria-label="${x.tipo==='tiempo'?'Segundos':'Repeticiones'}, serie ${j+1}" value="${(x.tipo==='tiempo'?s.seg:s.reps)??''}">${b('serieOk',svg('ok'),'ok',k,`aria-pressed="${!!s.ok}" aria-label="Serie ${j+1} hecha"`)}</div>`}).join('')}
   <div style="margin-top:6px">${b('serieMas','Añadir serie','lin',i)}${x.series.length>1?b('serieMenos','Quitar última','lin gris',i):''}</div></div>`}).join('')+
  `<div class="pila">${b('dlg','Añadir ejercicio','todo','sesEj')}${e.nota?`<p style="white-space:pre-wrap">${esc(e.nota)}</p>`:''}${e.fin?b('dlg','Borrar este entreno','lin','borraSes'):b('dlg','Terminar entreno','pri todo','terminar')+b('dlg','Descartar entreno','lin gris','borraSes')}</div>`];
},
comida(){
  const seg=`<div class="seg" style="margin:0 0 16px" role="group" aria-label="Qué ver">${[['dia','Mi día'],['cal','Calendario'],['plan','Mis macros']].map(([k,n])=>b('com',n,'',k,`style="flex:1 1 auto;padding-inline:6px" aria-pressed="${U.com===k}"`)).join('')}</div>`;
  if(U.com==='plan')return V.macros(seg);
  if(U.com==='cal')return V.calendario(seg);
  const a=aj(),o=objDe(U.dia),tm=tipoDe(ajEn(U.dia),planDe(U.dia).tipo)?.com,L=itemsDe(U.dia),t=suma(L);
  const con=a.momentos.map(m=>[m,L.filter(x=>x.m===m.id)]);const otros=L.filter(x=>!a.momentos.some(m=>m.id===x.m));if(otros.length)con.push([{id:'',n:'Otros'},otros]);
  const mac=[['kcal','Calorías (kcal)','','var(--luz)'],...MACS.map(([k,n,c])=>[k,n,' g',c])];
  const T=tipoDe(ajEn(U.dia),planDe(U.dia).tipo),faltan=mac.filter(([k])=>!o[k]);
  return[seg+navDia()+pildora()+`<div class="blo mac4">${mac.map(([k,n,u,c])=>{const v=t[k],x=o[k],q=x?Math.round(x)-Math.round(v):0;return`<div><span class="sub">${n}</span><span class="num"><b>${f(v)}</b>${x?` de ${f(x)}`:''}${u}</span>${x?`<div class="linea"><i style="width:${Math.min(100,v/x*100)}%;background:${c}"></i></div><span class="sub num">${q>0?`quedan ${f(q)}${u}`:q<0?`${f(-q)}${u} de más`:'objetivo cumplido'}</span>`:'<span class="sub">sin objetivo</span>'}</div>`}).join('')}</div>`+
   (faltan.length?`<p class="sub" style="margin:12px 0 10px">${faltan.length===4?(T?`La rutina «${esc(T.n)}» aún no tiene cifras.`:'Este día aún no tiene macros.')+' Ponlos y verás cuánto te queda de cada uno.':'Te falta el objetivo de '+faltan.map(x=>x[1].split(' ')[0].toLowerCase()).join(', ')+'.'}</p>${T?b('dlg','Poner mis macros','pri todo','tipo:'+T.id):b('com','Poner mis macros','pri todo','plan')}`:''),
  con.map(([m,l])=>{const s=suma(l),q=tm?.[m.id],de=k=>q?.[k]!=null?' de '+f(q[k]):'',ay=!l.length&&itemsDe(mas(U.dia,-1)).some(x=>x.m===m.id);return`<section class="caja" style="margin-bottom:0"><div class="fila"><div><h2>${esc(m.n)}</h2>${l.length||q?`<p class="sub num" style="white-space:normal">${l.length?f(s.kcal)+' kcal · ':''}P ${f(s.p)}${de('p')} · H ${f(s.c)}${de('c')} · G ${f(s.g)}${de('g')}</p>`:''}</div>${ay?b('repite','Como ayer','lin gris',m.id):''}${m.id?b('dlg','Añadir','','comer:'+m.id):''}</div>${l.map(x=>`<div class="li"><button type="button" class="txt" data-a="dlg" data-v="item:${x.id}"><b>${esc(x.n)}</b>${x.gr!=null?' '+f(x.gr,1)+'\u00a0g':''}<br><span class="sub num">P ${f(x.p,1)} · H ${f(x.c,1)} · G ${f(x.g,1)}</span></button><span class="num">${f(x.kcal)} kcal</span></div>`).join('')}</section>`}).join('')+
  `<section style="margin-top:34px"><div class="fila"><h2>Mis alimentos</h2><div style="flex:none">${b('dlg','Escanear','lin','escanea:')}${b('dlg','Nuevo','lin','alimento:')}</div></div>${Object.entries(S.alimentos).sort((a,b)=>a[1].n.localeCompare(b[1].n,'es')).map(([id,x])=>`<div class="li"><button type="button" class="txt" data-a="dlg" data-v="alimento:${id}"><b>${esc(x.n)}</b><br><span class="sub num">Por 100 g: ${f(x.kcal)} kcal · P ${f(x.p,1)} · H ${f(x.c,1)} · G ${f(x.g,1)}</span></button></div>`).join('')||'<p class="sub">Copia la etiqueta de lo que compras y lo tendrás siempre a mano.</p>'}</section>`];
},
calendario(seg){
  U.mes||=U.dia.slice(0,7);
  const h=ymd(),pri=U.mes+'-01',[y,m]=U.mes.split('-').map(Number),nD=new Date(y,m,0).getDate(),l=Array.from({length:nD},(_,i)=>mas(pri,i));
  const con=l.filter(d=>itemsDe(d).length),me=con.length?suma(con.map(d=>suma(itemsDe(d)))):null,mt=fch(pri).toLocaleDateString('es-ES',{month:'long',year:'numeric'});
  const D=macD(U.dia),pas=U.dia<h;
  const falta=(v,o,u)=>v>o?`${f(v-o)}${u} de más`:v===o?'justo':D.n||!pas?`${pas?'te quedaste a':'te quedan'} ${f(o-v)}${u}`:'sin apuntar';
  return[seg+`<div class="fila">${bi('mes','izq','Mes anterior',-1)}<h1 style="font-size:20px;text-align:center;flex:1" aria-live="polite">${mt[0].toUpperCase()+mt.slice(1)}</h1>${bi('mes','der','Mes siguiente',1)}</div>
   <div class="cal" style="margin-top:12px">${DIAS.map(n=>`<span class="sub" aria-hidden="true">${n==='Miércoles'?'X':n[0]}</span>`).join('')}${'<i></i>'.repeat(ds(pri))}${l.map(d=>{const x=macD(d);return`<button type="button" data-a="calDia" data-v="${d}" class="${d===h?'hoy':''}" aria-pressed="${d===U.dia}" aria-label="${esc(larga(d))}: ${esc(macTx(x))}"><span class="num">${+d.slice(8)}</span>${aro(x)}</button>`}).join('')}</div>`,
  `<section class="caja" id="calD"><div class="fila"><h2>${esc(larga(U.dia))}</h2>${b('calIr','Ver comidas','lin','','style="flex:none"')}</div>
   <div class="calg">${aro(D)}</div>
   <div style="text-align:center"><span class="big" style="font-size:34px">${f(D.t.kcal)}</span> <span class="sub">kcal${D.o.kcal?' de '+f(D.o.kcal):''}</span>${D.o.kcal?`<p class="sub">${f(D.t.kcal/D.o.kcal*100)} % · ${falta(D.t.kcal,D.o.kcal,' kcal')}</p>`:''}</div>
   <div style="margin-top:12px">${MACS.map(([k,n,c])=>`<div class="li"><i class="pt" style="background:${c}"></i><div><b>${n}</b>${D.o[k]?`<br><span class="sub">${falta(D.t[k],D.o[k],' g')}</span>`:'<br><span class="sub">sin objetivo</span>'}</div><span class="num" style="text-align:right"><b>${f(D.t[k])}</b>${D.o[k]?` de ${f(D.o[k])} g<br><span class="sub">${f(D.t[k]/D.o[k]*100)} %</span>`:' g'}</span></div>`).join('')}</div>
   ${D.o.kcal&&MACS.every(([k])=>D.o[k])?'':`<div style="margin-top:8px">${b('com','Poner los macros que faltan','','plan')}</div>`}</section>
  <section><h2>Cómo se lee</h2><p class="sub" style="margin-top:6px">La rueda son las calorías: la vuelta entera es el 100\u00a0% de tu objetivo de ese día. Cada barra es un macro y se llena según lo que llevas. En blanco, lo que te pasas.</p><div class="ley">${MACS.map(([,n,c])=>`<span><i class="pt" style="background:${c}"></i>${n}</span>`).join('')}<span><i class="pt" style="background:none;border:3px solid var(--luz)"></i>Calorías</span></div></section>
  ${me?`<section><h2>Media del mes</h2><div class="blo" style="margin-top:12px">${[['Calorías',me.kcal,' kcal'],...MACS.map(([k,n])=>[n,me[k],' g'])].map(([n,v,u])=>`<div><span class="sub">${n}</span><b class="v num">${f(v/con.length)+u}</b></div>`).join('')}</div><p class="sub" style="margin-top:8px">Media de ${con.length===1?'1 día con comidas apuntadas':con.length+' días con comidas apuntadas'}.</p></section>`:''}`];
},
agenda(){
  U.mes||=U.dia.slice(0,7);
  const h=ymd(),pri=U.mes+'-01',[y,m]=U.mes.split('-').map(Number),l=Array.from({length:new Date(y,m,0).getDate()},(_,i)=>mas(pri,i)),mt=fch(pri).toLocaleDateString('es-ES',{month:'long',year:'numeric'});
  const T=tarDe(U.dia),atras=tarAtras(),fut=Object.keys(S.dias).filter(d=>d>h&&d!==U.dia&&tarPend(d)).sort().slice(0,20);
  const grupo=(d,l)=>`<p class="sub" style="margin-top:14px">${esc(larga(d))}</p>`+l.filter(x=>!x.ok).map(x=>filaT(d,x)).join('');
  return[`<div class="fila">${bi('mes','izq','Mes anterior',-1)}<h1 style="font-size:20px;text-align:center;flex:1" aria-live="polite">${mt[0].toUpperCase()+mt.slice(1)}</h1>${bi('mes','der','Mes siguiente',1)}</div>
   <div class="cal ag" style="margin-top:12px">${DIAS.map(n=>`<span class="sub" aria-hidden="true">${n==='Miércoles'?'X':n[0]}</span>`).join('')}${'<i></i>'.repeat(ds(pri))}${l.map(d=>{const t=tarDe(d),p=tarPend(d);return`<button type="button" data-a="calDia" data-v="${d}" class="${d===h?'hoy':''}" aria-pressed="${d===U.dia}" aria-label="${esc(larga(d))}: ${p?p+(p===1?' cosa pendiente':' cosas pendientes'):t.length?'todo hecho':'nada apuntado'}"><span class="num">${+d.slice(8)}</span><span class="pun">${t.slice(0,3).map(x=>`<i class="${x.ok?'ya':''}"></i>`).join('')}</span></button>`}).join('')}</div>${U.mes===h.slice(0,7)&&U.dia===h?'':`<div style="text-align:center">${b('agHoy','Volver a hoy','lin')}</div>`}`,
  `<section class="caja lista" id="calD"><h2>${U.dia===h?'Hoy, ':''}${U.dia===h?esc(larga(U.dia)).toLowerCase():esc(larga(U.dia))}</h2>${T.map(x=>filaT(U.dia,x)).join('')||'<p class="sub" style="margin:8px 0">Nada apuntado.</p>'}${b('dlg','Apuntar algo','todo pri','tarea:'+U.dia+':','style="margin-top:12px"')}</section>
  ${atras.length?`<section><h2>Sin hacer de días anteriores</h2>${atras.slice(-10).map(d=>grupo(d,tarDe(d))).join('')}</section>`:''}
  <section><h2>Próximos días</h2>${fut.map(d=>grupo(d,tarDe(d))).join('')||'<p class="sub" style="margin-top:6px">Nada pendiente. Toca un día del calendario para apuntar algo.</p>'}</section>`];
},
macros(seg){
  const a=aj(),wd=ds(ymd());
  return[seg+`<h1>Mis macros</h1><p class="sub" style="margin-top:4px">Toca un día para elegir su rutina de macros.</p><div style="margin-top:8px">${DIAS.map((n,i)=>{const t=tipoDe(a,a.plan[i]?.tipo),o=objTx(objT(a,t?.id));return`<div class="li dsem ${i===wd?'hoy':''}"><b aria-hidden="true">${n==='Miércoles'?'X':n[0]}</b>${b('dlg',`<b>${n}</b>${i===wd?'<span class="sub"> · Hoy</span>':''}<br><span class="sub" style="color:${t?'#fff':'var(--luz)'}">${t?esc(t.n):'Elegir rutina'}</span>${o?`<br><span class="sub num">${o}</span>`:''}`,'txt','semMac:'+i)}${svg('der')}</div>`}).join('')}</div>`,
  `<section><div class="fila"><h2>Mis rutinas de macros</h2>${b('dlg','Nueva rutina','lin','tipo:')}</div>${a.tipos.length?`<div class="tapas">${a.tipos.map(t=>{const d=DIAS.map((n,i)=>a.plan[i]?.tipo===t.id&&(n==='Miércoles'?'X':n[0])).filter(Boolean).join(' '),o=objT(a,t.id);return`<div class="tapa"><div class="img">${portada(t.n,'m')}</div><button type="button" class="toca" data-a="dlg" data-v="tipo:${t.id}" aria-label="Editar ${esc(t.n)}"></button><button type="button" class="txt" data-a="dlg" data-v="tipo:${t.id}"><b>${esc(t.n)}</b><br><span class="sub">${hay(t.obj)?o.kcal?f(o.kcal)+' kcal':'Con macros':'Sin macros aún'}${d?' · '+d:''}</span><br><span class="sub">Editar</span></button></div>`}).join('')}</div>`:`<div class="vacio"><p>Crea una por cada clase de día: descanso, pierna, torso…</p>${b('dlg','Crear mi primera rutina','pri','tipo:')}</div>`}</section>
  <section><div class="fila"><h2>Objetivos generales</h2>${b('dlg','Cambiar','lin','objetivos')}</div><p class="sub">Se usan en los días sin rutina y en lo que una rutina deje vacío.</p><p class="caja num" style="margin-top:12px;white-space:normal">${objTx(a.obj)||'<span class="sub">Sin poner.</span>'}</p></section>`];
},
avances(){
  const h=ymd(),des=mas(h,1-U.rango),he=hechos();
  const med=(fn,ini)=>{let l=[];for(let i=0;i<7;i++){const v=fn(mas(ini,i));if(v!=null)l.push(v)}return l.length?l.reduce((a,b)=>a+b)/l.length:null};
  const kc=d=>itemsDe(d).length?suma(itemsDe(d)).kcal:null,pr=d=>itemsDe(d).length?suma(itemsDe(d)).p:null,hc=d=>itemsDe(d).length?suma(itemsDe(d)).c:null;
  const A=mas(h,-6),B=mas(h,-13),nE=(i)=>he.filter(e=>e.fecha>=i&&e.fecha<=mas(i,6)).length;
  const tot=(fn,ini)=>{let t=0;for(let i=0;i<7;i++)t+=fn(mas(ini,i))||0;return t},kgD=d=>he.filter(e=>e.fecha===d).reduce((t,e)=>t+vol(e),0);
  const filas=[['Entrenos',nE(A),nE(B),x=>f(x)],['Kilos movidos',tot(kgD,A),tot(kgD,B),x=>f(x)],['Deporte',tot(minDep,A),tot(minDep,B),x=>f(x)+' min'],['Pasos al día',med(pasosDe,A),med(pasosDe,B),x=>f(x)],['Sueño por noche',med(d=>dia(d).sueno?.h,A),med(d=>dia(d).sueno?.h,B),hm],['kcal al día',med(kc,A),med(kc,B),x=>f(x)],['Proteína al día',med(pr,A),med(pr,B),x=>x==null?'–':f(x)+' g'],['Hidratos al día',med(hc,A),med(hc,B),x=>x==null?'–':f(x)+' g'],['Peso',med(d=>dia(d).peso,A),med(d=>dia(d).peso,B),x=>x==null?'–':f(x,1)+' kg']];
  const con=ejLista().filter(x=>he.some(e=>e.ejs.some(y=>y.ej===x.id&&y.series.some(valida))));
  if(!con.some(x=>x.id===U.gEj))U.gEj=con[0]?.id||'';
  const ej=S.ejercicios[U.gEj],T=ej?.tipo;
  const pts=ej?he.filter(e=>e.fecha>=des).reverse().flatMap(e=>{const s=e.ejs.filter(y=>y.ej===U.gEj).flatMap(y=>y.series.filter(valida));if(!s.length)return[];const v=U.gMet==='vol'&&T==='kg'?s.reduce((a,x)=>a+(x.kg||0)*x.reps,0):Math.max(...s.map(x=>T==='kg'?x.kg||0:T==='reps'?x.reps:x.seg));return[{x:e.fecha,y:v}]}):[];
  const serie=fn=>{const l=[];for(let d=des;d<=h;d=mas(d,1)){const y=fn(d);if(y!=null)l.push({x:d,y})}return l};
  const G=[],caja=(t,o)=>{if(!o.pts.length)return'';G.push(o);return`<section class="caja" style="margin-bottom:12px"><h3>${esc(t)}</h3><p class="sub" id="le${G.length-1}" aria-live="polite"></p><svg class="gr" data-g="${G.length-1}" role="img" aria-label="${esc(t)}"></svg><details><summary>Ver los datos</summary><table><tr><th>Fecha<th>${esc(t)}</tr>${o.pts.slice().reverse().map(p=>`<tr><td>${corta(p.x)}<td>${o.fmt(p.y)}</tr>`).join('')}</table></details></section>`};
  const marcas=con.map(x=>{let m=null;for(const e of he)for(const y of e.ejs)if(y.ej===x.id)for(const s of y.series.filter(valida)){const v=x.tipo==='kg'?[s.kg||0,s.reps]:[s.reps??s.seg,0];if(!m||v[0]>m.v[0]||v[0]===m.v[0]&&v[1]>m.v[1])m={v,s,fe:e.fecha}}return m&&[x,m]}).filter(Boolean);
  const a=aj();
  const dps={};for(let d=des;d<=h;d=mas(d,1))for(const x of depDe(d)){const y=dps[norm(x.n)]??={n:x.n,v:0,min:0,km:0};y.v++;y.min+=x.min||0;y.km+=x.km||0}
  const M=k=>d=>objDe(d)[k];
  const cuerpo=`<section><h2>Últimos 7 días</h2><div class="blo">${filas.map(([n,x,y,g])=>`<div><span class="sub">${n}</span><b class="v num">${g(x)}</b><span class="sub">Antes ${g(y)}</span></div>`).join('')}</div><p class="sub" style="margin-top:8px">Entrenos, kilos y deporte son totales; el resto, medias de los días con dato. «Antes» son los 7 días anteriores.</p></section>
  <div class="seg" style="margin-bottom:24px" role="group" aria-label="Periodo de las gráficas">${[[30,'30 días'],[90,'90 días'],[365,'1 año']].map(([n,t])=>b('rango',t,'',n,`aria-pressed="${U.rango===n}"`)).join('')}</div>`+
  (con.length?`<section><h2>Fuerza</h2><div class="g2" style="margin:10px 0"><select id="gEj" aria-label="Ejercicio">${con.map(x=>`<option value="${x.id}" ${x.id===U.gEj?'selected':''}>${esc(x.nombre)}</option>`).join('')}</select>${T==='kg'?`<select id="gMet" aria-label="Qué mirar"><option value="max">Peso máximo</option><option value="vol" ${U.gMet==='vol'?'selected':''}>Volumen (kg × reps)</option></select>`:''}</div>${caja(ej.nombre,{pts,c:'--luz',tipo:'linea',fmt:y=>f(y,1)+(T==='kg'?' kg':T==='reps'?' rep':' s')})||'<p class="sub">Sin sesiones en este periodo.</p>'}</section>
  <section><h2>Mis marcas</h2><table class="caja" style="display:table;border-collapse:separate;border-spacing:0"><tr><th>Ejercicio<th>Mejor serie<th>Fecha</tr>${marcas.map(([x,m])=>`<tr><td>${esc(x.nombre)}<td><b>${serieT(m.s,x.tipo)}</b><td>${corta(m.fe)}</tr>`).join('')}</table></section>`:`<section class="vacio"><h3>Tu fuerza saldrá aquí</h3><p>Termina tu primer entreno y verás la evolución de cada ejercicio y tus marcas.</p>${b('tab','Ir a Entreno','pri','entreno')}</section>`)+
  (hay(dps)?`<section style="margin-bottom:12px"><h2>Mis deportes</h2><table class="caja" style="display:table;border-collapse:separate;border-spacing:0"><tr><th>Deporte<th>Veces<th>Tiempo<th>km</tr>${Object.values(dps).sort((a,b)=>b.min-a.min).map(x=>`<tr><td>${esc(x.n)}<td>${x.v}<td>${x.min<60?f(x.min)+' min':hm(x.min/60)}<td>${x.km?f(x.km,1):'–'}</tr>`).join('')}</table></section>`:'')+
  caja('Minutos de deporte',{pts:serie(minDep),c:'--luz',tipo:'barras',fmt:y=>f(y)+' min'})+
  caja('Peso corporal',{pts:serie(d=>dia(d).peso),c:'--luz',tipo:'linea',meta:M('peso'),fmt:y=>f(y,1)+' kg'})+
  caja('Pasos',{pts:serie(pasosDe),c:'--luz',tipo:'barras',meta:M('pasos'),fmt:y=>f(y)})+
  caja('Horas de sueño',{pts:serie(d=>dia(d).sueno?.h),c:'--luz',tipo:'barras',meta:M('sueno'),fmt:hm})+
  caja('Calorías',{pts:serie(kc),c:'--luz',tipo:'barras',meta:M('kcal'),fmt:y=>f(y)+' kcal'})+
  caja('Proteína',{pts:serie(pr),c:'--luz',tipo:'barras',meta:M('p'),fmt:y=>f(y)+' g'})+
  a.registros.map(r=>caja(r.n,{pts:serie(d=>dia(d).reg?.[r.id]),c:'--luz',tipo:'linea',meta:r.meta,fmt:y=>f(y,2)+' '+r.u})).join('');
  return[cabT('Avances'),cuerpo,()=>graficas(G)];
},
diario(){
  const d=dia(U.dia),q=norm(U.busca);
  const esc5=(k,t,a,z)=>`<div><span class="sub">${t}</span><div class="esc">${[1,2,3,4,5].map(n=>b('nota5',n,'',k+':'+n,`aria-pressed="${d[k]===n}" aria-label="${t} ${n} de 5"`)).join('')}</div><div class="fila sub" style="font-size:13px"><span>${a}</span><span>${z}</span></div></div>`;
  return[navDia(),`<section class="pila caja"><label for="dTexto">Cómo ha ido el día<textarea id="dTexto" rows="6">${esc(d.texto||'')}</textarea></label>${esc5('animo','Ánimo','Mal','Muy bien')}${esc5('energia','Energía','Sin fuerzas','A tope')}
   <div class="li"><div><b>Sueño</b>${d.sueno?.q?`<br><span class="sub">Calidad ${d.sueno.q} de 5</span>`:''}</div><span class="num">${hm(d.sueno?.h)}</span>${bi('dlg','lap','Cambiar sueño','sueno')}</div></section>
   <section><h2 style="margin-bottom:10px">Días anteriores</h2><input id="dBusca" type="search" placeholder="Buscar en mi diario" aria-label="Buscar en mi diario" value="${esc(U.busca)}"><div id="dLista">${listaDiario(q)}</div></section>`];
},
ajustes(){
  const a=aj(),o=a.obj,ve=[...DISCOS.map(x=>[x[0],'Disco de '+x[1].toLowerCase()]),['entreno','Entreno y deporte'],['registros','Pasos, sueño, peso y registros'],['tareas','Cosas que hacer'],['notas','Diario']];
  const ob=[['kcal','Calorías',x=>f(x)+' kcal'],['p','Proteína',x=>f(x)+' g'],['c','Hidratos',x=>f(x)+' g'],['g','Grasa',x=>f(x)+' g'],['pasos','Pasos',x=>f(x)],['sueno','Sueño',hm],['peso','Peso',x=>f(x,1)+' kg']];
  return[`<div class="fila">${bi('ajSal','izq','Volver')}<div style="flex:1"><h1>Ajustes</h1></div></div>`,
  `<section><h2>Macros de cada día</h2><p class="sub" style="margin:4px 0 12px">Tus rutinas de macros y tu semana están en Comida.</p>${b('irMac','Abrir mis macros','todo')}</section>
  <section><div class="fila"><h2>Objetivos generales</h2>${b('dlg','Cambiar','lin','objetivos')}</div><p class="sub" style="margin-bottom:12px">Para los días sin rutina de macros y para lo que una rutina deje vacío.</p><table class="caja" style="border-collapse:separate;border-spacing:0">${ob.map(([k,n,g])=>`<tr><td>${n}<td>${o[k]?g(o[k]):'Sin poner'}</tr>`).join('')}</table></section>
  <section><div class="fila"><h2>Mis comidas del día</h2>${b('dlg','Añadir','lin','momento:')}</div>${a.momentos.map((m,i)=>`<div class="li"><button type="button" class="txt" data-a="dlg" data-v="momento:${m.id}"><b>${esc(m.n)}</b></button>${i?bi('momSube','sub','Subir '+m.n,i):''}</div>`).join('')}</section>
  <section><div class="fila"><h2>Mis registros</h2>${b('dlg','Añadir','lin','registro:')}</div>${a.registros.map(r=>`<div class="li"><button type="button" class="txt" data-a="dlg" data-v="registro:${r.id}"><b>${esc(r.n)}</b><br><span class="sub">${esc(r.u)}${r.meta?', objetivo '+f(r.meta,2):''}</span></button></div>`).join('')||'<p class="sub">Lo que quieras seguir cada día: agua, cintura, creatina, cardio…</p>'}</section>
  <section><h2>Qué ver en Hoy</h2>${ve.map(([k,n])=>`<label class="chk"><input type="checkbox" data-ver="${k}" id="ver-${k}" ${a.ocultos.includes(k)?'':'checked'}>${n}</label>`).join('')}</section>
  <section><h2>Atajos del iPhone</h2><p class="sub" style="margin-top:4px">Para que suenen alarmas y para traer tus pasos de Salud. Se crean una vez.</p>${Object.entries(ATAJOS).map(([k,x])=>`<div class="li"><button type="button" class="txt" data-a="atajo" data-v="${k}"><b>${x.t}</b><br><span class="sub">${atOk(k)?'Listo':'Sin crear: ver los pasos'}</span></button>${svg('der')}</div>`).join('')}</section>
  <section class="pila"><h2>Copia de mis datos</h2><p class="sub">Un archivo con todo lo apuntado. Sirve para guardarlo o pasarlo a otro móvil.</p>${b('exporta','Guardar copia','todo')}<label for="impo">Cargar una copia<input type="file" id="impo" accept=".json,application/json"></label></section>
  <section><h2>De dónde salen los macros</h2><p class="sub" style="margin-top:6px">La lista de alimentos usa valores por 100 g de USDA FoodData Central (SR Legacy), del Departamento de Agricultura de EE. UU. Sus hidratos incluyen la fibra; las etiquetas españolas la ponen aparte. En productos envasados, usa la etiqueta y créalos en Mis alimentos.</p></section>`];
}};
const minutos=e=>Math.max(0,Math.floor((Date.now()-e.inicio)/6e4))+' min';
const resumen=e=>{const n=e.ejs.reduce((t,x)=>t+x.series.filter(valida).length,0),v=vol(e),m=e.dur;return[`${n} serie${n===1?'':'s'}`,v&&f(v)+' kg movidos',m&&m+' min'].filter(Boolean).join(' · ')};
const filaE=(e,fe)=>`<div class="li">${mini(e.nombre)}<button type="button" class="txt" data-a="ses" data-v="${e.id}"><b>${esc(e.nombre)}</b><br><span class="sub">${fe===1?corta(e.fecha)+' · ':''}${resumen(e)}</span></button></div>`;
const TIPOS={kg:'Peso y repeticiones',reps:'Solo repeticiones',tiempo:'Tiempo'};
const ejFilas=()=>{const g={};ejLista().forEach(x=>(g[x.grupo||'Sin grupo']??=[]).push(x));return Object.keys(g).sort((a,b)=>a.localeCompare(b,'es')).map(k=>`<p class="sub" style="margin-top:14px">${esc(k)}</p>`+g[k].map(x=>`<div class="li">${mini(x.nombre)}<button type="button" class="txt" data-a="dlg" data-v="ejercicio:${x.id}"><b>${esc(x.nombre)}</b><br><span class="sub">${TIPOS[x.tipo]}</span></button></div>`).join('')).join('')};
const listaDiario=q=>Object.entries(S.dias).filter(([,d])=>d.texto&&norm(d.texto).includes(q)).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,100).map(([k,d])=>`<div class="li"><button type="button" class="txt" data-a="irDia" data-v="${k}"><b>${esc(larga(k))}</b><br><span style="display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">${esc(d.texto)}</span></button></div>`).join('')||`<p class="sub" style="margin-top:12px">${q?'Nada con esas palabras.':'Lo que escribas cada día quedará aquí.'}</p>`;

/* ───────── gráficas ───────── */
let obs;
function graficas(G){
  obs?.disconnect();obs=new ResizeObserver(l=>l.forEach(e=>traza(e.target,G[e.target.dataset.g])));$$('svg.gr').forEach(s=>obs.observe(s));
}
function traza(el,o){
  if(!o)return;const W=el.clientWidth,H=180,B=H-24,ar=16,h=ymd(),des=mas(h,1-U.rango),t0=+fch(des),dia1=864e5;
  const mt=typeof o.meta==='function'?d=>+o.meta(d)||0:()=>+o.meta||0,ms=Array.from({length:U.rango},(_,i)=>mt(mas(des,i))),mp=ms.filter(Boolean);
  let mx=Math.max(...o.pts.map(p=>p.y),...mp,0),mn=o.tipo==='barras'?0:Math.min(...o.pts.map(p=>p.y),...mp);
  if(o.tipo==='linea'){const g=(mx-mn)||mx*.1||1;mx+=g*.12;mn=Math.max(0,mn-g*.12)}if(!mx)mx=1;
  const dA=(W-12)/U.rango,X=d=>6+(Math.round((fch(d)-t0)/dia1)+.5)*dA,Y=v=>B-(v-mn)/(mx-mn)*(B-ar);
  let s=`<line x1="0" x2="${W}" y1="${B}" y2="${B}" stroke="var(--line)"/>`;
  const ob=ms.flatMap((v,i)=>{if(!v||v===ms[i-1])return[];let n=1;while(ms[i+n]===v)n++;return`M${6+i*dA} ${Y(v)}h${n*dA}`});
  if(ob.length)s+=`<path d="${ob.join('')}" fill="none" stroke="var(--sub)" stroke-width="1.5"${ob.length===1?' stroke-dasharray="4 4"':''}/>`;
  if(o.tipo==='barras'){const w=Math.max(1.5,Math.min(24,dA-2));s+=o.pts.map((p,i)=>{const y=Y(p.y),r=Math.min(4,w/2,(B-y));return`<path data-i="${i}" fill="url(#gb)" d="M${X(p.x)-w/2} ${B}V${y+r}q0 ${-r} ${r} ${-r}h${w-2*r}q${r} 0 ${r} ${r}V${B}z"/>`}).join('')}
  else s+=(o.pts.length>1?`<path fill="url(#ga)" d="M${X(o.pts[0].x)} ${B}L${o.pts.map(p=>X(p.x)+' '+Y(p.y)).join('L')}L${X(o.pts[o.pts.length-1].x)} ${B}z"/>`:'')+`<polyline fill="none" stroke="var(${o.c})" stroke-width="2" stroke-linejoin="round" points="${o.pts.map(p=>X(p.x)+','+Y(p.y)).join(' ')}"/>`+o.pts.map((p,i)=>`<circle data-i="${i}" cx="${X(p.x)}" cy="${Y(p.y)}" r="${o.pts.length>60?2.5:4}" fill="var(${o.c})" stroke="#1d0f14" stroke-width="${o.pts.length>60?0:2}"/>`).join('');
  s+=`<line class="cur" y1="${ar}" y2="${B}" stroke="var(--ink)" visibility="hidden"/><text x="0" y="${H-6}">${corta(des)}</text><text x="${W}" y="${H-6}" text-anchor="end">Hoy</text>`;
  el.innerHTML=s;const le=$('#le'+el.dataset.g);
  const pone=i=>{const p=o.pts[i];le.textContent=`${corta(p.x)}: ${o.fmt(p.y)}${mt(p.x)?` (objetivo ${o.fmt(mt(p.x))})`:''}`;return p};
  pone(o.pts.length-1);
  el.onpointermove=el.onpointerdown=e=>{const x=e.clientX-el.getBoundingClientRect().left;let m=0;o.pts.forEach((p,i)=>{if(Math.abs(X(p.x)-x)<Math.abs(X(o.pts[m].x)-x))m=i});const p=pone(m),c=$('.cur',el);c.setAttribute('x1',X(p.x));c.setAttribute('x2',X(p.x));c.setAttribute('visibility','visible')};
  el.onpointerleave=()=>{pone(o.pts.length-1);$('.cur',el).setAttribute('visibility','hidden')};
}

/* ───────── pintar ───────── */
let sucio=false;
function pinta(){
  if(modo==='cargando')return;sucio=false;obs?.disconnect();
  const[c,m,fin]=V[U.tab]();document.body.dataset.v=U.tab==='entreno'&&U.ses?'sesion':U.tab;$('#cab').innerHTML=`<div class="w">${c}</div>`;$('#vista').innerHTML=m;
  $('#nav').innerHTML=TABS.map(([k,n])=>b('tab',svg(k)+n,'',k,U.tab===k?'aria-current="page"':'')).join('');fin?.();
}
const ocupado=()=>!!AN||$('#dlg').open||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
const pintaSiPuede=()=>ocupado()?sucio=true:pinta();
addEventListener('focusout',()=>setTimeout(()=>sucio&&!ocupado()&&pinta(),50));
const ve=t=>{vuelca();U.tab=t;pinta();scrollTo(0,0);if(matchMedia('(prefers-reduced-motion:no-preference)').matches)for(const e of[$('#cab .w'),$('#vista')])e?.animate?.([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:340,easing:'cubic-bezier(.2,.8,.2,1)'})};
setInterval(()=>{const h=ymd();if(h!==hoyVisto){if(U.dia===hoyVisto)U.dia=h;hoyVisto=h;pintaSiPuede()}},30000);

/* ───────── ventanas ───────── */
const campo=(id,t,v='',ex='')=>`<label for="${id}">${t}<input id="${id}" value="${esc(v??'')}" autocomplete="off" ${ex}></label>`;
const cn=(id,t,v,ex='')=>campo(id,t,v==null?'':f(v,2).replace(/\./g,''),'inputmode="decimal" data-n '+ex);
const val=id=>$('#'+id)?.value.trim()??'';
function lee(...ids){const r={};let mal;for(const i of ids){const e=$('#'+i),n=num(e.value);e.setAttribute('aria-invalid',Number.isNaN(n));if(Number.isNaN(n))mal??=e;r[i]=n}if(mal){mal.focus();toast('Ese número no es válido.');return null}return r}
// Atajos copia «7350», «7.350» o «7350,0»: los puntos separan miles y la coma decimales
const enteroDe=t=>{t=t.replace(/[^\d.,]/g,'');if(/^\d+\.\d{1,2}$/.test(t)||/^\d+\.\d{4,}$/.test(t))return Math.round(+t);const m=t.replace(/\./g,'').replace(',','.');return m&&Number.isFinite(+m)?Math.round(+m):null};
const pide=(id,t)=>{const e=$('#'+id);if(e.value.trim()!=='')return true;e.setAttribute('aria-invalid',true);e.focus();toast(t);return false};
const diaPon=o=>pon('dias',U.dia,{...dia(U.dia),...o});
const grupos=()=>[...new Set(ejLista().map(x=>x.grupo).filter(Boolean).concat(['Pecho','Espalda','Hombro','Bíceps','Tríceps','Pierna','Glúteo','Abdomen','Cardio']))];
const dGrupos=()=>`<datalist id="grs">${grupos().map(g=>`<option value="${esc(g)}">`).join('')}</datalist>`;
const sTipo=v=>`<label for="eT">Qué se apunta en cada serie<select id="eT">${Object.entries(TIPOS).map(([k,t])=>`<option value="${k}" ${k===v?'selected':''}>${t}</option>`).join('')}</select></label>`;
let R=null,RC=null; // borrador de rutina y copia para duplicar
let P=null; // borrador de deportes previstos
const DEPS=['Baloncesto','Boxeo','Caminar','Ciclismo','Correr','Crossfit','Fútbol','Kickboxing','Muay Thai','Natación','Pádel','Pilates','Senderismo','Tenis','Yoga'];
const dDep=()=>{const u=new Map();for(const x of [...Object.values(S.dias).flatMap(d=>d.dep||[]),...Object.values(aj().plan).flatMap(p=>p?.dep||[]),...DEPS.map(n=>({n}))])if(!u.has(norm(x.n)))u.set(norm(x.n),x.n);return`<datalist id="dps">${[...u.values()].map(n=>`<option value="${esc(n)}">`).join('')}</datalist>`};
const pPinta=()=>{$('#wL').innerHTML=P.map((x,i)=>`<div class="fila" style="align-items:flex-end"><div>${campo('pn'+i,'Deporte',x.n,'list="dps" data-p="n" placeholder="Natación"')}</div><div style="flex:0 0 84px">${campo('pm'+i,'Minutos',x.min,'inputmode="numeric" data-p="min"')}</div>${bi('pQuita','x','Quitar deporte',i)}</div>`).join('')};
const planVer=()=>{const a=aj(),t=val('wT');$('#wO').textContent=objTx(objT(a,t))||'Sin objetivos puestos todavía.';$('#wM').textContent=t?'Editar esta rutina de macros':'Crear rutina de macros nueva';if($('#wB'))$('#wB').textContent=val('wR')?'Editar sus ejercicios':'Crear rutina nueva'};
const selMac=v=>`<label for="wT">Rutina de macros<select id="wT"><option value="">Sin rutina: objetivos generales</option>${aj().tipos.map(t=>`<option value="${t.id}" ${t.id===v?'selected':''}>${esc(t.n)}</option>`).join('')}</select></label><div><p class="sub" id="wO"></p>${b('diaTipo','','lin','','id="wM"')}</div>`;
const planF=p=>{P=copia(p.dep);return`${selMac(p.tipo)}
 <label for="wR">Rutina de ejercicios<select id="wR"><option value="">Sin rutina</option>${rutLista().map(r=>`<option value="${r.id}" ${p.rut===r.id?'selected':''}>${esc(r.nombre)}</option>`).join('')}</select></label><div>${b('diaRut','','lin','','id="wB"')}</div>
 <h3>Deportes</h3><div id="wL" class="pila"></div>${b('pMas','Añadir deporte','todo')}${dDep()}`};
const planLee=()=>{const l=P.map(x=>({id:x.id,n:String(x.n||'').trim(),min:x.min===''||x.min==null?null:num(x.min)}));for(const[i,x]of l.entries()){if(Number.isNaN(x.min)){$('#pm'+i).focus();toast('Esos minutos no son un número.');return null}if(!x.n&&x.min!=null){$('#pn'+i).focus();toast('Escribe qué deporte es.');return null}}return{tipo:val('wT')||null,rut:val('wR')||null,dep:l.filter(x=>x.n)}};
const diasChk=fn=>`<fieldset style="border:0;padding:0;margin:0"><legend class="sub">Días que toca</legend><div class="sem">${DIAS.map((n,i)=>`<label class="chk" style="flex-direction:column;gap:4px;justify-content:center"><input type="checkbox" id="rw${i}" aria-label="${n}" ${fn(i)?'checked':''}>${n==='Miércoles'?'X':n[0]}</label>`).join('')}</div></fieldset>`;
const objF=(o,g={})=>{const c=(id,t,k)=>cn(id,t,o[k],g[k]?`placeholder="${f(g[k],2)}"`:'');return`<div class="g2">${c('oK','Calorías (kcal)','kcal')}${c('oP','Proteína (g)','p')}${c('oC','Hidratos (g)','c')}${c('oG','Grasa (g)','g')}</div><p class="sub" id="oX" hidden></p><div class="g2">${c('oS','Pasos','pasos')}${c('oH','Sueño (horas)','sueno')}`};
const repF=c=>aj().momentos.map((m,i)=>`<div><b>${esc(m.n)}</b><div class="g3">${[['p','Proteína'],['c','Hidratos'],['g','Grasa']].map(([k,n])=>cn('k'+k+i,n,c?.[m.id]?.[k],`aria-label="${n} de ${esc(m.n)}"`)).join('')}</div></div>`).join('');
const repLee=()=>aj().momentos.map((m,i)=>[m.id,...['p','c','g'].map(k=>num(val('k'+k+i)))]);
const repSuma=()=>repLee().reduce((t,x)=>t.map((v,i)=>v+(x[i+1]||0)),[0,0,0]);
const repVer=()=>{if(!$('#mX'))return;const t=repSuma(),o=['oP','oC','oG'].map(i=>num(val(i))),hayR=t.some(Boolean);$('#mX').textContent=hayR?'Repartido: '+['P','H','G'].map((n,i)=>`${n} ${f(t[i])}${o[i]?' de '+f(o[i]):''}`).join(' · '):'';$('#mU').hidden=!hayR};
// Reglamento (UE) 1169/2011, anexo XIV: 4 kcal/g proteína e hidratos, 9 kcal/g grasa
const objK=()=>{const[p,c,g]=['oP','oC','oG'].map(i=>num(val(i))),e=$('#oX');if(e.hidden=!(p!=null&&c!=null&&g!=null&&!Number.isNaN(p+c+g)))return;e.textContent=`Esos macros suman ${f(p*4+c*4+g*9)} kcal (4 por gramo de proteína y de hidratos, 9 de grasa).`};
let A=null; // alimento elegido
const macrosDe=(x,g)=>({kcal:x.kcal*g/100,p:x.p*g/100,c:x.c*g/100,g:x.g*g/100});
const catalogo=()=>[...Object.entries(S.alimentos).map(([id,x])=>({k:'m:'+id,...x,src:x.fuente||'De mis alimentos'})),...USDA.map((u,i)=>({k:'u:'+i,n:u[0],kcal:u[1],p:u[2],c:u[3],g:u[4],src:'USDA: '+u[5]}))];
const usados=()=>{const c={};Object.values(S.comidas).forEach(d=>d.items.forEach(x=>x.k&&(c[x.k]=(c[x.k]||0)+1)));return c};
const aRes=()=>{const q=norm(val('aQ')).split(/\s+/).filter(Boolean),c=usados();let l=catalogo().filter(x=>q.every(w=>norm(x.n).includes(w)));l.sort((a,b)=>(c[b.k]||0)-(c[a.k]||0)||a.n.localeCompare(b.n,'es'));$('#aL').innerHTML=l.slice(0,40).map(x=>`<div class="li"><button type="button" class="txt" data-a="elige" data-v="${esc(x.k)}"><b>${esc(x.n)}</b><br><span class="sub num">${f(x.kcal)} kcal · P ${f(x.p,1)} · H ${f(x.c,1)} · G ${f(x.g,1)}</span></button></div>`).join('')||'<p class="sub">No está en la lista. Créalo con los datos de la etiqueta.</p>'};
const aVer=()=>{const g=num(val('aG'));const m=g>0?macrosDe(A,g):null;$('#aM').innerHTML=[['kcal','kcal',''],['p','proteína',' g'],['c','hidratos',' g'],['g','grasa',' g']].map(([k,n,u])=>`<div><b class="num">${m?f(m[k],k==='kcal'?0:1)+u:'–'}</b>${n}</div>`).join('')};
const aElige=(k,g)=>{A=catalogo().find(x=>x.k===k);if(!A)return;$('#aB').hidden=true;$('#aD').hidden=false;$('#aN').textContent=A.n;$('#aS').textContent=A.src;$('#aRa').innerHTML=A.racion?b('racion',`1 ración (${f(A.racion,1)} g)`,'',A.racion):'';if(g!=null)$('#aG').value=f(g,1).replace(/\./g,'');aVer()};
const rPinta=()=>{$('#rL').innerHTML=R.map((x,i)=>`<div style="border-bottom:1px solid var(--line);padding-bottom:10px"><div class="fila"><div><b>${esc(S.ejercicios[x.ej]?.nombre||x.nombre)}</b></div>${i?bi('rSube','sub','Subir',i):''}${bi('rQuita','x','Quitar',i)}</div><div class="g3">${campo('rs'+i,'Series',x.series,'inputmode="numeric" data-r="series"')}${campo('rr'+i,S.ejercicios[x.ej]?.tipo==='tiempo'?'Segundos':'Reps',x.reps,'placeholder="8-12" data-r="reps"')}${campo('rd'+i,'Descanso (s)',x.descanso,'inputmode="numeric" data-r="descanso"')}</div></div>`).join('')||'<p class="sub">Elige ejercicios abajo.</p>'};
const horasDe=(a,l)=>{if(!a||!l)return null;const m=s=>{const[h,n]=s.split(':').map(Number);return h*60+n};return((m(l)-m(a)+1440)%1440)/60};
const selEj=id=>`<select id="${id}" aria-label="Ejercicio"><option value="">Elegir ejercicio…</option>${ejLista().map(x=>`<option value="${x.id}">${esc(x.nombre)}${x.grupo?' ('+esc(x.grupo)+')':''}</option>`).join('')}</select>`;
const nuevaSes=x=>({ej:x.ej,nombre:S.ejercicios[x.ej]?.nombre||x.nombre,tipo:S.ejercicios[x.ej]?.tipo||'kg',obj:x.reps?`${x.series} × ${x.reps}`:'',descanso:x.descanso||null,series:Array.from({length:Math.min(20,Math.max(1,x.series||1))},()=>({}))});

// Cada ventana: t título, h contenido, ok() devuelve false si no cierra, del() borra, fin() tras pintar
const D={
objetivos(){const o=aj().obj;return{t:'Objetivos generales',h:`<p class="sub">Valen para los días sin rutina de macros y para lo que una rutina deje vacío. Pon solo los que uses.</p>${objF(o)}${cn('oW','Peso (kg)',o.peso)}</div>`,fin:objK,ok(){const v=lee('oK','oP','oC','oG','oS','oH','oW');return v&&ajPon({obj:{kcal:v.oK,p:v.oP,c:v.oC,g:v.oG,pasos:v.oS,sueno:v.oH,peso:v.oW}})}}},
tipo(arg){const[id,dd]=arg.split('@'),a=aj(),x=tipoDe(a,id),mo=a.momentos;return{t:x?'Rutina de macros':'Nueva rutina de macros',h:`${campo('yN','Nombre',x?.n,'placeholder="Día de pierna"')}${diasChk(i=>id&&a.plan[i]?.tipo===id||dd===String(i))}<h3>Macros del día</h3>${hay(a.obj)?'<p class="sub">Lo que dejes vacío usa tu objetivo general, que ves en gris.</p>':''}${objF(x?.obj||{},a.obj)}</div>
 <details ${x?.com?'open':''}><summary>Repartir los macros por comidas (si quieres)</summary><div class="pila">${repF(x?.com)}<p class="sub" id="mX" role="status"></p>${b('repTotal','Usar esta suma como total del día','','','id="mU" hidden')}</div></details>${x?`<div>${b('tCopia','Duplicar para hacer una variante','lin gris')}</div>`:''}`,fin(){objK();repVer()},ok(){const v=lee('oK','oP','oC','oG','oS','oH',...mo.flatMap((_,i)=>['kp'+i,'kc'+i,'kg'+i]));if(!v||!pide('yN','Ponle un nombre.'))return false;const com=Object.fromEntries(repLee().filter(([,...q])=>q.some(z=>z!=null)).map(([m,p,c,g])=>[m,{p,c,g}])),n={id:id||uid(),n:val('yN'),obj:{kcal:v.oK,p:v.oP,c:v.oC,g:v.oG,pasos:v.oS,sueno:v.oH},com:hay(com)?com:null},plan={...a.plan};DIAS.forEach((_,d)=>{const t=plan[d]?.tipo;if($('#rw'+d).checked)plan[d]={dep:[],...plan[d],tipo:n.id};else if(t===n.id)plan[d]={...plan[d],tipo:null}});if(!ajPon({plan,tipos:x?a.tipos.map(t=>t.id===id?n:t):[...a.tipos,n]}))return false;if(dd==='hoy')diaPon({plan:{...planDe(U.dia),tipo:n.id}});return true},delT:'Los días que la usan pasarán a los objetivos generales.',del:x&&(()=>{const plan={};for(const d in a.plan)plan[d]=a.plan[d]?.tipo===id?{...a.plan[d],tipo:null}:a.plan[d];ajPon({plan,tipos:a.tipos.filter(t=>t.id!==id)})})}},
semMac(i){const a=aj();return{t:'Macros del '+DIAS[i].toLowerCase(),h:`<p class="sub">Se repite cada ${DIAS[i].toLowerCase()}. Para cambiar solo una fecha, hazlo desde Hoy.</p>${selMac(a.plan[i]?.tipo)}`,fin:planVer,ok(){return ajPon({plan:{...a.plan,[i]:{dep:[],...a.plan[i],tipo:val('wT')||null}}})}}},
hoyPlan(){return{t:esc(larga(U.dia)),h:`<p class="sub">Cambia solo este día. Tu semana sigue igual.</p>${planF(planDe(U.dia))}`,fin(){pPinta();planVer()},ok(){const p=planLee();return!!p&&diaPon({plan:p})},delB:'Como mi semana',delT:'Volverá a lo que marca tu semana. Toca otra vez para confirmar.',del:dia(U.dia).plan&&(()=>{const{plan,...r}=dia(U.dia);pon('dias',U.dia,r)})}},
dep(k){const l=depDe(U.dia),x=l.find(y=>y.id===k),p=x?null:planDe(U.dia).dep.find(y=>'p-'+y.id===k),v=x||p;return{t:x||p?'Deporte':'Añadir deporte',h:`<p class="sub">${esc(larga(U.dia))}</p>${campo('hN','Deporte',v?.n,'list="dps" placeholder="Natación"')}${dDep()}<div class="g2">${cn('hM','Minutos',v?.min)}${cn('hK','Distancia (km, si quieres)',x?.km)}</div><label for="hO">Notas<textarea id="hO" rows="2" style="min-height:70px">${esc(x?.nota||'')}</textarea></label>`,okT:x?'':'Guardar como hecho',ok(){const v=lee('hM','hK');if(!v||!pide('hN','Escribe qué deporte es.')||!pide('hM','Pon los minutos.'))return false;const n={id:x?.id||uid(),pl:x?.pl||p?.id||null,n:val('hN'),min:Math.round(v.hM),km:v.hK,nota:val('hO')};return diaPon({dep:x?l.map(y=>y.id===x.id?n:y):[...l,n]})},del:x&&(()=>diaPon({dep:l.filter(y=>y.id!==x.id)}))}},
pasos(){const hoy=U.dia===ymd();return{t:'Pasos',h:`${campo('xP','Pasos de este día',S.pasos[U.dia]?.n,'inputmode="numeric" placeholder="Escribe o pega el número"')}${hoy?b('andar','Empezar a andar','todo pri'):''}
 ${hoy?'<p class="sub">Cuenta con el sensor del iPhone y suma a los pasos de hoy. Necesita la app abierta y la pantalla encendida: con la pantalla apagada, Apple no deja contar a una web.</p>':''}
 <details><summary>Traer el total del día desde Salud</summary><div class="pila">${hoy?b('salud','1. Traerlos de Salud','todo'):''}${!self.claude?.use&&navigator.clipboard?.readText?b('pega',hoy?'2. Pegar los pasos copiados':'Pegar los pasos copiados','todo'):''}
 <p class="sub">El iPhone cuenta tus pasos todo el día, también con la app cerrada, y los guarda en Salud. Un atajo tuyo los copia y aquí los pegas. ${atOk('pasos')?'':'La primera vez te enseño a crearlo. '}Al pegarlos sustituyen a los que hubiera, no se suman.</p></div></details>`,ok(){const t=val('xP'),n=enteroDe(t);if(t&&n==null){toast('Ese número no es válido.');return false}return pon('pasos',U.dia,{n})}}},
tarea(v){const[d,id]=v.split(':'),x=(dia(d).tareas||[]).find(t=>t.id===id);return{t:x?'Cambiar':'Apuntar algo',h:`${campo('tT','Qué tienes que hacer',x?.t,'placeholder="Comprar creatina" maxlength="200"')}<div class="g2"><label for="tD">Día<input type="date" id="tD" value="${esc(d)}"></label><label for="tH">Hora (si quieres)<input type="time" id="tH" value="${esc(x?.h||'')}"></label></div><label class="chk"><input type="checkbox" id="tA">Que me avise el iPhone a esa hora</label><p class="sub">Si es en las próximas 24 horas, crea una alarma en Reloj. Si es más adelante, un recordatorio.</p>`,
  ok(){if(!pide('tT','Escribe qué tienes que hacer.'))return false;const D2=val('tD')||d,h=val('tH')||null,al=$('#tA').checked;
   if(al&&!h){$('#tH').focus();toast('Pon la hora del aviso.');return false}
   if(al&&tarHora(D2,h)<=Date.now()){$('#tH').focus();toast('Esa hora ya ha pasado.');return false}
   const n={...x,id:x?.id||uid(),t:val('tT'),h,ok:x?.ok||false};
   if(D2!==d&&x&&tarPon(d,(dia(d).tareas||[]).filter(t=>t.id!==id))===false)return false;
   const l=(dia(D2).tareas||[]).filter(t=>t.id!==n.id);if(tarPon(D2,[...l,n])===false)return false;
   if(al)tarAvisa(D2,n)},
  ...(x?{del(){tarPon(d,(dia(d).tareas||[]).filter(t=>t.id!==id))},delT:'Toca otra vez para borrar. Si le pusiste alarma, quítala también en el iPhone.'}:{})}},
atajo(k){const x=ATAJOS[k];return{t:x.t,h:`<p>${x.q}</p><p class="sub">Créalo una sola vez en la app Atajos del iPhone:</p><ol class="pasos"><li>Abre Atajos y toca + para crear uno nuevo.</li>${x.p.map(p=>`<li>${p}</li>`).join('')}<li>Ponle este nombre, igual: <b>${x.n}</b></li></ol><p class="sub">Los nombres de las acciones pueden cambiar un poco según tu versión de iOS. La primera vez, el iPhone te pedirá permiso.</p>`,okT:AT?.k===k?'Ya lo tengo: usarlo':'Ya lo tengo',
  ok(){const p=AT?.k===k?AT:null;AT=null;if(!atOk(k)&&ajPon({atajos:[...(aj().atajos||[]),k]})===false)return false;if(p){lanza(k,p.t);if(k==='pasos'){ventana('pasos');return}}}}},
peso(){return{t:'Peso',h:cn('xW','Peso (kg)',dia(U.dia).peso),ok(){const v=lee('xW');return v&&diaPon({peso:v.xW})}}},
sueno(){const s=dia(U.dia).sueno||{};return{t:'Sueño',h:`<p class="sub">La noche que acaba el ${esc(larga(U.dia).toLowerCase())}.</p><div class="g2">${campo('zA','Me acosté',s.a,'type="time"')}${campo('zL','Me levanté',s.l,'type="time"')}</div>${cn('zH','Horas dormidas',s.h)}<p class="sub">Se calculan con las dos horas. Corrígelas si tardaste en dormirte.</p><label for="zQ">Calidad<select id="zQ"><option value="">Sin valorar</option>${[1,2,3,4,5].map(n=>`<option ${s.q===n?'selected':''}>${n}</option>`).join('')}</select></label>`,ok(){const v=lee('zH');if(!v)return false;if(v.zH>24){toast('No pueden ser más de 24 horas.');return false}const vacio=v.zH==null&&!val('zA')&&!val('zL')&&!val('zQ');return diaPon({sueno:vacio?null:{a:val('zA'),l:val('zL'),h:v.zH,q:+val('zQ')||null}})}}},
reg(id){const r=aj().registros.find(x=>x.id===id);return r&&{t:esc(r.n),h:cn('xR',esc(r.u||'Valor'),dia(U.dia).reg?.[id]),ok(){const v=lee('xR');return v&&diaPon({reg:{...dia(U.dia).reg,[id]:v.xR}})}}},
registro(id){const a=aj(),r=a.registros.find(x=>x.id===id);return{t:r?'Registro':'Nuevo registro',h:`${campo('gN','Nombre',r?.n,'placeholder="Agua"')}<div class="g2">${campo('gU','Unidad',r?.u,'placeholder="vasos"')}${cn('gM','Objetivo (si quieres)',r?.meta)}</div>`,ok(){const v=lee('gM');if(!v||!pide('gN','Ponle un nombre.'))return false;const n={id:id||uid(),n:val('gN'),u:val('gU'),meta:v.gM};return ajPon({registros:r?a.registros.map(x=>x.id===id?n:x):[...a.registros,n]})},del:r&&(()=>ajPon({registros:a.registros.filter(x=>x.id!==id)}))}},
momento(id){const a=aj(),m=a.momentos.find(x=>x.id===id);return{t:m?'Comida del día':'Nueva comida del día',h:campo('mN','Nombre',m?.n,'placeholder="Pre-entreno"'),ok(){if(!pide('mN','Ponle un nombre.'))return false;return ajPon({momentos:m?a.momentos.map(x=>x.id===id?{id,n:val('mN')}:x):[...a.momentos,{id:uid(),n:val('mN')}]})},del:m&&a.momentos.length>1&&(()=>ajPon({momentos:a.momentos.filter(x=>x.id!==id)}))}},
semana(i){const a=aj();return{t:DIAS[i],h:`<p class="sub">Se repite cada ${DIAS[i].toLowerCase()}. Para cambiar solo una fecha, hazlo desde Hoy.</p>${planF(planSem(a,i))}`,fin(){pPinta();planVer()},ok(){const p=planLee();return!!p&&ajPon({semana:{...a.semana,[i]:p.rut},plan:{...a.plan,[i]:{tipo:p.tipo,dep:p.dep}}})}}},
varios(){return{t:'Añadir ejercicios',h:`<label for="vN">Uno por línea<textarea id="vN" placeholder="Press de banca&#10;Remo con barra"></textarea></label>${campo('vG','Grupo muscular (si quieres)','','list="grs"')}${dGrupos()}${sTipo('kg')}`,ok(){if(!pide('vN','Escribe al menos uno.'))return false;const ya=new Set(ejLista().map(x=>norm(x.nombre)));let n=0;for(const l of val('vN').split('\n').map(x=>x.trim()).filter(Boolean)){if(ya.has(norm(l)))continue;ya.add(norm(l));if(!pon('ejercicios',uid(),{nombre:l,grupo:val('vG'),tipo:val('eT')}))return false;n++}toast(n?`${n} ejercicio${n>1?'s':''} añadido${n>1?'s':''}`:'Ya los tenías todos.');return true}}},
ejercicio(id){const x=S.ejercicios[id];return x&&{t:'Ejercicio',h:`${campo('eN','Nombre',x.nombre)}${campo('eG','Grupo muscular',x.grupo,'list="grs"')}${dGrupos()}${sTipo(x.tipo)}<label for="eO">Notas (agarre, altura del banco…)<textarea id="eO" rows="2" style="min-height:70px">${esc(x.nota||'')}</textarea></label>`,ok(){return pide('eN','Ponle un nombre.')&&pon('ejercicios',id,{nombre:val('eN'),grupo:val('eG'),tipo:val('eT'),nota:val('eO')})},delT:'Se quitará de tus rutinas. Los entrenos ya hechos se conservan.',del(){for(const r of rutLista())if(r.ejercicios.some(y=>y.ej===id)){const{id:ri,...o}=r;pon('rutinas',ri,{...o,ejercicios:o.ejercicios.filter(y=>y.ej!==id)})}quita('ejercicios',id)}}},
rutina(arg){const[id,dd]=arg.split('@'),r=S.rutinas[id],a=aj();R=RC||copia(r?.ejercicios||[]);RC=null;return{t:r?'Rutina':'Nueva rutina',h:`${campo('rN','Nombre',r?.nombre,'placeholder="Día de pecho"')}${diasChk(i=>id&&a.semana[i]===id||dd===String(i))}<div id="rL" class="pila"></div><div class="fila"><div>${selEj('rE')}</div>${b('rMas','Añadir')}</div>${campo('rNu','O escribe un ejercicio nuevo y toca Añadir')}${r?`<div>${b('rCopia','Duplicar para hacer una variante','lin gris',id)}</div>`:''}`,fin:rPinta,ok(){if(!pide('rN','Ponle un nombre.'))return false;if(!R.length){toast('Añade al menos un ejercicio.');return false}const i=id||uid();if(!pon('rutinas',i,{nombre:val('rN'),ejercicios:R.map(x=>({ej:x.ej,nombre:S.ejercicios[x.ej]?.nombre||x.nombre,series:Math.min(20,Math.max(1,parseInt(x.series)||1)),reps:String(x.reps??''),descanso:parseInt(x.descanso)||null}))}))return false;const s={...a.semana};DIAS.forEach((_,d)=>{if($('#rw'+d).checked)s[d]=i;else if(s[d]===i)s[d]=null});if(dd==='hoy')diaPon({plan:{...planDe(U.dia),rut:i}});return ajPon({semana:s})},delT:'Los entrenos ya hechos se conservan.',del:r&&(()=>{quita('rutinas',id);const s={...a.semana};for(const d in s)if(s[d]===id)s[d]=null;ajPon({semana:s})})}},
sesEj(){return{t:'Añadir ejercicio',h:`${selEj('qE')}<p class="sub">O escribe uno nuevo y se guardará en tus ejercicios.</p>${campo('qN','Ejercicio nuevo')}${sTipo('kg')}`,ok(){let e=val('qE');if(!e){if(!val('qN')){toast('Elige uno o escríbelo.');return false}e=ejLista().find(x=>norm(x.nombre)===norm(val('qN')))?.id;if(!e){e=uid();pon('ejercicios',e,{nombre:val('qN'),grupo:'',tipo:val('eT')})}}const s=copia(S.entrenos[U.ses]);const u=ultima(e,U.ses);s.ejs.push(nuevaSes({ej:e,series:u?.series.length||3}));return pon('entrenos',U.ses,s)}}},
quitaEj(i){const x=S.entrenos[U.ses]?.ejs[i];return x&&{t:'Quitar ejercicio',h:`<p>¿Quitar <b>${esc(x.nombre)}</b> y sus series de este entreno?</p>`,okT:'Quitar',ok(){const s=copia(S.entrenos[U.ses]);s.ejs.splice(i,1);return pon('entrenos',U.ses,s)}}},
terminar(){const e=S.entrenos[U.ses];if(!e)return;const n=e.ejs.reduce((t,x)=>t+x.series.filter(s=>!valida(s)).length,0),min=e.fin?e.dur:Math.round((Date.now()-e.inicio)/6e4);return{t:e.fin?'Datos del entreno':'Terminar entreno',h:`${!e.fin&&n?`<p>${n} serie${n>1?'s':''} sin marcar como hecha${n>1?'s':''}: no contará${n>1?'n':''} en tus avances.</p>`:''}${campo('tN','Nombre',e.nombre)}<div class="g2">${campo('tF','Fecha',e.fecha,`type="date" max="${ymd()}"`)}${cn('tM','Duración (min)',min)}</div><label for="tO">Notas del entreno<textarea id="tO">${esc(e.nota||'')}</textarea></label>`,ok(){const v=lee('tM');if(!v||!pide('tF','Pon la fecha.')||!pide('tN','Ponle un nombre.'))return false;crono(0);const nuevo=!e.fin;if(!pon('entrenos',U.ses,{...copia(S.entrenos[U.ses]),nombre:val('tN'),fecha:val('tF'),dur:v.tM==null?null:Math.round(v.tM),nota:val('tO'),fin:e.fin||Date.now()}))return false;if(nuevo){toast('Entreno guardado');U.ses=null}return true}}},
borraSes(){const e=S.entrenos[U.ses];return e&&{t:'Borrar entreno',h:`<p>Se borrará <b>${esc(e.nombre)}</b> del ${corta(e.fecha)} con todas sus series. No se puede deshacer.</p>`,okT:'Borrar',ok(){crono(0);quita('entrenos',U.ses);U.ses=null}}},
comer(m){return{t:esc(aj().momentos.find(x=>x.id===m)?.n||'Añadir'),h:`<div id="aB" class="pila">${b('escanea',svg('cod')+' Escanear código de barras','todo cod',m)}<input id="aQ" type="search" placeholder="Buscar alimento" aria-label="Buscar alimento"><div>${b('crea','Crear alimento con su etiqueta','lin',m)}${b('directo','Apuntar macros sueltos','lin gris',m)}</div><div id="aL"></div></div><div id="aD" class="pila" hidden><div><h3 id="aN"></h3><p class="sub" id="aS"></p></div>${campo('aG','Cantidad (g)','','inputmode="decimal"')}<div id="aRa"></div><div class="macro" id="aM"></div>${b('otro','Elegir otro alimento','lin gris')}</div>`,fin(){A=null;aRes()},okT:'Añadir',ok(){if(!A){toast('Elige un alimento.');return false}const v=lee('aG');if(!v)return false;if(!v.aG){$('#aG').focus();toast('Pon los gramos.');return false}return pon('comidas',U.dia,{items:[...itemsDe(U.dia),{id:uid(),m,k:A.k,n:A.n,gr:v.aG,...macrosDe(A,v.aG)}]})}}},
directo(m){return{t:'Macros sueltos',h:`${campo('uN','Qué has comido')}<div class="g2">${cn('uK','Calorías (kcal)')}${cn('uP','Proteína (g)')}${cn('uC','Hidratos (g)')}${cn('uG','Grasa (g)')}</div>`,ok(){const v=lee('uK','uP','uC','uG');if(!v||!pide('uN','Ponle un nombre.')||!pide('uK','Faltan las calorías.'))return false;return pon('comidas',U.dia,{items:[...itemsDe(U.dia),{id:uid(),m,n:val('uN'),kcal:v.uK,p:v.uP||0,c:v.uC||0,g:v.uG||0}]})}}},
item(id){const x=itemsDe(U.dia).find(x=>x.id===id);const cambia=n=>pon('comidas',U.dia,{items:itemsDe(U.dia).flatMap(y=>y.id===id?n?[n]:[]:[y])});return x&&{t:esc(x.n),h:(x.gr!=null?cn('iG','Cantidad (g)',x.gr):`<div class="g2">${cn('iK','Calorías (kcal)',x.kcal)}${cn('iP','Proteína (g)',x.p)}${cn('iC','Hidratos (g)',x.c)}${cn('iF','Grasa (g)',x.g)}</div>`)+`<label for="iM">Comida<select id="iM">${aj().momentos.map(m=>`<option value="${m.id}" ${m.id===x.m?'selected':''}>${esc(m.n)}</option>`).join('')}</select></label>`,ok(){if(x.gr!=null){const v=lee('iG');if(!v)return false;if(!v.iG){toast('Pon los gramos.');return false}const r=v.iG/x.gr;return cambia({...x,m:val('iM'),gr:v.iG,kcal:x.kcal*r,p:x.p*r,c:x.c*r,g:x.g*r})}const v=lee('iK','iP','iC','iF');return v&&cambia({...x,m:val('iM'),kcal:v.iK||0,p:v.iP||0,c:v.iC||0,g:v.iF||0})},del:()=>cambia(null)}},
alimento(arg){const[id,m,ean]=arg.split('@'),y=S.alimentos[id],x=y||(ean&&PRE?.ean===ean?PRE:null),cod=y?.ean||ean||'';const dato=x&&!y&&x.kcal!=null;
 return{t:y?'Mi alimento':'Nuevo alimento',h:`${cod?`<p class="sub">Código ${esc(cod)}. ${dato?'Datos de Open Food Facts, que rellenan sus usuarios: compáralos con la etiqueta antes de guardar.':y?esc(y.fuente||''):x&&!x.aviso?'La ficha de Open Food Facts está incompleta: rellena lo que falta con la etiqueta.':''}</p>`:''}${!y&&PRE?.aviso&&ean===PRE.ean?`<p>${esc(PRE.aviso)} <a href="https://es.openfoodfacts.org/producto/${esc(ean)}" target="_blank" rel="noopener" style="color:var(--rojo)">Ver si está en Open Food Facts</a></p>`:''}${campo('fN','Nombre y marca',x?.n)}<p class="sub">Valores por 100 g (o 100 ml), como en la etiqueta.</p><div class="g2">${cn('fK','Calorías (kcal)',x?.kcal)}${cn('fP','Proteína (g)',x?.p)}${cn('fC','Hidratos (g)',x?.c)}${cn('fG','Grasa (g)',x?.g)}</div>${cn('fR','Gramos de una ración (si quieres)',x?.racion)}`,okT:m&&!y?'Guardar y poner cantidad':'',ok(){const v=lee('fK','fP','fC','fG','fR');if(!v||!pide('fN','Ponle un nombre.')||!pide('fK','Faltan las calorías.')||!pide('fP','Falta la proteína.')||!pide('fC','Faltan los hidratos.')||!pide('fG','Falta la grasa.'))return false;if(v.fP+v.fC+v.fG>100.5){toast('Los macros suman más de 100 g. Revisa que sean por 100 g.');return false}const i=id||uid(),igual=dato&&v.fK===x.kcal&&v.fP===x.p&&v.fC===x.c&&v.fG===x.g;if(!pon('alimentos',i,{n:val('fN'),kcal:v.fK,p:v.fP,c:v.fC,g:v.fG,racion:v.fR,ean:cod||null,fuente:igual?'Open Food Facts':y&&y.kcal===v.fK&&y.p===v.fP&&y.c===v.fC&&y.g===v.fG?y.fuente:'Etiqueta'}))return false;PRE=null;if(m)setTimeout(()=>{ventana('comer:'+m);aElige('m:'+i)});return true},delT:'Lo que ya apuntaste con él se conserva.',del:y&&(()=>quita('alimentos',id))}},
escanea(m){return{t:'Escanear producto',h:`<div id="cV" style="position:relative;background:#0e0f11;border-radius:8px;overflow:hidden;aspect-ratio:4/3" hidden><video id="cVi" playsinline muted style="width:100%;height:100%;object-fit:cover"></video><div style="position:absolute;inset:32% 10%;border:3px solid #fff;border-radius:8px"></div></div><p id="cE" role="status">Apunta la cámara al código de barras.</p>${b('camara','Abrir la cámara','todo','','id="cB" hidden')}<label for="cF">Hacer una foto del código<input type="file" id="cF" accept="image/*" capture="environment"></label>${campo('cN','O escribe el número','','inputmode="numeric" placeholder="13 cifras bajo las barras"')}`,okT:'Buscar número',fin(){if(!RESTAURA)ACC.camara();else $('#cB').hidden=false},ok(){const c=val('cN').replace(/\s/g,'');if(!Escaner.valido(c)){$('#cN').focus();toast('Ese número no es un código válido. Revisa las cifras.');return false}codigo(c,m);return false}}},
importa(){return{t:'Cargar copia',h:`<p>La copia es del ${esc(IMP?.fecha||'')}. Se añadirá a lo que tienes; lo que esté en los dos sitios quedará como en la copia.</p>`,okT:'Cargar',ok(){for(const c of COL)for(const[id,d]of Object.entries(IMP.datos[c]||{}))if(/^[\w-]+$/.test(id)&&d&&typeof d==='object')pon(c,id,d);toast('Copia cargada')}}},
copia(){return{t:'Copia de mis datos',h:`<p class="sub">Este móvil no deja guardar el archivo desde aquí. Copia el texto y guárdalo en una nota.</p><textarea id="cT" readonly>${esc(todo())}</textarea>`,okT:'Copiar',ok(){navigator.clipboard.writeText($('#cT').value).then(()=>toast('Copiado'),()=>toast('Selecciona el texto y cópialo a mano.'));return false}}}
};
let IMP=null,VE=null,vk='',PRE=null,RESTAURA=false;
// Código leído: primero mis alimentos, después Open Food Facts, y si no, se crea con la etiqueta
async function codigo(c,m){
  Escaner.para();c=Escaner.normal(c);try{navigator.vibrate?.(60)}catch{}
  const mio=Object.keys(S.alimentos).find(i=>S.alimentos[i].ean===c);
  if(mio){if(m){ventana('comer:'+m);aElige('m:'+mio)}else ventana('alimento:'+mio);return}
  const k=vk;$('#cV').hidden=true;$('#cE').textContent=`Código ${c}. Buscando el producto…`;let p=null,av='';
  try{p=await Escaner.producto(c);if(!p)av='Este producto no está en la base de datos. Copia su etiqueta una vez y la próxima lo reconocerá al escanearlo.'}
  catch{av='No se ha podido consultar la base de datos de productos. Copia su etiqueta una vez y la próxima lo reconocerá al escanearlo.'}
  if(vk!==k||!$('#dlg').open)return;
  PRE={...p,ean:c,aviso:av};ventana(`alimento:@${m}@${c}`);
}
const todo=()=>JSON.stringify({app:'mi-gimnasio',version:1,fecha:ymd(),datos:S});
function ventana(k,vals){
  const i=k.indexOf(':'),n=i<0?k:k.slice(0,i),w=D[n]?.(i<0?'':k.slice(i+1));if(!w)return;Escaner.para();VE=w;vk=k;
  $('#dlgF').innerHTML=`<div class="fila"><h2>${w.t}</h2>${bi('cierra','x','Cerrar')}</div>${w.h}<div class="pie">${w.del?b('borra',w.delB||'Borrar','gris'):''}<button class="pri">${w.okT||'Guardar'}</button></div>`;
  if(vals)for(const[a,v]of vals.f){const e=$('#'+a);if(e)e.type==='checkbox'?e.checked=v:e.value=v}
  if(vals?.R)R=vals.R;if(vals?.P)P=vals.P;w.fin?.();if(vals?.A)aElige(vals.A);
  if(!$('#dlg').open)$('#dlg').showModal();$('#dlg').scrollTop=0;
}
const limpia=()=>{Escaner.para();VE=null;$('#dlgF').innerHTML=''};
const cierra=()=>{$('#dlg').close();if(!$('#toast').showPopover)document.body.append($('#toast'));limpia();pinta()};
$('#dlg').addEventListener('close',()=>{if($('#dlg').open)return;limpia();if(sucio)pinta()});
$('#dlgF').addEventListener('submit',e=>{e.preventDefault();const w=VE;if(w&&w.ok()!==false&&VE===w)cierra()});

/* ───────── cuentapasos ───────── */
let AN=null;
const anGuarda=()=>{if(AN&&AN.c!==AN.g){AN.g=AN.c;pon('pasos',AN.d,{n:AN.base+AN.c})}};
const anPinta=()=>{if(!AN)return;$('#anN').textContent=f(AN.c);const s=Math.floor((Date.now()-AN.t0)/1000);$('#anT').textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')} · hoy llevas ${f(AN.base+AN.c)}`};
async function andar(){
  let m;try{m=await Podometro.empieza(c=>{if(!AN||c===AN.c)return;AN.c=c;anPinta();if(c-AN.g>=20)anGuarda()})}
  catch(e){Podometro.para();toast(e.message==='sin sensor'?'Este aparato no tiene sensor de movimiento.':'Sin permiso de movimiento no puedo contar. Cierra la app, ábrela y acepta el permiso.');return}
  const d=ymd();AN={d,base:pasosDe(d)||0,c:0,g:0,t0:Date.now()};cierra();$('#andar').hidden=false;$('#anA').textContent=m.fija?'Deja la pantalla encendida. Puedes guardarte el móvil en el bolsillo.':'Tu iPhone puede apagar la pantalla y dejaría de contar. Evítalo en Ajustes, Pantalla y brillo, Bloqueo automático.';anPinta();$('#anX').focus();
  const este=AN;setTimeout(()=>{if(AN===este&&!m.vivo())$('#anA').textContent='No llega señal del sensor. Para y vuelve a empezar.'},3000);
}
function anPara(){if(!AN)return;Podometro.para();anGuarda();const c=AN.c;AN=null;$('#andar').hidden=true;pinta();toast(c?f(c)+' pasos sumados':'No se ha contado ningún paso.')}
setInterval(anPinta,1000);
document.addEventListener('visibilitychange',async()=>{if(!AN)return;if(document.hidden){anGuarda();AN.off=Date.now()}else{const s=Math.round((Date.now()-(AN.off||Date.now()))/1000);await Podometro.despierta();if(s>2)$('#anA').textContent=`La pantalla ha estado apagada ${s<60?s+' s':Math.round(s/60)+' min'}: esos pasos no se han contado.`}});
addEventListener('pagehide',anGuarda);
{let t;const x=$('#anX'),fin=()=>{clearTimeout(t);x.classList.remove('va')};x.addEventListener('pointerdown',()=>{x.classList.add('va');t=setTimeout(()=>{fin();anPara()},900)});for(const e of['pointerup','pointercancel','pointerleave'])x.addEventListener(e,fin);x.addEventListener('contextmenu',e=>e.preventDefault());x.addEventListener('click',e=>{if(!e.detail)anPara()})}

/* ───────── cronómetro de descanso ───────── */
let cF=0;
function crono(s){cF=s?Date.now()+s*1000:0;cPinta()}
function cPinta(){const r=Math.ceil((cF-Date.now())/1000);$('#crono').hidden=!cF;if(!cF)return;if(r<=0){cF=0;$('#crono').hidden=true;try{navigator.vibrate?.([200,100,200])}catch{}toast('Descanso terminado');return}$('#cronoT').textContent=Math.floor(r/60)+':'+String(r%60).padStart(2,'0')}
setInterval(()=>cF&&cPinta(),250);
setInterval(()=>{const e=S.entrenos[U.ses];if(e&&!e.fin&&$('#pM'))$('#pM').textContent=minutos(e)},15000);

/* ───────── acciones ───────── */
const ses=fn=>{const s=copia(S.entrenos[U.ses]);fn(s);clearTimeout(esp['entrenos/'+U.ses]?.t);delete esp['entrenos/'+U.ses];pon('entrenos',U.ses,s)};
const ACC={
 tab:v=>{if(v==='entreno'&&U.tab==='entreno')U.ses=null;U.com='dia';U.mes=U.dia.slice(0,7);ve(v)},dia:v=>{vuelca();U.dia=mas(U.dia,+v);pinta()},diaHoy:()=>{vuelca();U.dia=ymd();pinta()},irDia:v=>{vuelca();U.dia=v;pinta();scrollTo(0,0)},
 ajustes:()=>{U.antes=U.tab;ve('ajustes')},ajSal:()=>ve(U.antes||'hoy'),dlg:v=>ventana(v),cierra,
 disco:v=>v==='pasos'||v==='sueno'?ventana(v):ACC.tab('comida'),
 tarOk:v=>{const[d,id]=v.split(':');tarPon(d,(dia(d).tareas||[]).map(x=>x.id===id?{...x,ok:!x.ok}:x));pinta()},
 tarAl:v=>{const[d,id]=v.split(':'),x=(dia(d).tareas||[]).find(x=>x.id===id);if(x)tarAvisa(d,x)},
 atajo:k=>{AT=null;ventana('atajo:'+k)},salud:()=>lanza('pasos'),andar,irAg:()=>{U.mes=U.dia.slice(0,7);ve('agenda')},agHoy:()=>{U.dia=ymd();U.mes=U.dia.slice(0,7);pinta()},
 borra(_,e){if(e.dataset.seguro){VE.del();cierra()}else{e.dataset.seguro=1;e.textContent=VE.delB?'Confirmar':'Sí, borrar';toast(VE.delT||'Toca otra vez para borrar.')}},
 regMas:v=>{diaPon({reg:{...dia(U.dia).reg,[v]:(dia(U.dia).reg?.[v]||0)+1}});pinta()},
 empieza:v=>{if(abierto())return toast('Termina antes el entreno que tienes a medias.');const r=S.rutinas[v],id=uid();if(pon('entrenos',id,{fecha:ymd(),inicio:Date.now(),fin:null,rut:v||null,nombre:r?.nombre||'Entreno libre',nota:'',ejs:(r?.ejercicios||[]).map(nuevaSes)})){U.ses=id;ve('entreno')}},
 ses:v=>{U.ses=v;ve('entreno')},sesSal:()=>{U.ses=null;ve('entreno')},
 serieOk(v,e){const[i,j]=v.split('-').map(Number);let s=S.entrenos[U.ses].ejs[i].series[j],t=S.entrenos[U.ses].ejs[i];const falta=t.tipo==='tiempo'?s.seg:s.reps;if(!s.ok&&falta==null){$(`#s${v}r`).focus();return toast(t.tipo==='tiempo'?'Pon los segundos.':'Pon las repeticiones.')}ses(x=>x.ejs[i].series[j].ok=!s.ok);e.setAttribute('aria-pressed',!s.ok);{const E=S.entrenos[U.ses].ejs.flatMap(x=>x.series),h=E.filter(valida).length;$('#pI').style.width=h/E.length*100+'%';$('#pT').textContent=`${h} de ${E.length} series`}if(!s.ok&&t.descanso&&!S.entrenos[U.ses].fin)crono(t.descanso)},
 igual(v){const[i,j]=v.split('-').map(Number),x=S.entrenos[U.ses].ejs[i],p=ultima(x.ej,U.ses).series[j];ses(s=>Object.assign(s.ejs[i].series[j],{kg:p.kg??null,reps:p.reps??null,seg:p.seg??null}));pinta()},
 serieMas:i=>{ses(s=>s.ejs[i].series.push({}));pinta()},serieMenos:i=>{ses(s=>s.ejs[i].series.pop());pinta()},
 cronoMas:()=>{cF+=30000;cPinta()},cronoFin:()=>crono(0),
 pMas:()=>{P.push({id:uid(),n:'',min:null});pPinta();$('#pn'+(P.length-1)).focus()},pQuita:i=>{P.splice(i,1);pPinta()},
 diaRut(){const k=vk.startsWith('semana:')?vk.slice(7):'hoy',r=val('wR');if(VE.ok()!==false)ventana('rutina:'+r+'@'+(r?'':k))},
 diaTipo(){const k=/^sem(ana|Mac):/.test(vk)?vk.split(':')[1]:'hoy',t=val('wT');if(VE.ok()!==false)ventana('tipo:'+t+'@'+(t?'':k))},
 repTotal(){const t=repSuma();['oP','oC','oG'].forEach((i,n)=>$('#'+i).value=f(t[n],2).replace(/\./g,''));$('#oK').value=Math.round(t[0]*4+t[1]*4+t[2]*9);objK();repVer();toast('Total puesto con la suma')},
 tCopia(){const F=$$('#dlgF input[id]').filter(e=>e.type!=='checkbox').map(e=>[e.id,e.id==='yN'?e.value+' 2':e.value]);ventana('tipo:',{f:F});if(F.some(([i,v])=>/^k[pcg]\d/.test(i)&&v))$('#dlgF details').open=true;$('#yN').focus();toast('Copia lista: cambia lo que quieras y guarda.')},
 com:v=>{U.com=v;U.mes=U.dia.slice(0,7);pinta();scrollTo(0,0)},irMac:()=>{U.com='plan';ve('comida')},
 irCal:()=>{U.com='cal';U.mes=U.dia.slice(0,7);ve('comida')},mes:v=>{const[y,m]=U.mes.split('-').map(Number);U.mes=ymd(new Date(y,m-1+ +v,1,12)).slice(0,7);pinta()},
 calDia:v=>{U.dia=v;pinta();$(`[data-v="${v}"]`)?.focus({preventScroll:true});$('#calD').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})},calIr:()=>{U.com='dia';pinta();scrollTo(0,0)},
 depOk(v){const p=planDe(U.dia).dep.find(x=>x.id===v);if(!p)return;if(!p.min)return ventana('dep:p-'+v);diaPon({dep:[...depDe(U.dia),{id:uid(),pl:p.id,n:p.n,min:p.min}]});pinta();toast(p.n+' apuntado')},
 rCopia(id){const n=val('rN');RC=copia(R);ventana('rutina:');$('#rN').value=n+' 2';DIAS.forEach((_,i)=>$('#rw'+i).checked=false);$('#rN').focus();toast('Copia lista: cambia lo que quieras y guarda.')},
 rMas(){let e=val('rE');const nu=val('rNu');if(!e&&nu){e=ejLista().find(x=>norm(x.nombre)===norm(nu))?.id;if(!e){e=uid();if(!pon('ejercicios',e,{nombre:nu,grupo:'',tipo:'kg'}))return}$('#rNu').value=''}if(!e)return toast('Elige un ejercicio o escribe uno nuevo.');const u=R[R.length-1];R.push({ej:e,nombre:S.ejercicios[e].nombre,series:u?.series||3,reps:'',descanso:u?.descanso||''});$('#rE').value='';rPinta()},
 rQuita:i=>{R.splice(i,1);rPinta()},rSube:i=>{i=+i;[R[i-1],R[i]]=[R[i],R[i-1]];rPinta()},
 elige:v=>{aElige(v);$('#aG').focus()},otro:()=>{A=null;$('#aB').hidden=false;$('#aD').hidden=true},async pega(){try{const n=enteroDe(await navigator.clipboard.readText());if(n==null)return toast('Lo copiado no es un número.');$('#xP').value=n;$('#dlgF .pie .pri').click();toast(f(n)+' pasos guardados')}catch{toast('No se ha podido pegar. Mantén pulsado el campo y toca Pegar.')}},racion:v=>{$('#aG').value=f(+v,1).replace(/\./g,'');aVer()},crea:m=>{PRE=null;ventana('alimento:@'+m)},escanea:m=>ventana('escanea:'+m),
 async camara(){const m=vk.split(':')[1]||'';$('#cB').hidden=true;$('#cV').hidden=false;try{await Escaner.camara($('#cVi'),c=>codigo(c,m))}catch(e){if(!$('#cV'))return;$('#cV').hidden=true;$('#cE').textContent=e?.name==='NotFoundError'?'No se encuentra ninguna cámara. Usa una foto o escribe el número.':'La cámara en directo no está disponible aquí. Haz una foto del código o escribe el número.'}},directo:m=>ventana('directo:'+m),
 repite:m=>{const l=itemsDe(mas(U.dia,-1)).filter(x=>x.m===m).map(x=>({...x,id:uid()}));pon('comidas',U.dia,{items:[...itemsDe(U.dia),...l]});pinta()},
 rango:v=>{U.rango=+v;pinta()},
 nota5:v=>{const[k,n]=v.split(':');vuelca();diaPon({[k]:dia(U.dia)[k]===+n?null:+n});pinta()},
 momSube:i=>{const m=[...aj().momentos];i=+i;[m[i-1],m[i]]=[m[i],m[i-1]];ajPon({momentos:m});pinta()},
 async exporta(){const n=`mi-gimnasio-${ymd()}.json`;if(!self.claude?.use){const F=new File([todo()],n,{type:'application/json'});try{if(navigator.canShare?.({files:[F]}))return await navigator.share({files:[F]});const l=document.createElement('a');l.href=URL.createObjectURL(F);l.download=n;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),5e3)}catch(e){if(e?.name!=='AbortError')ventana('copia')}return}
  const d=await claude.use('downloads');if(!d)return ventana('copia');try{await d.save({filename:n,data:todo()});toast('Copia guardada')}catch(e){if(e?.code!=='declined')ventana('copia')}}
};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(t)ACC[t.dataset.a]?.(t.dataset.v,t)});
document.addEventListener('input',e=>{const t=e.target;
 if(t.dataset.s){const[i,j,k]=t.dataset.s.split('-'),n=num(t.value);t.setAttribute('aria-invalid',Number.isNaN(n));if(!Number.isNaN(n)){const s=copia(S.entrenos[U.ses]);s.ejs[i].series[j][k]=k==='kg'||n==null?n:Math.round(n);luego('entrenos',U.ses,s)}}
 else if(t.id==='dTexto')luego('dias',U.dia,{...dia(U.dia),texto:t.value});
 else if(t.id==='dBusca'){U.busca=t.value;$('#dLista').innerHTML=listaDiario(norm(t.value))}
 else if(t.id==='aQ')aRes();else if(t.id==='aG')aVer();
 else if(t.dataset.p)P[+t.id.slice(2)][t.dataset.p]=t.value;
 else if(/^o[PCG]$|^k[pcg]\d+$/.test(t.id)){objK();repVer()}
 else if(t.dataset.r)R[+t.id.slice(2)][t.dataset.r]=t.value;
 else if(t.id==='zA'||t.id==='zL'){const h=horasDe(val('zA'),val('zL'));if(h!=null)$('#zH').value=f(h,2)}
});
document.addEventListener('change',async e=>{const t=e.target;
 if(t.id==='wT'||t.id==='wR')planVer();else if(t.id==='gEj'){U.gEj=t.value;pinta()}else if(t.id==='gMet'){U.gMet=t.value;pinta()}
 else if(t.dataset.ver){const s=new Set(aj().ocultos);t.checked?s.delete(t.dataset.ver):s.add(t.dataset.ver);ajPon({ocultos:[...s]})}
 else if(t.id==='cF'&&t.files[0]){const m=vk.split(':')[1]||'';$('#cE').textContent='Leyendo la foto…';const c=await Escaner.foto(t.files[0]).catch(()=>null);if(c)codigo(c,m);else if($('#cE')){$('#cE').textContent='No se lee el código en esa foto. Hazla más cerca, con luz y sin brillos.';t.value=''}}
 else if(t.id==='impo'&&t.files[0]){try{const j=JSON.parse(await t.files[0].text());if(j.app!=='mi-gimnasio'||!j.datos)throw 0;IMP=j;ventana('importa')}catch{toast('Ese archivo no es una copia de esta app.')}t.value=''}
});

/* ───────── arranque: conserva lo que se estaba escribiendo si llega una versión nueva ───────── */
let previo=null;
function listo(){
  if(previo?.U){Object.assign(U,previo.U);PRE=previo.PRE||null}
  pinta();
  if(previo?.vk&&previo.vk!=='importa'&&previo.vk!=='copia'){RESTAURA=true;ventana(previo.vk,previo);RESTAURA=false}previo=null;
}
const hot=self.claude?.hot;
hot?.snapshot(()=>({U,vk:$('#dlg').open?vk:'',f:$$('#dlgF input[id],#dlgF select[id],#dlgF textarea[id]').map(e=>[e.id,e.type==='checkbox'?e.checked:e.value]),R:$('#dlg').open&&R?copia(R):null,P:$('#dlg').open&&P?copia(P):null,PRE,A:A?.k||null}));
if(!self.claude&&'serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){
  // Si llega una versión nueva y no hay nada a medias, se recarga sola
  const antes=navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(r=>document.addEventListener('visibilitychange',()=>document.hidden||r.update().catch(()=>{}))).catch(()=>{});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(antes&&!ocupado()&&!cF&&!U.ses){vuelca();location.reload()}});
}
const ini=d=>{previo=d&&d.U?d:null;abre()};
hot?.ready?hot.ready(ini):ini(hot?.data);
}
