{
document.head.append(Object.assign(document.createElement('style'),{textContent:`
.oh{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.badge{font-size:13px;font-weight:800;padding:3px 10px;border-radius:99px;border:2px solid var(--b);background:var(--card)}
.oc{margin:0}
.crit{background:var(--bg);border-radius:12px;padding:10px 12px;font-size:15px}.crit b{display:block;font-size:13px;color:var(--mut);margin-bottom:2px}
.ob{border-top:1px solid var(--line);padding-top:10px}
.obh{display:flex;justify-content:space-between;gap:4px 10px;flex-wrap:wrap;font-size:15px;margin-bottom:6px}
.meter{height:12px;border-radius:99px;background:var(--grey);overflow:hidden}.meter i{display:block;height:100%;background:var(--c);border-radius:99px}
.days{list-style:none;padding:0;margin:8px 0 0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px}
.days li{display:flex;flex-direction:column;align-items:center;text-align:center;border-radius:10px;padding:6px 2px;font-size:11px;line-height:1.2;border:1px solid var(--line)}
.days b{font-size:13px}
.d-ok{background:var(--ok);color:#fff;border-color:var(--ok)!important}.d-ko{background:var(--ko);color:#fff;border-color:var(--ko)!important}.d-na,.d-ab{opacity:.75}.d-fu{opacity:.5}.d-nn{border-style:dashed!important}
.segs{display:flex;gap:4px}.segs i{flex:1;height:12px;border-radius:4px;background:var(--grey)}.segs i.past{background:var(--c);opacity:.45}.segs i.now{background:var(--c)}
.oa{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:12px}.dur{display:flex;gap:6px;align-items:center}
.howto{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));margin:0;padding:0;list-style:none}
.howto li{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;font-size:15px}.howto b{display:block}
.big{font-size:26px;font-weight:900;line-height:1}.big small{font-size:14px;color:var(--mut);font-weight:700}
.days li.sc{color:#fff;border-color:transparent!important}.days li strong{font-size:16px}
.savebar{position:sticky;bottom:0;z-index:4;display:flex;gap:10px;margin:22px calc(-1*max(5vw,16px)) 0;padding:12px max(5vw,16px) calc(12px + env(safe-area-inset-bottom,0px));background:var(--card);border-top:1px solid var(--line);box-shadow:0 -6px 20px #0002}
.savebar button{flex:1;font-size:16px}.savebar .primary{flex:2}
.vok{display:inline-block;background:var(--ok);color:#fff;border-radius:99px;padding:2px 10px;font-size:13px;font-weight:800}
.nb{display:inline-block;min-width:20px;padding:0 6px;margin-left:6px;border-radius:99px;background:var(--ko);color:#fff;font-size:12px;font-weight:800;line-height:20px;text-align:center}
.feed{list-style:none;padding:0;margin:0}.feed li{display:flex;gap:12px;padding:9px 0;border-bottom:1px solid var(--line);font-size:15px}.feed time{flex:none;width:52px;color:var(--mut);font-variant-numeric:tabular-nums}
.xban{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:8px 0;font-size:15px}
.hl{outline:3px solid var(--ko);outline-offset:4px;border-radius:12px;transition:outline-color 1.5s}
.chip{display:inline-block;margin-left:6px;padding:0 8px;border-radius:99px;background:var(--ko);color:#fff;font-size:11px;font-weight:800;vertical-align:middle}
.miss{list-style:none;padding:0;margin:8px 0 0}.miss li{margin:4px 0;list-style:none}.miss li::before{content:none!important}.miss button{text-align:left}
.since{border-left:6px solid var(--ko)}.since ul{margin:6px 0 0;padding-left:18px}
.savebar .primary.off{opacity:.65}
.ro{background:var(--bg);border-radius:10px;padding:8px 10px;font-size:15px}
.dsc{display:inline-block;margin-top:8px;padding:4px 12px;border-radius:99px;color:#fff;font-weight:800;font-size:15px}
`}));

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const parse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return ymd(d)};
const mondayOf=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+6)%7));return ymd(x)};
const fr=(s,o)=>parse(s).toLocaleDateString('fr-FR',o||{day:'numeric',month:'long'});
const pct=x=>x===null||x===undefined||isNaN(x)?null:Math.round(x*100);
let PROF={};const TK={'⟦N⟧':'nom','⟦E⟧':'enfant','⟦AN⟧':'aesh','⟦A⟧':'aeshPrenom','⟦C⟧':'classe','⟦S⟧':'ecole'};
const TP=x=>String(x).replace(/⟦(N|E|AN|A|C|S)⟧/g,m=>PROF[TK[m]]||'');const T=x=>String(x).replace(/⟦(N|E|AN|A|C|S)⟧/g,m=>esc(PROF[TK[m]]||''));
const TODAY=ymd(new Date()),CUR=mondayOf(new Date());
const defDay=mk=>{const i=Math.round((parse(TODAY)-parse(mk))/864e5);return i>=0&&i<5?TODAY:mk};

const S={jr:[],start:null,objs:{},evals:{},tab:'jour',wk:CUR,day:defDay(CUR),role:'parent',db:null,loaded:false,stale:false};
try{S.role=localStorage.getItem('role')||'parent';const t=location.hash.slice(1);if(['jour','obj','bilan','saisies','guide','reglages'].includes(t))S.tab=t}catch(e){}
const weekNo=mk=>S.start?Math.round((parse(mk)-parse(S.start))/6048e5)+1:1;
const weeks=()=>{if(!S.start)return[CUR];const a=[];let m=S.start;while(m<=CUR){a.push(m);m=addD(m,7)}return a.length?a:[CUR]};
const prevWk=mk=>addD(mk,-7);
const wdays=mk=>[0,1,2,3,4].map(i=>addD(mk,i));
const DD=d=>S.evals[mondayOf(parse(d))]?.days?.[d]||{};
const gp=(o,p)=>p.split('.').reduce((a,k)=>a==null?a:a[k],o);
const nest=(p,v)=>p.split('.').reduceRight((a,k)=>({[k]:a}),v);
const isNum=v=>typeof v==='number'&&!isNaN(v);
const present=d=>{const p=DD(d).pres;return p==='j'||p==='d'};

/* ---- objectifs ---- */
const bankOf=o=>o.who==='avs'?VBANK:BANK;
const info=o=>{const b=bankOf(o)[o.bank];return{p:b[0],t:b[1],c:b[2],tip:b[4],r:b[5]}};
/* objectifs calculés à partir de la fiche (évite la double saisie) */
const LINK={
 C1:x=>x.cons&&isNum(x.cons.n)?{n:x.cons.n,ok:isNum(x.ref)?Math.min(x.ref,x.cons.n):undefined}:null,
 R2:x=>x.t2&&isNum(x.t2.n)?{n:x.t2.n,ok:x.t2.ok}:null,
 A1:x=>x.mat&&isNum(x.mat.n)?{n:x.mat.n,ok:x.mat.ok}:null,
 A2:x=>x.dem&&isNum(x.dem.n)?{n:x.dem.n,ok:x.dem.ok}:null,
 G1:x=>x.bloc&&isNum(x.bloc.n)?{n:x.bloc.n,ok:x.bloc.ok}:null,
 A6:x=>isNum(x.prof)?{c:x.prof}:null,
 C4:x=>isNum(x.aid)?{c:x.aid}:null,
 A5:x=>isNum(x.oral)?{c:x.oral}:null,
 R4:x=>isNum(x.lect)?{y:x.lect<60}:null,
 R6:x=>x.dev&&x.dev!=='x'?{y:x.dev==='s'||x.dev==='a1'}:null,
 V9:(x,d)=>x.pres==='j'||x.pres==='d'?{y:!!(x.valid&&String(x.valid.at).slice(0,10)===d)}:null};
const LSRC={C1:'« Consignes observées et comprises » et « Consignes redites seul »',R2:'« Test des 2 minutes »',A1:'« Matériel sorti seul »',A2:'« Démarrer seul »',G1:'« Blocs de 10 minutes de concentration »',A6:'« Consignes du professeur faites sans relais »',C4:'« Demandes d’aide spontanées »',A5:'« Participations orales »',R4:'« Carte de 10 mots »',R6:'« Devoirs notés dans l’agenda »',V9:'la validation de la fiche le jour même'};
const oval=(o,d)=>LINK[o.bank]?LINK[o.bank](DD(d),d):o.days?.[d];
const ruleTxt=r=>r.t==='r'?`Réussi si au moins ${Math.round(r.r*100)} % (${r.b.toLowerCase()} / ${r.a.toLowerCase()}), sur au moins ${r.m} occasion${r.m>1?'s':''} dans la journée.`:r.t==='c'?`Réussi si au moins ${r.m} ${r.u} dans la journée.`:r.t==='x'?`Réussi si ${r.m===0?'aucune':'au plus '+r.m} : ${r.u}.`:`Réussi si la réponse est oui : ${r.q}`;
const wkTxt=r=>r.wk?` Objectif de la semaine : ${r.wk} jours réussis.`:' Objectif de la semaine : 60 % des jours notés réussis.';
const activeIn=(o,mk)=>o.start<=mk&&mk<addD(o.start,7*o.weeks)&&!(o.closedAt&&o.closedAt<mk);
const objsIn=(mk,who)=>Object.values(S.objs).filter(o=>(!who||o.who===who)&&(o.bank in bankOf(o))&&activeIn(o,mk)).sort((a,b)=>a.start<b.start?-1:1);
function dayRaw(o,d){const r=info(o).r,v=oval(o,d);if(!v||typeof v!=='object')return null;
 if(r.t==='r'){if(!isNum(v.n))return null;if(v.n===0)return'na';const ok=Math.min(v.ok||0,v.n);return Math.min(1,(ok/v.n)/r.r)*Math.min(1,v.n/r.m)}
 if(r.t==='c'){if(!isNum(v.c))return null;return Math.min(1,v.c/r.m)}
 if(r.t==='x'){if(!isNum(v.c))return null;return Math.max(0,1-.34*Math.max(0,v.c-r.m))}
 if(typeof v.y!=='boolean')return null;return v.y?1:0}
function dayScore(o,d){const x=dayRaw(o,d);return isNum(x)?Math.round(x*100):x}
function dayStat(o,d){const x=dayRaw(o,d);if(x===null||x==='na')return x;return x>=.9999?'ok':'ko'}
function weekScore(o,mk){const r=info(o).r,sc=wdays(mk).map(d=>dayScore(o,d)).filter(isNum);if(!sc.length)return null;if(r.wk)return Math.min(100,Math.round(wdays(mk).filter(d=>dayStat(o,d)==='ok').length/r.wk*100));return Math.round(sc.reduce((a,b)=>a+b,0)/sc.length)}
function totalScore(o){const ws=[];for(let m=o.start;m<addD(o.start,7*o.weeks)&&m<=CUR;m=addD(m,7)){const x=weekScore(o,m);if(x!==null)ws.push(x)}return ws.length?Math.round(ws.reduce((a,b)=>a+b,0)/ws.length):null}
const scCol=x=>!isNum(x)?'var(--mut)':x>=80?'var(--ok)':x>=50?'var(--mid)':'var(--ko)';
function wkStat(o,mk){let ok=0,ko=0;wdays(mk).forEach(d=>{const s=dayStat(o,d);if(s==='ok')ok++;else if(s==='ko')ko++});return{ok,ko}}
const weekTarget=o=>info(o).r.wk||3;
const weekOver=mk=>TODAY>addD(mk,4);
function status(o,mk){if(o.closedAt===mk)return'done';const x=weekScore(o,mk);if(x===null)return'none';if(x>=80)return'good';return weekOver(mk)?'weak':'prog'}
function okTotal(o){let ok=0;for(const d in o.days||{})if(dayStat(o,d)==='ok')ok++;return ok}
const STN={done:['Validé','var(--ok)'],good:['Semaine réussie','var(--p4)'],prog:['En cours','var(--mid)'],weak:['À renforcer','var(--ko)'],none:['Pas encore noté','var(--grey)']};

/* ---- scores calculés à partir des chiffres ---- */
function agg(mk){
 const ds=wdays(mk).filter(present).map(DD),A={days:ds.length};
 const sum=k=>ds.reduce((s,x)=>s+(isNum(gp(x,k))?gp(x,k):0),0),has=k=>ds.some(x=>isNum(gp(x,k)));
 const ratio=k=>{let n=0,ok=0;ds.forEach(x=>{const v=x[k];if(v&&isNum(v.n)&&v.n>0){n+=v.n;ok+=Math.min(v.ok||0,v.n)}});return n?{n,ok,r:ok/n}:null};
 const ch=(k,val)=>{const v=ds.map(x=>x[k]).filter(Boolean);return v.length?{v,share:val?v.filter(x=>x===val).length/v.length:null}:null};
 Object.assign(A,{cons:ratio('cons'),t2:ratio('t2'),t10:ratio('t10'),mat:ratio('mat'),dem:ratio('dem'),bloc:ratio('bloc')});
 const cn=A.cons?A.cons.n:0;A.ref=has('ref')&&cn?{ok:sum('ref'),n:cn,r:Math.min(1,sum('ref')/cn)}:null;
 ['aid','cri','pau','calm','seul','prof','oral','rap','cam'].forEach(k=>A[k]=has(k)?sum(k):null);
 A.crid=ds.reduce((m,x)=>isNum(x.crid)?Math.max(m,x.crid):m,-1);if(A.crid<0)A.crid=null;
 const lv=ds.map(x=>x.lect).filter(isNum);A.lect=lv.length?Math.min(...lv):null;
 const dv=ds.map(x=>x.dev).filter(v=>v&&v!=='x'),DV={s:1,a1:.66,a2:.33,n:0};A.dev=dv.length?{r:dv.reduce((s,v)=>s+DV[v],0)/dv.length,seul:dv.filter(v=>v==='s').length,n:dv.length}:null;
 const mets=ds.flatMap(x=>[x.mm,x.ma]).filter(Boolean).map(Number);A.met=mets.length?mets.reduce((s,v)=>s+v,0)/mets.length:null;
 const pr=ch('pret','o');A.pret=pr?{r:pr.share,n:pr.v.length,ok:pr.v.filter(x=>x==='o').length}:null;
 const al=ds.map(x=>x.aide).filter(Boolean).map(Number);A.aide=al.length?al.reduce((s,v)=>s+v,0)/al.length:null;
 const crisDays=ds.filter(x=>isNum(x.cri));
 const av=a=>{const v=a.filter(x=>x!==null&&x!==undefined&&!isNaN(x));return v.length?v.reduce((s,x)=>s+x,0)/v.length:null};
 A.P={
  comp:av([A.cons?.r,A.ref?.r]),
  mem:av([A.t2?.r,A.t10?.r,A.dev?.r]),
  emo:av([crisDays.length?crisDays.reduce((s,x)=>s+Math.max(0,1-.34*x.cri),0)/crisDays.length:null,(A.pau||0)+(A.cri||0)>0?(A.pau||0)/((A.pau||0)+(A.cri||0)):null]),
  auto:av([A.mat?.r,A.dem?.r,A.prof!==null&&A.days?Math.min(1,A.prof/(3*A.days)):null,A.seul!==null&&A.days?Math.min(1,A.seul/(30*A.days)):null]),
  att:av([A.bloc?.r,A.pret?.r,A.rap!==null&&A.days?Math.max(0,1-A.rap/(5*A.days)):null])};
 A.G=av(Object.values(A.P));
 return A;
}
const AG={};const aggC=mk=>AG[mk]||(AG[mk]=agg(mk));
const dlt=(a,b,u='pts',inv)=>a===null||b===null||a===undefined||b===undefined?'':`<span class="${(inv?a<=b:a>=b)?'up':'down'}">${a>=b?'▲ +':'▼ '}${Math.round((a-b)*10)/10} ${u}</span>`;

/* ---- db ---- */
const q={};
function chain(k,f){q[k]=(q[k]||Promise.resolve()).then(f).catch(e=>{console.error(e);S.err=true;flash("Enregistrement impossible : vérifiez la connexion ou vos droits de modification.")});return q[k]}
function flash(t){let n=document.getElementById('flash');if(!n){n=document.createElement('div');n.id='flash';n.className='note';n.style.cssText='position:fixed;left:16px;right:16px;bottom:calc(92px + env(safe-area-inset-bottom,0px));z-index:9;max-width:600px;margin:auto;box-shadow:0 6px 24px #0003';document.body.append(n)}n.textContent=t;n.hidden=false;clearTimeout(flash.t);flash.t=setTimeout(()=>n.hidden=true,4000)}
function deep(a,b){for(const k in b){if(b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])){a[k]=deep(a[k]&&typeof a[k]==='object'?{...a[k]}:{},b[k])}else a[k]=b[k]}return a}
const evExists={};
function saveEval(mk,patch){
 S.evals[mk]=deep({...(S.evals[mk]||{monday:mk})},patch);for(const k in AG)delete AG[k];
 if(!S.db)return;const ref=S.db.doc('evals/'+mk);
 chain('ev'+mk,async()=>{if(evExists[mk])await ref.update(patch);else{const s=await ref.get();if(s.exists){evExists[mk]=true;await ref.update(patch)}else{await ref.set(deep({monday:mk},patch));evExists[mk]=true}}});
}
const setDay=(d,path,v)=>{if(path!=='valid')unval(d);saveEval(mondayOf(parse(d)),{days:{[d]:nest(path,v)}})};
function unval(d){if(S.role==='avs'&&DD(d).valid){saveEval(mondayOf(parse(d)),{days:{[d]:{valid:null}}});flash('Fiche modifiée après validation : validez-la à nouveau en bas de page.')}}
function saveObj(id,patch,create){
 S.objs[id]=create?{...patch,id}:deep({...S.objs[id]},patch);
 if(S.db){const ref=S.db.doc('objectifs/'+id);chain('o'+id,()=>create?ref.set(patch):ref.update(patch))}
 render();
}
function draw(mk,who){
 const bank=who==='avs'?VBANK:BANK,act=objsIn(mk,who),need=4-act.length;if(need<=0)return;
 const used=new Set(Object.values(S.objs).filter(o=>o.who===who&&(o.closedAt||activeIn(o,mk))).map(o=>o.bank));
 let pool=Object.keys(bank).filter(k=>!act.some(o=>o.bank===k)&&!used.has(k));
 if(pool.length<need)pool=Object.keys(bank).filter(k=>!act.some(o=>o.bank===k));
 const covered=new Set(act.map(o=>bank[o.bank][0])),pick=[];
 pool.sort(()=>Math.random()-.5).sort((a,b)=>(covered.has(bank[a][0])?1:0)-(covered.has(bank[b][0])?1:0));
 for(const k of pool){if(pick.length>=need)break;if((k==='A4'&&pick.includes('A3'))||(k==='A3'&&pick.includes('A4')))continue;if(pick.some(x=>bank[x][0]===bank[k][0])&&pool.some(y=>!pick.includes(y)&&!covered.has(bank[y][0])&&!pick.some(x=>bank[x][0]===bank[y][0])))continue;pick.push(k)}
 for(const k of pick)saveObj(mk+'_'+who+'_'+k,{bank:k,who,start:mk,weeks:bank[k][3]||1,days:{},closedAt:null},true);
}

/* ---- composants ---- */
const getV=path=>{if(path.startsWith('o:')){const[,id,k]=path.split(':');return S.objs[id]?.days?.[S.day]?.[k]}return gp(DD(S.day),path.slice(2))};
function setV(path,v){
 if(getV(path)===v||(v==null&&getV(path)==null))return;
 unval(S.day);
 if(path.startsWith('o:')){const[,id,k]=path.split(':'),cur=S.objs[id]?.days?.[S.day]||{};if(isNum(v))v=Math.min(100,v);const p={[k]:v};
  if(k==='ok'&&isNum(v)&&isNum(cur.n)&&v>cur.n){p.ok=cur.n;flash('Les réussites ne peuvent pas dépasser les occasions.')}
  if(k==='n'&&isNum(v)&&isNum(cur.ok)&&cur.ok>v)p.ok=v;
  saveObj(id,{days:{[S.day]:p}});return}
 const pp=path.slice(2),dd=DD(S.day);let patch=nest(pp,v);
 if(pp.endsWith('.ok')&&isNum(v)){const n=gp(dd,pp.slice(0,-3)+'.n');if(isNum(n)&&v>n){patch=nest(pp,n);flash('Les réussites ne peuvent pas dépasser le total.')}}
 if(pp.endsWith('.n')&&isNum(v)){const ok=gp(dd,pp.slice(0,-2)+'.ok');if(isNum(ok)&&ok>v)patch=nest(pp.slice(0,-2),{n:v,ok:v})}
 if(pp==='cri'&&v===0&&dd.crid!=null)patch.crid=null;
 saveEval(mondayOf(parse(S.day)),{days:{[S.day]:patch}});render()}
const stp=(path,u)=>{const v=getV(path),id='n-'+path.replace(/[^a-z0-9]/gi,'-');return `<div class="stp"><button data-st="${path}|-1" aria-label="Moins">−</button><input id="${id}" data-num="${path}" type="number" inputmode="numeric" min="0" max="${path.startsWith('o:')?100:999}" value="${isNum(v)?v:''}" placeholder="–"><button data-st="${path}|1" aria-label="Plus">+</button>${u?`<span class="mut small">${esc(u)}</span>`:''}</div>`};
const seg=(path,opts,c)=>{const v=getV(path);return `<div class="seg" ${c?`style="--c:${c}"`:''}>${opts.map(([k,l])=>`<button data-ch="${path}|${k}" class="${v===k?'on':''}">${esc(l)}</button>`).join('')}${v?`<button class="ghost small" data-ch="${path}|">Effacer</button>`:''}</div>`};
function pairW(path,a,b,pn,pk){pn=pn||path+'.n';pk=pk||path+'.ok';const n=getV(pn),ok=getV(pk);return `<div class="pair"><div><span>${esc(a)}</span>${stp(pn)}</div><div><span>${esc(b)}</span>${stp(pk)}</div></div>${isNum(n)&&isNum(ok)&&ok>n?`<div class="warn">Incohérent : ${esc(b.toLowerCase())} (${ok}) dépasse ${esc(a.toLowerCase())} (${n}).</div>`:isNum(n)&&n>0&&isNum(ok)?`<div class="res mut">${ok} sur ${n} = ${Math.round(ok/n*100)} %</div>`:''}`}
function field(f,c){const p='d:'+f.k,dd=DD(S.day);let w,note='';
 if(f.k==='crid'&&!(isNum(dd.cri)&&dd.cri>0))return '';
 if(f.t==='pair')w=pairW(p,f.a,f.b);else if(f.t==='num')w=stp(p,f.u);else w=seg(p,f.o,c);
 if(f.k==='lect')w+=`<div class="seg" style="margin-top:6px"><button data-ch="d:lect|nf" class="${dd.lect==='nf'?'on':''}">Pas faite aujourd’hui</button></div>`;
 if(f.k==='ma'&&(parse(S.day).getDay()===3||dd.pres==='d'))note='<div class="h"><b>Facultatif aujourd’hui</b> (mercredi ou demi-journée).</div>';
 let extra='';
 if(f.k==='mat'){const nc=Object.values(dd.cours||{}).filter(Boolean).length,n=dd.mat?.n;if(nc&&isNum(n)&&n!==nc)extra=`<div class="warn">À vérifier : ${nc} matière${nc>1?'s':''} cochée${nc>1?'s':''} dans « Cours du jour », mais ${n} cours suivi${n>1?'s':''} noté${n>1?'s':''} ici.</div>`}
 if(f.k==='dem'){const n=dd.dem?.n,cn=dd.cons?.n;if(isNum(n)&&isNum(cn)&&n>cn)extra=`<div class="warn">Incohérent : plus de consignes de travail (${n}) que de consignes observées (${cn}).</div>`}
 if(f.k==='ref'){const n=getV('d:cons.n'),r=getV('d:ref');if(isNum(n)&&isNum(r)&&r>n)extra=`<div class="warn">Incohérent : plus de consignes redites (${r}) que de consignes observées (${n}).</div>`}
 if(f.k==='crid'){const c2=getV('d:cri'),dd=getV('d:crid');if(isNum(dd)&&dd>0&&!(isNum(c2)&&c2>0))extra=`<div class="warn">Incohérent : une durée est notée mais aucune crise.</div>`}
 if(f.k==='calm'){const c2=getV('d:cri'),pa=getV('d:pau'),ca=getV('d:calm');if(isNum(ca)&&ca>(c2||0)+(pa||0)+3)extra=`<div class="warn">À vérifier : beaucoup de retours au calme pour peu de crises ou de pauses.</div>`}
 return `<div class="f" id="f-${f.k}"><p>${esc(f.l)}</p><div class="h">${esc(f.h)}</div>${note}${w}${extra}</div>`}
function objInput(o){const I=info(o),r=I.r,P=PC[I.p],p='o:'+o.id+':',sc=dayScore(o,S.day);
 let w;if(LINK[o.bank]){const v=oval(o,S.day);w=`<div class="ro"><b>Se remplit tout seul</b> à partir de ${LSRC[o.bank]}${o.bank==='V9'?'':' (plus bas dans la fiche)'} : ${v?(r.t==='r'?`${isNum(v.ok)?v.ok:'–'} sur ${v.n}`:r.t==='y'?(v.y?'oui':'non'):v.c):'pas encore rempli'}.</div>`}
 else if(r.t==='r')w=pairW('',r.a,r.b,p+'n',p+'ok');
 else if(r.t==='c'||r.t==='x')w=stp(p+'c',r.u);
 else{const v=getV(p+'y');w=`<div class="seg" style="--c:${P.c}"><button data-yn="${p}y|1" class="${v===true?'on':''}">Oui</button><button data-yn="${p}y|0" class="${v===false?'on':''}">Non</button>${typeof v==='boolean'?`<button class="ghost small" data-yn="${p}y|">Effacer</button>`:''}</div>`}
 return `<div class="f" id="f-o-${o.id}" style="--c:${P.c}"><p><span class="dot"></span> ${esc(I.t)} <span class="mut small">· ${o.who==='avs'?'⟦A⟧':'⟦E⟧'}</span></p><div class="h">${esc(I.c)} <b class="rule">100/100 si ${esc(ruleTxt(r).replace(/^Réussi si /,''))}</b></div>${w}${isNum(sc)?`<span class="dsc" style="background:${scCol(sc)}">Note du jour : ${sc}/100</span>`:sc==='na'?'<div class="res mut">Pas d’occasion aujourd’hui (ne compte pas)</div>':''}</div>`}

/* ---- journal des saisies (chacun voit celles de l'autre) ---- */
const FL={};Object.values(F).flat().forEach(f=>{if(f.t==='pair'){FL[f.k+'.n']=[f.l+' – '+f.a.toLowerCase()];FL[f.k+'.ok']=[f.l+' – '+f.b.toLowerCase()]}else FL[f.k]=[f.l,f.o,f.u]});
Object.assign(FL,{pres:['Présence',PRES],ok:['Carnet – une réussite'],ko:['Carnet – une difficulté'],som:['Sommeil',null,'h'],dm:['Devoirs à la maison',[['all','Tout'],['part','En partie'],['none','Non'],['x','Pas de devoirs']]],mc:['Remarque maison']});
const fv=(v,o,u)=>v===null||v===undefined?'effacé':typeof v==='boolean'?(v?'Oui':'Non'):o?((o.find(x=>x[0]===v)||[])[1]||v):typeof v==='string'?'« '+(v.length>90?v.slice(0,90)+'…':v)+' »':v+(u?' '+u:'');
function leaves(o,p,out){for(const k in o){const v=o[k],q=p?p+'.'+k:k;if(v&&typeof v==='object'&&!Array.isArray(v)&&k!=='valid'&&!(/^cours\.\w+$/.test(q)&&Object.keys(v).length===1&&v.t===null))leaves(v,q,out);else out.push([q,v])}return out}
function describe(r){const p=r.patch||{},L=[],dn=d=>fr(d,{weekday:'long',day:'numeric'});
 if(r.collection==='evals'){
  if(p.days)for(const d in p.days)leaves(p.days[d],'',[]).forEach(([k,v])=>{
   if(k==='valid'){L.push([d+':valid','Fiche du '+dn(d)+(v?' validée':' à revalider (modifiée après validation)'),d]);return}
   const m=k.match(/^cours\.(\w+)(?:\.(\w+))?$/);let lab,val;
   if(m){const mn=MATN[m[1]]||m[1];if(!m[2]){L.push([d+':'+k,`${dn(d)} · ${mn} : ${v?'cours ajouté':'cours retiré'}`,d]);return}
    lab=mn+' – '+({t:'travail fait',or:'participations orales',nt:'note Pronote',c:'remarque'}[m[2]]||m[2]);val=fv(v,m[2]==='t'?TRAV:null,m[2]==='nt'?'/20':'')}
   else{const f=FL[k]||[k];lab=f[0];val=fv(v,f[1],f[2])}
   L.push([d+':'+k,`${dn(d)} · ${lab} : ${val}`,d])});
  if(p.cAvs!==undefined)L.push([r.doc_id+':cAvs',`Commentaire du bilan, semaine ${weekNo(r.doc_id)} : ${fv(p.cAvs)}`,null]);
  if(p.cParent!==undefined)L.push([r.doc_id+':cParent',`Commentaire de Papa, semaine ${weekNo(r.doc_id)} : ${fv(p.cParent)}`,null]);
 }else if(r.collection==='objectifs'){const o=S.objs[r.doc_id],t=o&&(o.bank in bankOf(o))?info(o).t:'Objectif';
  if(p.bank&&p.start)L.push([r.doc_id+':new','Objectif tiré : '+t,null]);
  else{if(p.days)for(const d in p.days){const x=p.days[d];for(const k in x)L.push([r.doc_id+':'+d+':'+k,`${dn(d)} · ${t} – ${({n:'occasions',ok:'réussites',c:'nombre',y:'réponse'})[k]||k} : ${fv(x[k])}`,d])}
   if(p.weeks!==undefined)L.push([r.doc_id+':w',`${t} : durée passée à ${p.weeks} semaine${p.weeks>1?'s':''}`,null]);
   if(p.closedAt!==undefined)L.push([r.doc_id+':c',`${t} : ${p.closedAt?'marqué acquis':'validation annulée'}`,null])}}
 return L}
const other=()=>S.role==='parent'?'avs':'parent',OL=()=>S.role==='parent'?'⟦A⟧':'Papa';
const xRows=()=>S.jr.filter(r=>r.role===other());
const hm=t=>new Date(t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
let VU='';try{VU=localStorage.getItem('jrVu')||''}catch(e){}
const unseen=()=>xRows().filter(r=>new Date(r.at)>new Date(VU||0)).length;
function xDay(d){let n=new Set(),last=null;xRows().forEach(r=>describe(r).forEach(([k,,dd])=>{if(dd===d){n.add(k);if(!last||new Date(r.at)>new Date(last))last=r.at}}));return{n:n.size,last}}
function vSaisies(){
 const mk=S.wk,rows=xRows();
 const over=wdays(mk).map((d,i)=>{const x=DD(d),o=xDay(d),v=x.valid;
  const st=v?`✓ Validée par ${v.by==='avs'?'⟦A⟧':'Papa'} à ${hm(v.at)}`:o.n?'Remplie en partie, pas encore validée':d>TODAY?'À venir':x.pres==='a'?'Absent':x.pres==='f'?'Pas cours':'Rien saisi par '+OL();
  return `<tr><td>${DAYN[i]} ${parse(d).getDate()}</td><td>${st}</td><td class="n">${o.n}</td><td>${o.last?esc(new Date(o.last).toLocaleString('fr-FR',{weekday:'short',hour:'2-digit',minute:'2-digit'})):'–'}</td><td><button class="ghost small" data-open="${d}">Voir la fiche</button></td></tr>`}).join('');
 const seen=new Set(),feed=[];for(const r of rows){for(const[k,t]of describe(r)){if(seen.has(k))continue;seen.add(k);feed.push([r.at,t])}if(feed.length>=120)break}
 let fh='',cur='';feed.forEach(([at,t])=>{const day=new Date(at).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});if(day!==cur){if(cur)fh+='</ul>';fh+=`<h3 style="margin:16px 0 4px">${esc(day)}</h3><ul class="feed">`;cur=day}fh+=`<li><time>${hm(at)}</time><span>${esc(t)}${S.since&&new Date(at)>new Date(S.since)?'<span class="chip">nouveau</span>':''}</span></li>`});if(cur)fh+='</ul>';
 const out=wkNav()+`<h2>Ce que ${OL()} a enregistré</h2><p class="mut">Mis à jour en direct : chaque réponse de ${OL()} apparaît ici quelques secondes après sa saisie. Une pastille rouge sur l’onglet indique les nouvelles saisies depuis votre dernière visite.</p>
 <div class="card sec"><h3>Fiches de la semaine ${weekNo(mk)}</h3><div class="tw"><table class="stack"><thead><tr><th>Jour</th><th>État de la fiche</th><th>Réponses de ${OL()}</th><th>Dernière saisie</th><th></th></tr></thead><tbody>${over}</tbody></table></div></div>
 <div class="card sec"><h3>Dernières saisies de ${OL()}</h3><p class="small mut">Pour chaque réponse, la dernière valeur entrée et son heure.</p>${fh||`<p class="mut">Aucune saisie de ${OL()} pour l’instant. Le relevé démarre le 15 décembre 2026 : les saisies plus anciennes restent visibles dans les fiches, sans l’heure.</p>`}</div>`;
 VU=new Date().toISOString();try{localStorage.setItem('jrVu',VU)}catch(e){}
 return out}

/* ---- fiche complète ? (règle des 99 % pour l'AESH) ---- */
function manque(d){const dd=DD(d),L=[],add=(id,l,ok)=>L.push({id,l,ok:!!ok});
 add('f-pres','Présence de ⟦E⟧',dd.pres);
 if(dd.pres==='j'||dd.pres==='d'){
  objsIn(mondayOf(parse(d))).forEach(o=>{if(LINK[o.bank])return;const v=o.days?.[d]||{},r=info(o).r;add('f-o-'+o.id,'Objectif : '+info(o).t,r.t==='r'?isNum(v.n)&&(v.n===0||isNum(v.ok)):r.t==='y'?typeof v.y==='boolean':isNum(v.c))});
  const wed=parse(d).getDay()===3;
  POLES.forEach(P=>F[P.id].forEach(f=>{const v=dd[f.k];
   if(f.k==='crid'&&!(isNum(dd.cri)&&dd.cri>0))return;
   if(f.k==='ma'&&(wed||dd.pres==='d'))return;
   add('f-'+f.k,f.l,f.t==='pair'?v&&isNum(v.n)&&(v.n===0||isNum(v.ok)):f.t==='num'?isNum(v)||(f.k==='lect'&&v==='nf'):!!v)}));
  const c=dd.cours||{},sel=MAT.filter(([k])=>c[k]);
  add('f-cours','Cours du jour : cocher les matières',sel.length);
  sel.forEach(([k,n])=>add('f-cours-'+k,n+' : travail demandé en classe',c[k].t));
  add('f-jok','Carnet : une réussite du jour',String(dd.ok||'').trim());
 }
 return L}
function taux(d){const L=manque(d),ok=L.filter(x=>x.ok).length;return{L,p:Math.floor(ok/L.length*100),miss:L.filter(x=>!x.ok)}}
const started=d=>!!DD(d).pres;
function bloque(){if(S.role!=='avs'||S.tab!=='jour'||S.day>TODAY||!started(S.day))return null;const t=taux(S.day);return t.p>=99?null:t}
function alerteManque(t,quoi){S.showMiss=true;flash(`${quoi} impossible : la fiche est remplie à ${t.p} %. Il manque ${t.miss.length} réponse${t.miss.length>1?'s':''} (liste en bas de page).`);render();setTimeout(()=>{const m=document.getElementById('miss');if(m)m.scrollIntoView({behavior:'smooth',block:'center'})},60)}
/* ---- depuis la dernière visite ---- */
function depuis(){if(!S.since)return '';const rows=xRows().filter(r=>new Date(r.at)>new Date(S.since));if(!rows.length||S.hideSince)return '';
 const seen=new Set(),L=[];for(const r of rows)for(const[k,t]of describe(r)){if(seen.has(k))continue;seen.add(k);L.push([r.at,t])}
 const quand=new Date(S.since).toLocaleString('fr-FR',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
 return `<div class="card since"><div class="obh"><b>Depuis votre dernière visite (${esc(quand)}), ${OL()} a rempli ou modifié ${L.length} réponse${L.length>1?'s':''}</b><button class="ghost small" data-hidesince="1">Masquer</button></div><ul class="small">${L.slice(0,8).map(([at,t])=>`<li>${esc(new Date(at).toLocaleString('fr-FR',{weekday:'short',hour:'2-digit',minute:'2-digit'}))} — ${esc(t)}</li>`).join('')}</ul>${L.length>8?`<p class="small">… et ${L.length-8} autre${L.length-8>1?'s':''}.</p>`:''}<button class="small" data-tab="saisies">Voir tout le détail</button></div>`}

/* ---- vues ---- */
const TABS=[['jour','Fiche du jour'],['obj','Objectifs'],['bilan','Bilan du vendredi'],['saisies','Saisies de ⟦A⟧'],['guide','Guide AESH'],['reglages','Réglages']];
function renderChrome(){
 const nb=unseen();document.getElementById('tabs').innerHTML=T(TABS.map(([k,n])=>`<button data-tab="${k}" class="${S.tab===k?'on':''}">${k==='saisies'?'Saisies de '+OL():n}${k==='saisies'&&nb&&S.tab!=='saisies'?`<span class="nb">${nb>99?'99+':nb}</span>`:''}</button>`).join(''));
 document.getElementById('role').innerHTML=`<div class="who"><span>Connecté : <b>${S.role==='avs'?'⟦A⟧ (AESH)':'Papa'}</b></span><button data-logout="1">Se déconnecter</button></div>`;
}
function countdown(){
 const now=new Date(),fri=parse(addD(CUR,4));fri.setHours(16,0,0,0);const el=document.getElementById('count');
 if(now>=fri){el.innerHTML=`Bilan de la semaine ${weekNo(CUR)}<b>Disponible</b><span class="small">Onglet Bilan du vendredi</span>`;return}
 const ms=fri-now,d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60;
 el.innerHTML=`Bilan vendredi ${fr(addD(CUR,4))} à 16 h<b>${d?d+' j ':''}${h} h ${String(m).padStart(2,'0')}</b><span class="small">Semaine ${weekNo(CUR)} du suivi</span>`;
}
function wkNav(){const ws=weeks(),i=ws.indexOf(S.wk);
 return `<div class="wk"><button class="ghost" data-wk="-1" ${i<=0?'disabled':''} aria-label="Semaine précédente">‹</button><strong>Semaine ${weekNo(S.wk)}</strong><span class="mut">du ${fr(S.wk)} au ${fr(addD(S.wk,4),{day:'numeric',month:'long',year:'numeric'})}</span><button class="ghost" data-wk="1" ${i>=ws.length-1?'disabled':''} aria-label="Semaine suivante">›</button>${S.wk!==CUR?'<button class="ghost" data-wk="0">Cette semaine</button>':''}</div>`}
function vJour(){
 const d=S.day,dd=DD(d),pr=dd.pres,objs=objsIn(S.wk);
 const pick=`<div class="daypick">${wdays(S.wk).map((x,i)=>{const p=DD(x).pres;return `<button data-day="${x}" class="${x===d?'on':''}">${DAYN[i]} ${parse(x).getDate()}<i>${DD(x).valid?'✓ validé':p==='a'?'Absent':p==='f'?'Pas cours':p?'● en cours':x>TODAY?'':'à remplir'}</i></button>`}).join('')}</div>`;
 let h=wkNav()+pick+`<h2>${esc(fr(d,{weekday:'long',day:'numeric',month:'long'}))}</h2>`+(dd.valid?`<p><span class="vok">✓ Fiche validée</span> <span class="small mut">le ${esc(new Date(dd.valid.at).toLocaleString('fr-FR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}))} par ${dd.valid.by==='avs'?'⟦A⟧':'Papa'}</span></p>`:'<p class="small mut">Chaque réponse s’enregistre dès que vous la touchez. Validez la fiche en bas de page quand elle est complète.</p>');
 h=depuis()+h;
 {const o=xDay(d);h+=`<div class="xban"><span>${o.n?`${OL()} a rempli <b>${o.n}</b> réponse${o.n>1?'s':''} sur cette fiche · dernière saisie à <b>${hm(o.last)}</b>`:OL()+' n’a encore rien saisi sur cette fiche.'}</span><button class="ghost small" data-tab="saisies">Voir ses saisies</button></div>`}
 if(d>TODAY){if(S.role==='avs')return h+`<div class="note">Ce jour n’est pas encore arrivé : la fiche s’ouvrira le jour même.</div>`;h+=`<div class="note">Ce jour n'est pas encore passé.</div>`}
 h+=`<div class="card"><div class="f" id="f-pres"><p>Présence de ⟦E⟧</p><div class="h">« Pas cours » et « Absent » ne comptent pas dans les scores : la courbe ne chute pas pendant les vacances.</div>${seg('d:pres',PRES)}</div></div>`;
 if(pr==='j'||pr==='d'){
  h+=`<div class="card sec"><h2>Objectifs du jour</h2><div class="h">Entrez des chiffres : la réussite du jour est calculée selon le critère de chaque objectif.</div>${objs.map(objInput).join('')||'<p class="mut">Aucun objectif : tirez-en dans l’onglet Objectifs.</p>'}</div>`;
  h+=POLES.map(P=>`<div class="card sec" style="--c:${P.c}"><div class="phd"><span class="dot"></span><h2 style="margin:0">${P.n}</h2></div>${F[P.id].map(f=>field(f,P.c)).join('')}</div>`).join('');
  const cours=dd.cours||{},sel=MAT.filter(([k])=>cours[k]);
  h+=`<div class="card sec" id="f-cours"><h2>Cours du jour</h2><div class="h">Touchez les matières qui ont eu cours aujourd'hui, puis notez seulement ce qui s'observe. L'AESH n'évalue pas le niveau : la note vient de Pronote si le professeur en a donné une.</div>
  <div class="chips">${MAT.map(([k,n])=>`<button data-cours="${k}" class="${cours[k]?'on':''}">${n}</button>`).join('')}</div>
  ${sel.map(([k,n])=>{const c=cours[k];return `<div class="course" id="f-cours-${k}"><h3>${n}</h3><p class="h" style="margin-bottom:4px">Travail demandé en classe</p>${seg('d:cours.'+k+'.t',TRAV)}
  <div class="pair" style="margin-top:10px"><div><span>Note Pronote (sur 20, facultatif)</span><input id="nt-${k}" data-note="${k}" type="number" inputmode="decimal" min="0" max="20" step="0.5" value="${isNum(c.nt)?c.nt:''}" placeholder="–" style="width:110px"></div></div>
  <input id="cc-${k}" data-cc="${k}" placeholder="Remarque courte (facultatif)" value="${esc(c.c)}" style="margin-top:10px"></div>`}).join('')}</div>`;
 }
 h+=`<div class="two sec"><div class="card" id="f-jok"><h3>Carnet de ⟦A⟧</h3><label class="h" for="jok">Une réussite, en une phrase</label><textarea id="jok" data-txt="ok" rows="2">${esc(dd.ok)}</textarea><label class="h" for="jko" style="display:block;margin-top:8px">Une difficulté et ce qui s'est passé juste avant (facultatif)</label><textarea id="jko" data-txt="ko" rows="2">${esc(dd.ko)}</textarea></div>
 <div class="card"><h3>À la maison (Papa)</h3>${S.role==='avs'?`<p class="small mut">Rempli par Papa le soir, en lecture seule.</p><div class="ro">Sommeil : ${isNum(dd.som)?dd.som+' h':'–'}<br>Devoirs à la maison : ${({all:'tout',part:'en partie',none:'non',x:'pas de devoirs'})[dd.dm]||'–'}<br>Remarque : ${dd.mc?esc(dd.mc):'–'}</div>`:`<div class="f"><p>Heures de sommeil la nuit d'avant</p>${stp('d:som','h')}</div><div class="f"><p>Devoirs faits à la maison</p>${seg('d:dm',[['all','Tout'],['part','En partie'],['none','Non'],['x','Pas de devoirs']])}</div><label class="h" for="jm">Remarque (humeur, événement)</label><textarea id="jm" data-txt="mc" rows="2">${esc(dd.mc)}</textarea>`}</div></div>`;
 const t=taux(d),av=S.role==='avs';
 h+=`<details class="card sec" id="miss" ${S.showMiss||t.p>=60?'open':''}><summary><b>Fiche remplie à ${t.p} %</b> · ${t.miss.length?`${t.miss.length} réponse${t.miss.length>1?'s':''} manquante${t.miss.length>1?'s':''}`:'tout est rempli'}</summary><div class="meter" style="margin-top:8px"><i style="width:${t.p}%;background:${scCol(t.p)}"></i></div>${t.miss.length?`<ul class="miss small">${t.miss.map(m=>`<li><button class="ghost small" data-go="${m.id}">${esc(m.l)} →</button></li>`).join('')}</ul>`:''}<p class="small mut">${av?'La fiche doit être remplie à au moins 99 % pour être enregistrée et pour quitter cette page.':'En tant que Papa, vous pouvez enregistrer même si la fiche est incomplète.'}</p></details>
 <div class="savebar"><button data-back="1">← Retour</button><button class="primary${av&&t.p<99?' off':''}" data-save="1">✓ Enregistrer la fiche${av?` (${t.p} %)`:''}</button></div>`;
 return h;
}
function objCard(o){
 const I=info(o),P=PC[I.p],mk=S.wk,st=status(o,mk),ws=weekScore(o,mk),ts=totalScore(o);
 const wi=Math.min(o.weeks,Math.max(1,Math.round((parse(mk)-parse(o.start))/6048e5)+1)),end=addD(o.start,7*o.weeks-3);
 const crit=ruleTxt(I.r).replace(/^Réussi si /,''),critTxt=crit.charAt(0).toUpperCase()+crit.slice(1);
 const days=wdays(mk).map((d,i)=>{const x=dayScore(o,d),pr=DD(d).pres,ab=pr==='a'||pr==='f';
  if(isNum(x))return `<li class="sc" style="background:${scCol(x)}"><b>${DAYN[i]}</b><strong>${x}</strong></li>`;
  const[c,l]=x==='na'?['d-na','Pas d’occasion']:ab?['d-ab',pr==='a'?'Absent':'Pas cours']:d>TODAY?['d-fu','À venir']:['d-nn','Non noté'];return `<li class="${c}"><b>${DAYN[i]}</b><span>${l}</span></li>`}).join('');
 const segs=Array.from({length:o.weeks},(_,k)=>`<i class="${k+1<wi?'past':k+1===wi?'now':''}"></i>`).join('');
 return `<article class="card obj" style="--c:${P.c}">
 <div class="oh"><span class="tag" style="background:${P.c}">${P.n}</span><span class="badge" style="--b:${STN[st][1]}">${STN[st][0]}</span></div>
 <h3 style="margin:0">${esc(I.t)}</h3><p class="oc">${esc(I.c)}</p>
 <div class="crit"><b>100/100 dans la journée si…</b>${esc(critTxt)}</div>
 <div class="ob"><div class="obh" style="align-items:flex-end"><b>Note de la semaine</b><span class="big" style="color:${scCol(ws)}">${ws??'–'}<small> /100</small></span></div>
 <div class="meter" role="img" aria-label="Note de la semaine ${ws??0} sur 100"><i style="width:${ws??0}%;background:${scCol(ws)}"></i></div><ul class="days">${days}</ul>
 <div class="small mut" style="margin-top:6px">${I.r.wk?`Semaine à 100/100 avec ${I.r.wk} jours à 100.`:'Moyenne des jours notés.'} Semaine réussie à partir de 80/100.</div></div>
 <div class="ob"><div class="obh"><b>Durée prévue : ${o.weeks} semaine${o.weeks>1?'s':''}</b><span>Semaine ${wi} sur ${o.weeks} · jusqu’au ${fr(end)}</span></div><div class="segs">${segs}</div>
 <div class="obh small mut" style="margin:6px 0 0"><span>Note moyenne depuis le début : <b style="color:${scCol(ts)}">${ts??'–'}/100</b></span></div></div>
 ${I.tip?`<div class="tip"><b>Conseil :</b> ${esc(I.tip)}</div>`:''}
 <div class="oa">${o.closedAt?`<button class="ghost" data-reopen="${o.id}">Annuler la validation</button>`:`<button class="primary" data-close="${o.id}">✓ Objectif acquis</button>`}<div class="dur"><span class="small mut">Durée</span><button data-wks="${o.id}|-1" ${o.weeks<=wi?'disabled':''} aria-label="Raccourcir d’une semaine">− 1 sem.</button><button data-wks="${o.id}|1" aria-label="Prolonger d’une semaine">+ 1 sem.</button></div></div></article>`}
function vObj(){
 const mk=S.wk,ch=objsIn(mk,'enfant'),av=objsIn(mk,'avs');
 const drawBtn=(who,n)=>n<4?`<button class="primary" data-draw="${who}">Tirer ${4-n} objectif${4-n>1?'s':''} au hasard</button>`:'';
 return wkNav()+`<ul class="howto"><li><b>1. On note dans « Fiche du jour »</b>Entrez les chiffres de la journée (+ / −). Rien à remplir ici.</li><li><b>2. Note du jour sur 100</b>Calculée automatiquement. 100/100 = le critère de l’objectif est atteint.</li><li><b>3. Note de la semaine</b>Moyenne des jours notés. 80/100 ou plus = semaine réussie. Pas encore acquis ? « + 1 sem. ».</li></ul>
 <div class="sec"><div class="grow" style="justify-content:space-between"><h2>Objectifs de ⟦E⟧</h2>${drawBtn('enfant',ch.length)}</div><div class="grid">${ch.map(objCard).join('')||'<p class="mut">Aucun objectif cette semaine.</p>'}</div></div>
 <div class="sec"><div class="grow" style="justify-content:space-between"><h2>Objectifs de ⟦A⟧ (AESH)</h2>${drawBtn('avs',av.length)}</div><div class="grid">${av.map(objCard).join('')||'<p class="mut">Aucun objectif cette semaine.</p>'}</div></div>`;
}
function donut(mk){
 const os=objsIn(mk),cnt={done:0,good:0,prog:0,weak:0,none:0};os.forEach(o=>cnt[status(o,mk)]++);const tot=os.length||1,C=2*Math.PI*60;let off=0;
 const segs=Object.entries(cnt).filter(([,n])=>n).map(([k,n])=>{const l=n/tot*C,s=`<circle r="60" cx="80" cy="80" fill="none" stroke="${STN[k][1]}" stroke-width="28" stroke-dasharray="${l} ${C-l}" stroke-dashoffset="${-off}" transform="rotate(-90 80 80)"/>`;off+=l;return s}).join('');
 return `<div class="grow" style="gap:18px"><svg viewBox="0 0 160 160" width="170" height="170" role="img" aria-label="Répartition des objectifs">${os.length?segs:`<circle r="60" cx="80" cy="80" fill="none" stroke="var(--grey)" stroke-width="28"/>`}<text x="80" y="78" text-anchor="middle" font-size="30" font-weight="900" fill="currentColor">${os.length}</text><text x="80" y="100" text-anchor="middle" font-size="13" fill="currentColor">objectifs</text></svg>
 <div class="legend" style="flex-direction:column">${Object.entries(cnt).map(([k,n])=>`<span><i class="dot" style="--c:${STN[k][1]}"></i>${STN[k][0]} : <b>${n}</b></span>`).join('')}</div></div>`}
function lineChart(el){
 const ws=weeks().filter(mk=>aggC(mk).days>0||mk===S.wk),W=Math.max(280,el.clientWidth),H=240,L=34,R=12,T=12,B=28,x=i=>L+(ws.length<2?(W-L-R)/2:i*(W-L-R)/(ws.length-1)),y=v=>T+(1-v/100)*(H-T-B);
 const series=[...POLES.map(p=>({c:p.c,f:mk=>pct(aggC(mk).P[p.id]),w:2})),{c:'currentColor',f:mk=>pct(aggC(mk).G),w:4}];
 let s=`<svg width="${W}" height="${H}" role="img" aria-label="Évolution des scores par semaine">`;
 for(const g of [0,25,50,75,100])s+=`<line x1="${L}" x2="${W-R}" y1="${y(g)}" y2="${y(g)}" stroke="var(--line)"/><text x="${L-6}" y="${y(g)+4}" text-anchor="end" font-size="11" fill="var(--mut)">${g}</text>`;
 const step=Math.ceil(ws.length/12);ws.forEach((mk,i)=>{if(i%step===0||i===ws.length-1)s+=`<text x="${x(i)}" y="${H-8}" text-anchor="middle" font-size="11" fill="var(--mut)">S${weekNo(mk)}</text>`});
 for(const se of series){let d='',pts='';ws.forEach((mk,i)=>{const v=se.f(mk);if(v===null)return;d+=(d?'L':'M')+x(i)+' '+y(v);pts+=`<circle cx="${x(i)}" cy="${y(v)}" r="${se.w+1}" fill="${se.c}"/>`});if(d)s+=`<path d="${d}" fill="none" stroke="${se.c}" stroke-width="${se.w}" stroke-linejoin="round"/>${pts}`}
 el.innerHTML=s+'</svg>';
}
const fR=r=>r?`${r.ok}/${r.n} (${pct(r.r)} %)`:'–';
const fN=(v,u='')=>v===null||v===undefined?'–':`${Math.round(v*10)/10}${u}`;
function rows(mk){const A=aggC(mk);return[
 ['Compréhension','Consignes comprises du premier coup',fR(A.cons)],['Compréhension','Consignes redites seul',fR(A.ref)],['Compréhension',"Demandes d'aide spontanées",fN(A.aid)],
 ['Mémoire','Test des 2 minutes',fR(A.t2)],['Mémoire','Test des 10 minutes',fR(A.t10)],['Mémoire','Meilleur temps carte de 10 mots',fN(A.lect,' s')],['Mémoire','Devoirs notés seul',A.dev?`${A.dev.seul} jour${A.dev.seul>1?'s':''} sur ${A.dev.n}`:'–'],
 ['Émotions','Météo moyenne (1 calme → 5 crise)',fN(A.met)],['Émotions','Crises',fN(A.cri)],['Émotions','Plus longue crise',fN(A.crid,' min')],['Émotions','Pauses demandées',fN(A.pau)],['Émotions','Retours au calme seul',fN(A.calm)],
 ['Autonomie','Minutes seul en classe',fN(A.seul,' min')],['Autonomie','Matériel sorti seul',fR(A.mat)],['Autonomie','Démarré seul en moins de 2 min',fR(A.dem)],['Autonomie','Consignes du professeur sans relais',fN(A.prof)],['Autonomie','Participations orales',fN(A.oral)],['Autonomie',"Niveau d'aide moyen (1 attendre → 5 faire avec)",fN(A.aide)],
 ['Attitude','Blocs de 10 min tenus',fR(A.bloc)],['Attitude','Rappels à la règle',fN(A.rap)],['Attitude','Échanges positifs avec un camarade',fN(A.cam)],['Attitude','Arrivé prêt',A.pret?`${A.pret.ok} jour${A.pret.ok>1?'s':''} sur ${A.pret.n}`:'–']]}
function matStats(mk){const out={};wdays(mk).filter(present).forEach(d=>{const c=DD(d).cours||{};for(const k in c){if(!c[k])continue;const o=out[k]||(out[k]={n:0,w:0,wn:0,or:0,nt:[],c:[]});o.n++;const t=c[k].t;if(t){o.wn++;o.w+=t==='all'?1:t==='part'?.5:0}if(isNum(c[k].or))o.or+=c[k].or;if(isNum(c[k].nt))o.nt.push(c[k].nt);if(c[k].c)o.c.push(c[k].c)}});return out}
function report(mk){
 const A=aggC(mk),p=prevWk(mk),B=aggC(p),L=[],ds=wdays(mk);
 L.push('BILAN HEBDOMADAIRE — ⟦N⟧, ⟦C⟧, ⟦S⟧');
 L.push(`Semaine ${weekNo(mk)} : du ${fr(mk)} au ${fr(addD(mk,4),{day:'numeric',month:'long',year:'numeric'})} · AESH : ⟦AN⟧`);
 const abs=ds.filter(d=>DD(d).pres==='a').length,nc=ds.filter(d=>DD(d).pres==='f').length;
 L.push(`Jours renseignés : ${A.days} sur 5${abs?` · absent ${abs} j`:''}${nc?` · pas cours ${nc} j`:''}.`,'');
 if(!A.days){L.push('Aucune journée de classe renseignée cette semaine : pas de scores calculés.');}
 else{
 L.push(A.G===null?'Score global : pas assez de données.':`Score global : ${pct(A.G)} %${B.G!==null?` (${pct(A.G)-pct(B.G)>=0?'+':''}${pct(A.G)-pct(B.G)} points par rapport à la semaine ${weekNo(p)})`:''}.`);
 POLES.forEach(P=>{const v=pct(A.P[P.id]),vp=pct(B.P[P.id]);L.push(`• ${P.n} : ${v===null?'pas de données':v+' %'}${v!==null&&vp!==null?` (${v-vp>=0?'+':''}${v-vp})`:''}`)});
 L.push('','Les chiffres de la semaine :');
 rows(mk).forEach((r,i)=>{if(r[2]!=='–'){const pr=rows(p)[i][2];L.push(`  ${r[1]} : ${r[2]}${pr!=='–'?` (sem. préc. : ${pr})`:''}`)}});
 }
 const os=objsIn(mk);if(os.length){L.push('','Objectifs :');os.forEach(o=>{const w=wkStat(o,mk);L.push(`  [${o.who==='avs'?'AESH':'⟦E⟧'}] ${info(o).t} : ${weekScore(o,mk)??'–'}/100 (${STN[status(o,mk)][0]}) — ${w.ok} jour(s) à 100/100`)})}
 const ms=matStats(mk),mk2=Object.keys(ms);if(mk2.length){L.push('','Cours :');mk2.forEach(k=>{const o=ms[k];L.push(`  ${MATN[k]} : ${o.n} cours${o.wn?`, travail fait à ${Math.round(o.w/o.wn*100)} %`:''}${o.or?`, ${o.or} participation(s)`:''}${o.nt.length?`, note(s) : ${o.nt.join(' ; ')}/20`:''}${o.c.length?` — ${o.c.join(' / ')}`:''}`)})}
 const jl=ds.map((d,i)=>{const e=DD(d);return e.ok||e.ko?`  ${DAYN[i]} — ${e.ok?'réussite : '+e.ok:''}${e.ok&&e.ko?' · ':''}${e.ko?'difficulté : '+e.ko:''}`:''}).filter(Boolean);if(jl.length)L.push('','Carnet :',...jl);
 const hm=ds.map((d,i)=>{const e=DD(d);return isNum(e.som)||e.dm||e.mc?`  ${DAYN[i]} — ${isNum(e.som)?e.som+' h de sommeil':''}${e.dm?` · devoirs : ${({all:'tout',part:'en partie',none:'non',x:'pas de devoirs'})[e.dm]}`:''}${e.mc?' · '+e.mc:''}`:''}).filter(Boolean);if(hm.length)L.push('','À la maison :',...hm);
 const ev=S.evals[mk]||{};if(ev.cAvs)L.push('','Commentaire de l’AESH : '+ev.cAvs);if(ev.cParent)L.push('','Commentaire du papa : '+ev.cParent);
 const rf=os.filter(o=>status(o,mk)==='weak').map(o=>info(o).t),low=POLES.map(P=>[P,pct(A.P[P.id])]).filter(x=>x[1]!==null).sort((x,y)=>x[1]-y[1])[0];
 L.push('','Pour la semaine prochaine :');if(rf.length)L.push(`  → Prolonger : ${rf.join(', ')}.`);if(low)L.push(`  → Tirer un nouvel objectif en « ${low[0].n} » (pôle le plus bas : ${low[1]} %).`);if(!rf.length&&!low)L.push('  → Remplir la fiche du jour pour obtenir des propositions.');
 return L.join('\n');
}
function vBilan(){
 const mk=S.wk,p=prevWk(mk),A=aggC(mk),B=aggC(p),os=objsIn(mk),good=os.filter(o=>['done','good'].includes(status(o,mk))).length,ev=S.evals[mk]||{},ms=matStats(mk);
 const best=POLES.map(P=>[P,pct(A.P[P.id])]).filter(x=>x[1]!==null).sort((x,y)=>y[1]-x[1]);
 const title=!A.days?'Aucune journée de classe renseignée pour cette semaine':best.length>1?`${best[0][0].n} en tête à ${best[0][1]} %, ${best[best.length-1][0].n.toLowerCase()} à ${best[best.length-1][1]} %`:'Pas encore assez de chiffres pour comparer les pôles';
 const rp=rows(p);
 return wkNav()+`<h2 style="font-size:clamp(24px,4vw,34px);line-height:1.1">${esc(title)}</h2><p class="mut">${A.days} jour${A.days>1?'s':''} de classe renseigné${A.days>1?'s':''} sur 5. Tous les pourcentages sont calculés à partir des chiffres de la fiche du jour.</p>
 <div class="kpis sec"><div class="card kpi"><span class="mut">Score global</span><b>${pct(A.G)??'–'}${A.G!==null?' %':''}</b>${dlt(pct(A.G),pct(B.G))}</div>
 <div class="card kpi"><span class="mut">Objectifs à 80/100 ou plus</span><b>${good}/${os.length}</b></div>
 <div class="card kpi"><span class="mut">Minutes seul en classe</span><b>${A.seul??'–'}</b>${dlt(A.seul,B.seul,'min')}</div>
 <div class="card kpi"><span class="mut">Crises</span><b>${A.cri??'–'}</b>${dlt(A.cri,B.cri,'',true)}</div></div>
 <div class="two sec"><div class="card"><h3>Les 5 pôles : cette semaine et la précédente</h3>
 <div class="bars">${POLES.map(P=>{const v=pct(A.P[P.id]),vp=pct(B.P[P.id]);return `<div class="row" style="--c:${P.c}"><span class="small">${P.n}</span><div class="tr"><div class="b" style="width:${v??0}%"></div><div class="b prev" style="width:${vp??0}%"></div></div><span class="v">${v??'–'}</span></div>`}).join('')}</div>
 <div class="legend small mut"><span><i class="dot" style="--c:var(--hd)"></i>Semaine ${weekNo(mk)}</span><span><i class="dot" style="--c:var(--grey)"></i>Semaine ${weekNo(p)}</span></div></div>
 <div class="card"><h3>Objectifs de la semaine</h3>${donut(mk)}</div></div>
 <div class="card sec"><h3>Évolution semaine par semaine</h3><div id="lc" style="overflow-x:auto"></div>
 <div class="legend small">${POLES.map(P=>`<span><i class="dot" style="--c:${P.c}"></i>${P.n}</span>`).join('')}<span><i class="dot" style="--c:var(--ink)"></i><b>Global</b></span></div><p class="small mut">Les semaines sans aucune journée de classe (vacances) sont retirées de la courbe.</p></div>
 <div class="two sec"><div class="card"><h3>Jour par jour</h3><div class="bars">${wdays(mk).map((d,i)=>{const x=DD(d),pr=x.pres;return `<div class="row" style="--c:var(--p1)"><span class="small">${DAYN[i]} ${parse(d).getDate()}</span><div class="tr">${pr==='a'||pr==='f'?`<span class="small mut">${pr==='a'?'Absent':'Pas cours'}</span>`:`<div class="b" style="width:${Math.min(100,(x.seul||0)/30*100)}%"></div><div class="b prev" style="background:var(--ko);width:${Math.min(100,(x.cri||0)*25)}%"></div>`}</div><span class="v small">${isNum(x.seul)?x.seul+' min':'–'}</span></div>`}).join('')}</div><div class="legend small mut"><span><i class="dot" style="--c:var(--p1)"></i>Minutes seul (30 = barre pleine)</span><span><i class="dot" style="--c:var(--ko)"></i>Crises (1 crise = un quart)</span></div></div>
 <div class="card"><h3>Cours de la semaine</h3>${Object.keys(ms).length?`<div class="bars">${Object.entries(ms).map(([k,o])=>{const v=o.wn?Math.round(o.w/o.wn*100):null;return `<div class="row" style="--c:${v>=80?'var(--ok)':v>=50?'var(--mid)':'var(--ko)'}"><span class="small">${MATN[k]}</span><div class="tr"><div class="b" style="width:${v??0}%"></div></div><span class="v small">${v??'–'}${v!==null?' %':''}</span></div>`}).join('')}</div><p class="small mut">Part du travail demandé fait en classe (tout = 100 %, en partie = 50 %).</p>`:'<p class="mut">Aucun cours noté cette semaine.</p>'}</div></div>
 <div class="card sec"><h3>Les chiffres de la semaine</h3><div class="tw"><table class="stack"><thead><tr><th>Pôle</th><th>Mesure</th><th>Semaine ${weekNo(mk)}</th><th>Semaine ${weekNo(p)}</th></tr></thead><tbody>${rows(mk).map((r,i)=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td class="n">${r[2]}</td><td class="n mut">${rp[i][2]}</td></tr>`).join('')}</tbody></table></div></div>
 <div class="two sec"><div class="card"><h3>Commentaire de ⟦A⟧ (AESH)</h3><textarea id="cavs" data-com="cAvs" rows="5" placeholder="Ce qui a marché, ce qui a été difficile, ce que vous proposez">${esc(ev.cAvs)}</textarea></div>
 <div class="card"><h3>Commentaire de Papa</h3><textarea id="cpar" data-com="cParent" rows="5" placeholder="Ce que vous observez à la maison, vos décisions pour la semaine prochaine">${esc(ev.cParent)}</textarea></div></div>
 <div class="card sec"><h3>Compte rendu écrit</h3><div class="grow" style="margin-bottom:12px">${navigator.share?'<button class="primary" data-sh="share">Partager (WhatsApp, SMS…)</button>':''}<button data-sh="mail">Envoyer par e-mail</button><button data-sh="copy">Copier</button><button id="dl" hidden>Télécharger</button></div><div class="report" id="rep">${esc(report(mk))}</div></div>
 <div class="card sec"><h3>Comment les scores sont calculés</h3><ul class="clean small">
 <li><b>Compréhension</b> : moyenne de « consignes comprises du premier coup » et « redites seul », en % des consignes observées.</li>
 <li><b>Retenir et retranscrire</b> : moyenne des réussites aux tests 2 min et 10 min, et des devoirs notés (seul = 100 %, 1 aide = 66 %, plus d'aide = 33 %).</li>
 <li><b>Émotions</b> : jour sans crise = 100 %, chaque crise retire 34 % ; plus la part des pauses demandées sur (pauses + crises).</li>
 <li><b>Autonomie</b> : matériel seul, démarrage seul, consignes du professeur (3 par jour = 100 %), minutes seul (30 par jour = 100 %).</li>
 <li><b>Attitude</b> : blocs de 10 min tenus, jours arrivé prêt, rappels à la règle (0 = 100 %, 5 par jour = 0 %).</li>
 <li>Un indicateur non rempli est ignoré ; les jours « Absent » et « Pas cours » ne comptent pas.</li></ul></div>`;
}
function vGuide(){
 return `<div class="card"><h2>Remplir la fiche : la règle d'or</h2><p>On compte pendant la journée, on reporte avant de partir. Gardez un petit carnet ou un post-it avec des bâtons : <b>O</b> (consigne observée), <b>C</b> (comprise du premier coup), <b>R</b> (redite seul), <b>D</b> (démarré seul). Le soir, recopiez les totaux dans la fiche : 5 minutes suffisent.</p></div>
 <div class="two sec"><div class="card"><h2>Définitions pour compter pareil</h2><dl>
 <dt>Consigne observée</dt><dd>Toute consigne de travail donnée à la classe ou à ⟦E⟧.</dd>
 <dt>Comprise du premier coup</dt><dd>Il commence la bonne action sans répétition ni reformulation.</dd>
 <dt>Redite seul</dt><dd>À « Qu'est-ce que tu dois faire ? », il répond juste sans aide.</dd>
 <dt>Crise</dt><dd>Cris, pleurs, refus bruyant, objet jeté ou sortie sans autorisation, plus d'une minute.</dd>
 <dt>Pause demandée</dt><dd>Il montre la carte ou dit le mot convenu.</dd>
 <dt>Minutes seul</dt><dd>Vous êtes hors de sa portée et il reste calme et au travail. Minuteur obligatoire.</dd>
 <dt>Bloc de 10 minutes tenu</dt><dd>Au moins 8 minutes sur 10 assis et sur la tâche.</dd>
 <dt>Rappel à la règle</dt><dd>Toute intervention de l'adulte sur le comportement.</dd>
 <dt>Arrivé prêt</dt><dd>Cartable du jour, agenda et trousse complets.</dd></dl></div>
 <div class="card"><h2>Les trois tests</h2><ol class="steps">
 <li><b>Test des 2 minutes</b> : une phrase de 6 à 8 mots tirée du cours (« Le Nil traverse l'Égypte du sud au nord »). Minuteur 2 min. « Redis-moi la phrase. » Réussi si le sens est juste.</li>
 <li><b>Test des 10 minutes</b> : même principe ; au départ, ⟦E⟧ dessine un indice. Au bout de 10 min, montrez le dessin et demandez.</li>
 <li><b>Carte de 10 mots</b> : 10 mots fréquents écrits en gros (même carte du lundi au vendredi, nouvelle carte chaque lundi). Une seule lecture chronométrée par jour, notez les secondes.</li></ol></div></div>
 <div class="two sec"><div class="card"><h2>Dix règles pour accompagner ⟦E⟧</h2><ul class="clean">
 <li><b>Une consigne, une étape</b>, un seul verbe d'action.</li><li><b>Attendre 5 secondes</b> avant de répéter, avec les mêmes mots.</li><li><b>Faire reformuler</b> plutôt que « tu as compris ? ».</li><li><b>Montrer en plus de dire</b> : pictogramme, geste, mot écrit.</li><li><b>Fixer l'information toutes les 2 minutes</b> : il la redit, la dessine, l'écrit en 3 mots.</li><li><b>Lire pour lui, puis avec lui</b>, en pointant chaque mot.</li><li><b>Minuteur visible</b> pour chaque tâche.</li><li><b>Annoncer tout changement</b> 5 minutes avant.</li><li><b>Trois encouragements précis pour une remarque.</b></li><li><b>Ne jamais faire à sa place.</b></li></ul></div>
 <div class="card"><h2>L'aide graduée</h2><p class="mut">Montez d'une marche à la fois, redescendez dès que possible. Notez chaque jour la marche la plus utilisée.</p><ol class="steps"><li><b>Attendre</b> 10 secondes en silence.</li><li><b>Geste</b> : pointer la consigne ou le matériel.</li><li><b>Indice oral</b> : un mot (« le verbe ? »).</li><li><b>Montrer</b> le début, puis le laisser continuer.</li><li><b>Faire avec</b>, en dernier recours.</li></ol></div></div>
 <div class="card sec"><h2>Routine</h2><ol class="steps"><li><b>Pendant les cours</b> : bâtons sur le post-it, minuteur pour les tests et le temps seul.</li><li><b>Avant de quitter le lycée</b> : fiche du jour (présence, objectifs, chiffres, cours, carnet). Elle doit être remplie à au moins 99 % : la liste « Il manque » en bas de page indique les réponses à compléter, un appui vous y emmène.</li><li><b>Le soir</b> : Papa remplit « À la maison ».</li><li><b>Vendredi 16 h</b> : bilan automatique ; chacun ajoute son commentaire.</li><li><b>Lundi</b> : prolonger ce qui est à renforcer, tirer de nouveaux objectifs pour compléter à 4.</li></ol></div>`;
}
function vReg(){
 return `<div class="card"><h2>Compteur des semaines</h2><p>Le suivi a démarré le <b>${S.start?fr(S.start,{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'—'}</b>. Cette semaine est la <b>semaine ${weekNo(CUR)}</b>.</p>
 <p class="mut">Remettre le compteur à zéro fait de cette semaine la semaine 1. Les anciennes semaines restent enregistrées mais disparaissent des graphiques.</p>
 <div id="rz"><button data-reset="ask">Remettre le compteur à zéro</button></div></div>
 <div class="card sec"><h2>Accès partagé avec ⟦A⟧</h2><p>Chacun se connecte avec son identifiant et son mot de passe : vous voyez tous les deux les mêmes données, en direct. L’identifiant indique automatiquement qui remplit (Papa ou ⟦A⟧).</p></div>`;
}
function render(){
 if(S.defer){clearTimeout(S.dt);S.dt=setTimeout(render,300);return}
 renderChrome();countdown();if(document.getElementById('role'))document.getElementById('role').innerHTML=T(document.getElementById('role').innerHTML);const v=document.getElementById('view'),ae=document.activeElement;
 if(ae&&v.contains(ae)&&/TEXTAREA|INPUT/.test(ae.tagName)&&ae.type!=='range'){S.dirty=true;return}
 if(!S.loaded){v.innerHTML='<p class="mut">Chargement du suivi partagé…</p>';return}
 const html={jour:vJour,obj:vObj,bilan:vBilan,saisies:vSaisies,guide:vGuide,reglages:vReg}[S.tab]();
 document.getElementById('h1').textContent=PROF.enfant?PROF.enfant+' avance, jour après jour':'Suivi scolaire';document.getElementById('hsub').textContent=PROF.nom?`${PROF.nom} · ${PROF.classe} · ${PROF.ecole} · AESH : ${PROF.aesh}`:'';
 v.innerHTML=T((S.stale?'<div class="note">Les données partagées ne répondent pas encore : ce qui s’affiche peut être en retard.</div>':'')+(S.db?'':'<div class="note">Hors connexion : rien n’est enregistré.</div>')+html);
 if(S.tab==='bilan'){const lc=document.getElementById('lc');lineChart(lc);if(!S.ro)S.ro=new ResizeObserver(()=>{const e=document.getElementById('lc');if(e)lineChart(e)});S.ro.disconnect();S.ro.observe(lc);document.getElementById('dl').hidden=false}
}

async function saveSheet(back){
 const a=document.activeElement;if(a&&a.blur)a.blur();
 await new Promise(r=>setTimeout(r,80));
 if(S.role==='avs'&&!(back&&!started(S.day))){if(S.day>TODAY)return;const t=taux(S.day);if(t.p<99){alerteManque(t,back?'Quitter la fiche':'Enregistrement');return}}
 if(back&&!started(S.day)){S.tab=S.prev&&S.prev!=='jour'?S.prev:'obj';S.prev='jour';try{history.replaceState(null,'','#'+S.tab)}catch(x){}render();scrollTo({top:0});return}
 S.err=false;
 if(DD(S.day).pres){S.showMiss=false;setDay(S.day,'valid',{at:new Date().toISOString(),by:S.role})}
 await Promise.all(Object.values(q));
 if(S.err){flash('Enregistrement impossible : vérifiez la connexion internet, puis réessayez.');render();return}
 flash(DD(S.day).pres?'✓ Fiche du '+fr(S.day,{weekday:'long',day:'numeric'})+' enregistrée.':'Indiquez d’abord la présence de ⟦E⟧ en haut de la fiche.'.replace('⟦E⟧',PROF.enfant||'l’élève'));
 if(back){S.tab=S.prev&&S.prev!=='jour'?S.prev:'obj';S.prev='jour';try{history.replaceState(null,'','#'+S.tab)}catch(x){}render();scrollTo({top:0})}else render();
}

/* ---- événements ---- */
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if((d.tab&&d.tab!=='jour'&&d.tab!=='guide')||(d.day&&d.day!==S.day)||d.wk||d.open||d.logout){const t=bloque();if(t){alerteManque(t,d.logout?'Déconnexion':'Quitter la fiche');return}}
 if(d.go){S.showMiss=true;const el=document.getElementById(d.go);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.add('hl');setTimeout(()=>el.classList.remove('hl'),2500)}return}
 if(d.hidesince){S.hideSince=true;render();return}
 if(d.tab){if(d.tab!==S.tab)S.prev=S.tab;S.tab=d.tab;try{history.replaceState(null,'','#'+d.tab)}catch(x){}render();scrollTo({top:0})}
 else if(d.logout){SB.auth.signOut().finally(()=>location.reload())}
 else if(d.wk){const ws=weeks(),i=ws.indexOf(S.wk);S.wk=d.wk==='0'?CUR:ws[Math.max(0,Math.min(ws.length-1,i+Number(d.wk)))]||CUR;S.day=defDay(S.wk);render()}
 else if(d.day){S.day=d.day;render()}
 else if(d.open){S.prev=S.tab;S.tab='jour';S.wk=mondayOf(parse(d.open));S.day=d.open;try{history.replaceState(null,'','#jour')}catch(x){}render();scrollTo({top:0})}
 else if(d.st){const[path,inc]=d.st.split('|'),v=getV(path),n=Math.max(0,Math.min(999,(isNum(v)?v:0)+Number(inc)));if(!isNum(v)&&Number(inc)<0)setV(path,0);else setV(path,n)}
 else if(d.ch!==undefined){const i=d.ch.lastIndexOf('|'),path=d.ch.slice(0,i),val=d.ch.slice(i+1);setV(path,val||null)}
 else if(d.yn!==undefined){const i=d.yn.lastIndexOf('|'),path=d.yn.slice(0,i),val=d.yn.slice(i+1);setV(path,val===''?null:val==='1')}
 else if(d.cours){const c=DD(S.day).cours?.[d.cours];setDay(S.day,'cours.'+d.cours,c?null:{t:null});render()}
 else if(d.wks){const[id,n]=d.wks.split('|'),o=S.objs[id];if(o)saveObj(id,{weeks:Math.max(1,Math.min(20,o.weeks+Number(n)))})}
 else if(d.ext){const o=S.objs[d.ext];saveObj(d.ext,{weeks:Math.min(20,o.weeks+1),closedAt:null})}
 else if(d.close){saveObj(d.close,{closedAt:S.wk})}
 else if(d.reopen){saveObj(d.reopen,{closedAt:null})}
 else if(d.draw){draw(S.wk,d.draw)}
 else if(d.save||d.back){saveSheet(!!d.back)}
 else if(d.sh){const txt=TP(report(S.wk)),subj=`Bilan semaine ${weekNo(S.wk)} – ${PROF.enfant||'suivi scolaire'}`;
  if(d.sh==='share')navigator.share({title:subj,text:txt}).catch(()=>{});
  else if(d.sh==='mail')location.href='mailto:?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(txt);
  else navigator.clipboard?.writeText(txt).then(()=>flash('Bilan copié : collez-le où vous voulez.'),()=>flash('Copie impossible sur cet appareil.'))}
 else if(d.reset==='ask'){document.getElementById('rz').innerHTML='<p><b>Confirmer ?</b> Cette semaine deviendra la semaine 1.</p><div class="grow"><button class="primary" data-reset="yes">Oui, remettre à zéro</button><button data-reset="no">Annuler</button></div>'}
 else if(d.reset==='no'){render()}
 else if(d.reset==='yes'){S.start=CUR;S.wk=CUR;S.day=defDay(CUR);if(S.db)chain('cfg',()=>S.db.doc('config/main').set({start:CUR}));render();flash('Compteur remis à zéro : semaine 1 à partir du '+fr(CUR)+'.')}
 else if(b.id==='dl'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([TP(report(S.wk))],{type:'text/plain;charset=utf-8'}));a.download=`Bilan semaine ${weekNo(S.wk)}.txt`;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
});
window.addEventListener('beforeunload',e=>{if(bloque()){e.preventDefault();e.returnValue=''}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.dur)document.getElementById('durv-'+t.dataset.dur).textContent=t.value+' sem.'});
document.addEventListener('change',e=>{
 const t=e.target,d=t.dataset;S.defer=true;try{
 if(d.dur)saveObj(d.dur,{weeks:Number(t.value)});
 else if(d.num){const n=t.value===''?null:Math.max(0,Math.min(999,Math.round(Number(t.value))));setV(d.num,n)}
 else if(d.note){const n=t.value===''?null:Math.max(0,Math.min(20,Math.round(Number(t.value)*2)/2));setDay(S.day,'cours.'+d.note+'.nt',n)}
 else if(d.cc)setDay(S.day,'cours.'+d.cc+'.c',t.value.slice(0,200));
 else if(d.txt)setDay(S.day,d.txt,t.value.slice(0,500));
 else if(d.com)saveEval(S.wk,{[d.com]:t.value.slice(0,3000)});
 }finally{S.defer=false}
});
document.addEventListener('focusout',()=>setTimeout(()=>{if(S.dirty&&!(document.activeElement&&/TEXTAREA|INPUT/.test(document.activeElement.tagName)&&document.activeElement.type!=='range')){S.dirty=false;render()}},50));
setInterval(countdown,30000);

/* ---- connexion et base de données ---- */
const SB_URL='https://rbaepngefgfaeuoleyic.supabase.co',SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJiYWVwbmdlZmdmYWV1b2xleWljIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczMTM1NjMsImV4cCI6MjExMjg4OTU2M30.KklInbu-cFtudiVwU5Q3D9ppzEH_ZHvBeHqtQjiRWbQ',DOM='@suivi.invalid';
const SB=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
const rpc=async(c,i,d,r)=>{const{error}=await SB.rpc('merge_doc',{c,i,p:d,remplacer:!!r});if(error)throw error};
const DBA={doc(path){const[c,i]=path.split('/');return{
 get:async()=>{const{data,error}=await SB.from('docs').select('id').eq('collection',c).eq('id',i).maybeSingle();if(error)throw error;return{exists:!!data}},
 set:d=>rpc(c,i,d,true),update:d=>rpc(c,i,d,false)}}};
function lock(on,msg){document.getElementById('lock').hidden=!on;document.getElementById('lockerr').textContent=msg||'';if(on)setTimeout(()=>document.getElementById('ident').focus(),50)}
function apply(row){const{collection:c,id:i,data:d}=row;
 if(c==='config'&&i==='main'){S.start=d.start||S.start;if(S.start&&S.wk<S.start){S.wk=CUR;S.day=defDay(CUR)}}
 else if(c==='config'&&i==='profil')PROF=d||{};
 else if(c==='objectifs')S.objs[i]={...d,id:i};
 else if(c==='evals'){S.evals[i]=d;evExists[i]=true}}
async function loadAll(){const{data,error}=await SB.from('docs').select('collection,id,data');if(error)throw error;
 S.objs={};S.evals={};data.forEach(apply);
 {const{data:j,error:je}=await SB.from('journal').select('id,at,role,collection,doc_id,patch').order('at',{ascending:false}).limit(1500);if(!je)S.jr=j}if(!S.start)S.start=CUR;for(const k in AG)delete AG[k];S.stale=false;S.loaded=true;render()}
async function boot(){
 const{data:{session}}=await SB.auth.getSession();if(!session){lock(true);return}
 const{data:m,error:me}=await SB.from('membres').select('role').eq('user_id',session.user.id).maybeSingle();
 if(me||!m){await SB.auth.signOut();lock(true,me?'Connexion au serveur impossible, réessayez.':'Ce compte n’a pas accès au suivi.');return}
 S.role=m.role;S.db=DBA;lock(false);
 try{const k='vuSess_'+S.role;S.since=localStorage.getItem(k)||new Date(Date.now()-864e5).toISOString();localStorage.setItem(k,new Date().toISOString())}catch(x){S.since=new Date(Date.now()-864e5).toISOString()}
 try{await loadAll()}catch(e){S.stale=true;S.loaded=true;render()}
 SB.channel('docs').on('postgres_changes',{event:'*',schema:'public',table:'docs'},pl=>{if(pl.new&&pl.new.collection){apply(pl.new);for(const k in AG)delete AG[k];render()}})
 .on('postgres_changes',{event:'INSERT',schema:'public',table:'journal'},pl=>{const r=pl.new;if(!r||S.jr.some(x=>x.id===r.id))return;r.at=String(r.at).replace(' ','T').replace(/([+-]\d\d)$/,'$1:00');S.jr.unshift(r);
  if(r.role===other()){const t=describe(r)[0];if(t)flash(TP(OL()+' vient d’enregistrer : ')+t[1])}render()}).subscribe();
 setInterval(()=>{if(document.visibilityState==='visible')loadAll().catch(()=>{S.stale=true})},60000);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')loadAll().catch(()=>{})});
}
document.getElementById('lockf').addEventListener('submit',async e=>{e.preventDefault();
 let id=document.getElementById('ident').value.trim().toLowerCase();const pw=document.getElementById('pass').value;
 if(!id||!pw){lock(true,'Entrez votre identifiant et votre mot de passe.');return}
 if(!id.includes('@'))id+=DOM;const b=document.getElementById('lockbtn');b.disabled=true;b.textContent='Connexion…';
 const{error}=await SB.auth.signInWithPassword({email:id,password:pw});b.disabled=false;b.textContent='Se connecter';
 if(error){lock(true,/rate|too many/i.test(error.message)?'Trop d’essais : patientez quelques minutes.':'Identifiant ou mot de passe incorrect.');document.getElementById('pass').value='';return}
 boot()});

/* ---- démarrage ---- */
render();boot();
}
