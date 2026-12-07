import{t as e}from"./lang-DslCBeCp.js";import{$t as t,At as n,Bt as r,Ct as i,Dt as a,Ft as o,Ht as s,It as c,Mt as l,Nt as u,Ot as d,Qt as f,St as p,Tt as m,Ut as h,Vt as ee,Wt as te,Xt as g,jt as ne,kt as _,zt as re}from"./index-C_suMnuX.js";import{_ as v,b as y}from"./tokyo-day-Du8Zt0Sa.js";import{n as b}from"./catalog-04MZQLo2.js";function x(e,t,n,r=!0){let i={...n,items:[...n.items.filter(e=>e!==t),t]},a={...n,items:n.items.filter(e=>e!==t)};for(let n of e.options)if(!(r&&n.when&&!n.when(i))){if(n.needs===t)return!0;for(let e of n.chance?.mods??[])if(e.slips>0&&e.when(i)&&!e.when(a))return!0}return!1}var S=e=>e.charAt(0).toLowerCase()+e.slice(1);function C(e,t){return!e.when||e.when(t)?!0:e.when({...t,flags:[...t.flags,`concert_tickets`,`inside`]})}function w(e,t,n,r){let i={},a={};for(let o of e){let e=y(o.id)?v[o.id]:null;if(e?e.requires&&!r.includes(e.requires):!C(o,t))continue;let s=e?e.risk:S(o.title),c=e?a:i;for(let r of n)x(o,r,t,!e)&&!(c[r]??=[]).includes(s)&&c[r].push(s)}return Object.fromEntries(n.map(e=>[e,[...i[e]??[],...a[e]??[]]]))}var T=null;function ie(e,t=3){if(!T){T={};let e={night:{},concert:{},city:{},incident:{}};for(let t of b()){let n=y(t.id)?`incident`:t.chapter,r=S(t.ev.title);for(let i of t.ev.options){let t=new Set(i.needs?[i.needs]:[]);for(let i of t)(e[n][i]??=[]).includes(r)||e[n][i].push(r)}}let t=new Set(Object.values(e).flatMap(e=>Object.keys(e)));for(let n of t){let t=[`night`,`concert`,`city`,`incident`].map(t=>[...e[t][n]??[]]),r=[];for(let e=0;r.length<8&&t.some(e=>e.length);e++){let n=t[e%t.length].shift();n&&!r.includes(n)&&r.push(n)}T[n]=r}}return(T[e]??[]).slice(0,t)}var E=3,D=[`#f3dfb6`,`#d9ecdf`,`#ead9e6`,`#d8e4ef`,`#f1d5c5`,`#e9e4c4`,`#dfe8cf`],O=e=>{let n=Object.keys(t).indexOf(e);return D[(n>=0?n:[...e].reduce((e,t)=>e+t.charCodeAt(0),0))%D.length]},k=e=>g(e).checkedOnly?`🧳`:g(e).cabinOnly?`🎒`:``,A=(e,t)=>t===`carry`?!!g(e).checkedOnly:!!g(e).cabinOnly,ae=(t,n)=>n===`carry`?e?`⚠ ${g(t).name.toLowerCase()} in the backpack will be confiscated at security — suitcase only 🧳`:`⚠ ${g(t).name.toLowerCase()} в рюкзаке изымут на досмотре — только в чемодан 🧳`:e?`⚠ ${g(t).name.toLowerCase()} in a checked suitcase will be confiscated — batteries go in the backpack only 🎒`:`⚠ ${g(t).name.toLowerCase()} в сданном чемодане изымут — батареи только в рюкзак 🎒`;function j(t,n,i,a=``){let o=r(t,n),s=Math.max(...o.map(e=>e[0]))+1,c=Math.max(...o.map(e=>e[1]))+1,l=g(t),u=k(t),d=new Set(o.map(([e,t])=>`${e},${t}`)),f=(e,t)=>!d.has(`${e},${t}`),p=o.length===s*c,m=o.reduce((e,t)=>e+t[0],0)/o.length+.5,h=o.reduce((e,t)=>e+t[1],0)/o.length+.5;if(!d.has(`${Math.min(s-1,Math.floor(m))},${Math.min(c-1,Math.floor(h))}`)){let e=([e,t])=>(e+.5-m)**2+(t+.5-h)**2,t=o.reduce((t,n)=>e(n)<e(t)?n:t,o[0]);[m,h]=[t[0]+.5,t[1]+.5]}let ee=p&&Math.min(s,c)>1?.95:o.length>=5?.8:.62,te=o.reduce((e,t,n)=>t[1]<o[e][1]||t[1]===o[e][1]&&t[0]>o[e][0]?n:e,0),ne=o.map(([t,n],r)=>{let i=f(t,n-1),a=f(t+1,n),o=f(t,n+1),s=f(t-1,n);return`<span class="pk-sq" style="left:calc(var(--u) * ${t});top:calc(var(--u) * ${n});${`--et:${+i};--er:${+a};--eb:${+o};--el:${+s};border-radius:${i&&s?`4px`:0} ${i&&a?`4px`:0} ${o&&a?`4px`:0} ${o&&s?`4px`:0}`}">${r===te&&u?`<b class="pk-rule" title="${u===`🧳`?e?`checked suitcase only`:`только в сданный чемодан`:e?`carry-on only — backpack`:`только в ручную кладь — рюкзак`}">${u}</b>`:``}</span>`}).join(``),_=`<i class="pk-ico" style="left:calc(var(--u) * ${m.toFixed(3)});top:calc(var(--u) * ${h.toFixed(3)});font-size:calc(var(--u) * ${ee})">${l.icon}</i>`;return`<div class="pk-item ${i}${t.startsWith(`sv_`)?` sv`:``}" data-item="${t}" style="--w:${s};--h:${c};--tint:${O(t)};${a}" title="${l.name}">${ne}${_}</div>`}function oe(e){let t=f[e].fixed,n=c(t.shape),r=new Set(n.map(([e,t])=>`${e},${t}`)),i=(e,t)=>+!r.has(`${e},${t}`),a=e=>n.filter(t=>t[1]===e).length,o=n.map(e=>e[1]).reduce((e,t)=>a(t)>a(e)?t:e,n[0][1]),s=Math.min(...n.filter(e=>e[1]===o).map(e=>e[0])),l=n.find(e=>e[1]!==o);return`${n.map(([e,n])=>{let r=i(e,n-1),a=i(e+1,n),o=i(e,n+1),s=i(e-1,n),c=t.x+e,u=t.y+n;return`<span class="pk-fsq" style="left:calc(var(--c) * ${c});top:calc(var(--c) * ${u});--gx:${c};--gy:${u};--et:${r};--er:${a};--eb:${o};--el:${s};border-radius:${r&&s?`4px`:0} ${r&&a?`4px`:0} ${o&&a?`4px`:0} ${o&&s?`4px`:0}">${l&&l[0]===e&&l[1]===n?t.icon:``}</span>`}).join(``)}<div class="pk-fixed" style="left:calc(var(--c) * ${t.x+s});top:calc(var(--c) * ${t.y+o});--w:${a(o)};--h:1">${l?``:t.icon}<small>${t.label}</small></div>`}function M(c,v){let y=44,b=null,x=null,S=!1,C=null,w=[],T=null,D=!1,O=!1,k=0,M=0,N=()=>matchMedia(`(pointer: coarse)`).matches,se=e=>{let t=Math.max(240,c.clientWidth||340)-8,n=f[e],r=Math.floor(window.innerHeight*(N()?.31:.4)/(n.rows+E));y=Math.max(window.innerHeight<600?24:28,Math.min(N()?60:50,Math.floor(t/n.cols),r)),c.style.setProperty(`--c`,`${y}px`),c.style.setProperty(`--tc`,`${N()?30:22}px`)},P=e=>{let t=c.closest(`.card`);if(t)for(let n=0;n<3;n++){let n=t.scrollHeight-t.clientHeight,r=Math.max(22,y-Math.ceil(n/(f[e].rows+E)));if(n<=1||r>=y)return;y=r,c.style.setProperty(`--c`,`${y}px`)}},F=()=>v.floor?.()??Object.values(t).filter(e=>e.packable).map(e=>e.id),I=()=>{let e=new Set(v.pack().map(e=>e.id)),t=v.home();return F().filter(n=>!e.has(n)&&!t[n])},ce=()=>{let e=I();!b||!e.length?x=null:!x||!e.includes(x.id)?x=n(e[0],b):x.bag!==b&&(x=n(x.id,b,x.r,x.x))},L=(n=``)=>{if(n)return`<span class="pk-warn">${n}</span>`;if(!x)return`<span class="pk-hint-text">${v.empty??(e?`the table's empty — everything's coming with you`:`стол пуст — всё едет с вами`)}</span>`;if(A(x.id,x.bag))return`<span class="pk-warn">${ae(x.id,x.bag)}</span>`;if(v.describe)return v.describe(x.id);let r=t[x.id],i=ie(x.id,3);return`${r.icon} <b>${r.name}</b> · ${l(r.kg)} — ${r.hint}${i.length?e?`<small class="pk-uses">useful for: ${i.join(` · `)}</small>`:`<small class="pk-uses">пригодится: ${i.join(` · `)}</small>`:``}`},R=()=>{let e=x&&v.act?.label(x.id);return e?` <button type="button" class="pk-act" data-k="act">${e}</button>`:``},z=(e=``,t=!0)=>{let n=c.querySelector(`.pk-info`);n&&(n.innerHTML=L(e)+(t?R():``))},le=(t,n)=>{let r=p(n,t,v.tuning),i=o(n,[t],v.tuning).length>0,a=t===`carry`?e?`Backpack`:`Рюкзак`:t===`goose`?e?`Goose's`:`Гуся`:t===`llama`?e?`Llama's`:`Ламы`:e?`New`:`Новый`;return`<button type="button" class="pk-tab${t===b?` on`:``}${i?` over`:``}" data-tab="${t}">${f[t].icon} ${a} <b>${l(r).replace(e?` kg`:` кг`,``)}/${u(t,v.tuning)}</b></button>`},ue=(t,n)=>{let r=u(n,v.tuning),i=o(t,[n],v.tuning)[0],a=n===`carry`?e?`backpack`:`рюкзак`:f[n].name.toLowerCase();return i?n===`carry`?i.pockets?e?`overweight ${l(i.over)} — Goose will stuff it in his pockets`:`перевес ${l(i.over)} — Гусь рассуёт по карманам`:e?`overweight ${l(i.over)} — check it at the gate ${v.ramen(i.yen)}`:`перевес ${l(i.over)} — сдать у выхода ${v.ramen(i.yen)}`:e?`overweight ${l(i.over)} — surcharge ${v.ramen(i.yen)}`:`перевес ${l(i.over)} — доплата ${v.ramen(i.yen)}`:e?`${l(p(t,n,v.tuning))} of ${r} kg · ${n===`carry`?e?`the budget airline will weigh it`:`лоукостер взвесит`:a}`:`${l(p(t,n,v.tuning))} из ${r} кг · ${n===`carry`?e?`the budget airline will weigh it`:`лоукостер взвесит`:a}`};function B(){let t=v.bags();(!b||!t.includes(b))&&(b=t.find(e=>e!==`carry`)??`carry`);let n=b,r=f[n],i=v.pack(),a=v.home();se(n),D&&(!x||!I().includes(x.id))&&(D=O=!1,window.clearTimeout(M)),ce();let s=i.filter(e=>e.bag===n).map(e=>j(e.id,e.r,`in${e.id===C?` landed`:``}${A(e.id,e.bag)?` wrong`:``}`,`left:calc(var(--c) * ${e.x});top:calc(var(--c) * ${e.y})`)).join(``),l=ne(i,v.tight()).filter(e=>e.startsWith(`${n}:`)).map(e=>Number(e.split(`:`)[1])).map(t=>e?`<i class="pk-row${w.includes(t)?` fresh`:``}" style="top:calc(var(--c) * ${t})"><span>perfect!</span></i>`:`<i class="pk-row${w.includes(t)?` fresh`:``}" style="top:calc(var(--c) * ${t})"><span>идеально!</span></i>`).join(``),u=o(i,[n],v.tuning).length>0,d=F().filter(e=>!i.some(t=>t.id===e)).map(e=>j(e,0,`table${a[e]?` home`:``}${x?.id===e?` sel`:``}`)).join(``),p=x?``:` disabled`;c.innerHTML=`<div class="pk-tabs n${t.length}">${t.map(e=>le(e,i)).join(``)}</div><div class="pk-well ${n}${u?` over`:``}" style="--cols:${r.cols};--rows:${r.rows};--air:${E}"><div class="pk-air"></div><div class="pk-grid" data-grid="${n}">${oe(n)}${s}${l}</div></div><div class="pk-note${u?` over`:``}">${ue(i,n)}${i.some(e=>e.bag===n)?e?` · <button type="button" class="pk-out" data-k="empty">↥ take everything out</button>`:` · <button type="button" class="pk-out" data-k="empty">↥ вытащить всё</button>`:``}</div><div class="pk-ctl">`+(e?`<button type="button" data-k="left" aria-label="left"${p}>←</button>`:`<button type="button" data-k="left" aria-label="влево"${p}>←</button>`)+(e?`<button type="button" data-k="turn" aria-label="rotate"${p}>⟳</button>`:`<button type="button" data-k="turn" aria-label="повернуть"${p}>⟳</button>`)+(e?`<button type="button" data-k="right" aria-label="right"${p}>→</button>`:`<button type="button" data-k="right" aria-label="вправо"${p}>→</button>`)+(e?`<button type="button" data-k="drop" class="drop" aria-label="drop"${p}>↓</button>`:`<button type="button" data-k="drop" class="drop" aria-label="бросить"${p}>↓</button>`)+(e?`<button type="button" data-k="skip" aria-label="leave on the table"${p}>✕</button>`:`<button type="button" data-k="skip" aria-label="оставить на столе"${p}>✕</button>`)+(e?`<button type="button" data-k="auto" class="auto">Auto-pack</button>`:`<button type="button" data-k="auto" class="auto">Сложить само</button>`)+`</div><p class="pk-info">${L()}${R()}</p><div class="pk-table">${d||`<span class="pk-empty">${v.empty??(e?`the table's empty — everything's coming with you`:`стол пуст — всё едет с вами`)}</span>`}</div>`,P(n),xe();let m=C!==null;C=null,w=[],V(m)}function V(t=!0){let n=c.querySelector(`.pk-well`),r=c.querySelector(`.pk-grid`);if(!n||!r)return;r.querySelectorAll(`.pk-ghostcell`).forEach(e=>e.remove());let a=n.querySelector(`.pk-item.fall`);if(!x){a?.remove();return}let o=x;if(!a||a.dataset.item!==o.id||a.dataset.r!==String(o.r)){let e=a?.dataset.item;a?.remove(),n.insertAdjacentHTML(`beforeend`,j(o.id,o.r,`fall${t&&e!==o.id?` enter`:``}`)),a=n.querySelector(`.pk-item.fall`),a.dataset.r=String(o.r)}a.style.transition=D?`top ${v.tuning.fallMsPerRow}ms linear, left 0.1s ease-out`:``,a.classList.toggle(`lock`,O);let s=c.querySelector(`[data-k="drop"]`);s&&(s.textContent=D?`⤓`:`↓`,s.setAttribute(`aria-label`,D?e?`straight down`:`сразу вниз`:e?`let go — it falls cell by cell`:`отпустить — падает по клетке`)),a.style.left=`calc(var(--c) * ${o.x})`,a.style.top=`calc(var(--c) * ${E+o.y})`;let l=T?{at:T,ok:!0}:m(v.pack(),o),u=i(l.at).filter(([,e])=>e>=0),d=new Set(u.map(([e,t])=>`${e},${t}`)),f=(e,t)=>+!d.has(`${e},${t}`);for(let[e,t]of u){let n=document.createElement(`i`);n.className=`pk-ghostcell ${l.ok?A(o.id,o.bag)?`warn`:`ok`:`bad`}`,n.style.cssText=`left:calc(var(--c) * ${e});top:calc(var(--c) * ${t});--et:${f(e,t-1)};--er:${f(e+1,t)};--eb:${f(e,t+1)};--el:${f(e-1,t)}`,r.appendChild(n)}}let H=e=>{e&&b&&I().includes(e)&&(x=n(e,b)),T=null,z(),c.querySelectorAll(`.pk-item.table.sel`).forEach(e=>e.classList.remove(`sel`)),x&&c.querySelector(`.pk-item.table[data-item="${x.id}"]`)?.classList.add(`sel`),V()},U=()=>{let e=c.querySelector(`.pk-item.fall`);e&&(e.classList.remove(`wiggle`,`enter`),e.offsetWidth,e.classList.add(`wiggle`))},de=()=>c.querySelector(`.pk-item.fall`),W=()=>{D=!1,O=!1,window.clearTimeout(M)},G=t=>{U(),v.fail(t.id),z(e?`↑ doesn't fit — the lid won't close: rotate it or try another bag`:`↑ не влезает — крышка не закроется: поверните или в другую сумку`)},fe=(e,t)=>{let r=v.pack(),i=_(r,t.bag),a=[...r.filter(t=>t.id!==e.id),t];C=e.id,w=_(a,t.bag).filter(e=>!i.includes(e));let o=I(),s=o.filter(t=>t!==e.id);x=s.length?n(s[Math.max(0,o.indexOf(e.id))%s.length],t.bag):null,v.change(a,{id:e.id,kind:`place`,bag:t.bag,x:t.x,y:t.y,rows:w}),A(e.id,t.bag)&&z(ae(e.id,t.bag),!1)},pe=e=>{if(!x)return;let t=x;W(),T=null,S=!0;let n=de(),r=Math.max(160,(e.y-t.y)*v.tuning.dropMsPerRow);c.querySelectorAll(`.pk-ghostcell`).forEach(e=>e.remove()),n&&(n.classList.remove(`enter`,`wiggle`),n.style.transition=`top ${r}ms cubic-bezier(0.5, 0, 0.85, 0.55), left ${Math.min(r,220)}ms ease-out`,n.style.left=`calc(var(--c) * ${e.x})`,n.style.top=`calc(var(--c) * ${E+e.y})`),window.setTimeout(()=>{S=!1,fe(t,e)},r)},K=()=>{if(!D||!x)return W();let e={...x,y:x.y+1};if(a(v.pack(),e))x=e,O=!1,V(!1),M=window.setTimeout(K,v.tuning.fallMsPerRow);else if(!O)O=!0,V(!1),M=window.setTimeout(K,v.tuning.lockMs);else{let e=x;if(W(),i(e).some(([,e])=>e<0))return G(e),x=n(e.id,e.bag,e.r,e.x),V();S=!0,window.setTimeout(()=>{S=!1,fe(e,e)},60)}},me=()=>{D&&x&&O&&(window.clearTimeout(M),a(v.pack(),{...x,y:x.y+1})?(O=!1,M=window.setTimeout(K,v.tuning.fallMsPerRow/2)):M=window.setTimeout(K,k++<12?v.tuning.lockMs:0),V(!1))},q=(e,t=!1)=>{if(!x)return!1;let n={...x,x:x.x+e};return a(v.pack(),n)?(x=n,V(!1),me(),!0):(t||U(),!1)},J=e=>{if(!x||S)return;if(D){q(e);return}let t=ee(x,e);t.x===x.x&&U(),x=t,T=null,V()},Y=()=>{if(!x||S)return;if(D){let e=(x.r+1)%4;for(let[t,n]of[[0,0],[-1,0],[1,0],[-2,0],[0,-1]]){let r={...x,r:e,x:x.x+t,y:x.y+n};if(a(v.pack(),r)){x=r,V(!1),me();return}}return U()}let e=h(x);e.r!==x.r&&JSON.stringify(r(e.id,e.r))===JSON.stringify(r(x.id,x.r))&&U(),x=e,T=null,V()},he=()=>{if(!x||S)return;let e=I();if(e.length<2)return U();W(),H(e[(e.indexOf(x.id)+1)%e.length])},X=()=>{if(!x||S)return;let e=m(v.pack(),x);if(!e.ok)return W(),G(x),x=n(x.id,x.bag,x.r,x.x),V();pe(e.at)},Z=e=>{if(x&&!S){if(T=null,e)return pe(e);if(D)return X();a(v.pack(),{...x,y:x.y+1})?(D=!0,O=!1,k=0,V(!1),M=window.setTimeout(K,v.tuning.fallMsPerRow*.6)):G(x)}},ge=e=>{if(S||D)return;let t=v.pack(),r=t.find(t=>t.id===e);r&&(x=n(e,r.bag,r.r,r.x),v.change(re(t.filter(t=>t.id!==e),r.bag),{id:e,kind:`remove`,bag:r.bag}))},_e=()=>{if(S||D||!b)return;let e=v.pack(),t=e.filter(e=>e.bag===b);t.length&&(T=null,x&&=n(x.id,b,x.r,x.x),v.change(e.filter(e=>e.bag!==b),{id:t[0].id,kind:`clear`,bag:b}))},ve=(e,t)=>{let n=c.querySelector(`.pk-grid`)?.getBoundingClientRect();if(!n||!b)return null;let r=Math.floor((e-n.left)/y),i=Math.floor((t-n.top)/y);return r>=0&&i>=0&&r<f[b].cols&&i<f[b].rows?[r,i]:null},ye=([e,t])=>!!b&&![...d(b),...v.pack().filter(e=>e.bag===b).flatMap(i)].some(([n,r])=>n===e&&r===t),be=(e,t)=>{let n=ve(e,t);return n&&x?s(v.pack(),x,n[0],n[1]):null},Q=0;function xe(){let e=c.querySelector(`.pk-table`);if(!e)return;e.querySelectorAll(`.pk-tray-nav`).forEach(e=>e.remove());let t=[...e.querySelectorAll(`.pk-item.table`)];for(let e of t)e.hidden=!1;if(!t.length||e.scrollWidth<=e.clientWidth+1)return void(Q=0);let n=(e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.className=`pk-tray-nav`,n.dataset.k=e<0?`tray-prev`:`tray-next`,n.textContent=t,n},r=n(-1,`◀`),i=n(1,`▶`);e.prepend(r),e.append(i);let a=n=>{for(let e of t)e.hidden=!0;let r=n;for(let i=n;i<t.length;i++){if(t[i].hidden=!1,i>n&&e.scrollWidth>e.clientWidth+1){t[i].hidden=!0;break}r=i}return r};Q=Math.max(0,Math.min(Q,t.length-1));let o=a(Q),s=t.findIndex(e=>e.classList.contains(`sel`));s>=0&&(s<Q||s>o)&&(Q=s,o=a(Q)),r.disabled=Q===0,i.disabled=o>=t.length-1,e.dataset.per=String(Math.max(1,o-Q+1))}c.addEventListener(`click`,e=>{let t=e.target,r=t.closest(`.pk-tray-nav`);if(r){let e=Number(c.querySelector(`.pk-table`)?.dataset.per)||1;Q=Math.max(0,Q+(r.dataset.k===`tray-prev`?-e:e)),xe();return}let i=t.closest(`[data-tab]`);if(i){if(S||D)return;b=i.dataset.tab,x&&=n(x.id,b,x.r,x.x),B();return}let a=t.closest(`[data-k]`)?.dataset.k;if(a){a===`left`?J(-1):a===`right`?J(1):a===`turn`?Y():a===`drop`?Z():a===`skip`?he():a===`auto`&&!S&&!D?v.auto():a===`empty`?_e():a===`act`&&x&&!S&&v.act?.run(x.id);return}let o=t.closest(`.pk-item.table`);if(!o||S)return;if(D)return U();let s=o.dataset.item,l=v.home()[s];l?(z(`${g(s).icon} <b>${g(s).name}</b> — ${l}`,!1),v.fail(s)):H(s)});let $=null,Se=e=>{if(!x||S)return;let t=c.querySelector(`.pk-grid`)?.getBoundingClientRect();if(!t)return;let r=Math.floor((e-t.left)/y)-Math.floor((te(x.id,x.r)-1)/2);if(D){r!==x.x&&q(Math.sign(r-x.x),!0);return}let i=n(x.id,x.bag,x.r,r);i.x!==x.x&&(x=i,V())};return c.addEventListener(`pointerdown`,e=>{if(!e.target.closest(`.pk-well`)||S)return;if(e.preventDefault(),e.pointerType===`mouse`&&e.button===2)return Y();if(e.button>0)return;let t=e.target.closest(`.pk-item.in`)?.dataset.item??null;$={sx:e.clientX,sy:e.clientY,x0:x?.x??0,moved:!1,dropped:!1,item:t,mouse:e.pointerType===`mouse`}}),c.addEventListener(`pointermove`,e=>{if(!$){if(e.pointerType===`mouse`&&e.target.closest(`.pk-well`)&&!S){Se(e.clientX);let t=D?null:be(e.clientX,e.clientY);JSON.stringify(t)!==JSON.stringify(T)&&(T=t,V(!1))}return}let t=$,r=e.clientX-t.sx,i=e.clientY-t.sy;if(!(!t.moved&&Math.hypot(r,i)<10)){if(t.moved=!0,t.mouse)return Se(e.clientX);if(x&&!S){if(Math.abs(r)>=Math.abs(i)){let e=t.x0+Math.round(r/(y*.8));if(D)for(;e!==x.x&&q(Math.sign(e-x.x),!0););else e!==x.x&&(x=n(x.id,x.bag,x.r,e),V())}else i>y*.8&&!t.dropped&&(t.dropped=!0,X())}}}),c.addEventListener(`pointerup`,t=>{let n=$;if($=null,!n||n.moved||S)return;if(n.item)return ge(n.item);let r=ve(t.clientX,t.clientY);if(r&&x&&!D&&ye(r)){let t=s(v.pack(),x,r[0],r[1]);return t?Z(t):(U(),v.fail(x.id),z(e?`doesn't fit here — rotate ⟳ or choose another cell`:`сюда не влезает — поверните ⟳ или выберите другую клетку`))}n.mouse?Z():Y()}),c.addEventListener(`pointercancel`,()=>$=null),c.addEventListener(`contextmenu`,e=>{e.target.closest(`.pk-well`)&&e.preventDefault()}),window.addEventListener(`keydown`,e=>{if(c.hidden||!c.isConnected||!c.offsetParent||e.metaKey||e.ctrlKey||e.altKey||e.target?.closest?.(`input, textarea, select`))return;let t=e.code;if(t===`ArrowLeft`)J(-1);else if(t===`ArrowRight`)J(1);else if(t===`ArrowUp`||t===`KeyR`)Y();else if(t===`ArrowDown`)Z();else if(t===`Space`)X();else if(t===`KeyX`||t===`Backspace`||t===`Delete`)he();else return;e.preventDefault()}),{render:B,info:H}}var N=class e{constructor(t,n,r,i,a=`div`){this.parent=t,this.object=n,this.property=r,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(a),this.domElement.classList.add(`lil-controller`),this.domElement.classList.add(i),this.$name=document.createElement(`div`),this.$name.classList.add(`lil-name`),e.nextNameID=e.nextNameID||0,this.$name.id=`lil-gui-name-${++e.nextNameID}`,this.$widget=document.createElement(`div`),this.$widget.classList.add(`lil-widget`),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener(`keydown`,e=>e.stopPropagation()),this.domElement.addEventListener(`keyup`,e=>e.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(r)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled||(this._disabled=e,this.domElement.classList.toggle(`lil-disabled`,e),this.$disable.toggleAttribute(`disabled`,e)),this}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}options(e){let t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);let e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}},se=class extends N{constructor(e,t,n){super(e,t,n,`lil-boolean`,`label`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`checkbox`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener(`change`,()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}};function P(e){let t,n;return(t=e.match(/(#|0x)?([a-f0-9]{6})/i))?n=t[2]:(t=e.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?n=parseInt(t[1]).toString(16).padStart(2,0)+parseInt(t[2]).toString(16).padStart(2,0)+parseInt(t[3]).toString(16).padStart(2,0):(t=e.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(n=t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),n?`#`+n:!1}var F={isPrimitive:!0,match:e=>typeof e==`string`,fromHexString:P,toHexString:P},I={isPrimitive:!0,match:e=>typeof e==`number`,fromHexString:e=>parseInt(e.substring(1),16),toHexString:e=>`#`+e.toString(16).padStart(6,0)},ce=[F,I,{isPrimitive:!1,match:e=>Array.isArray(e)||ArrayBuffer.isView(e),fromHexString(e,t,n=1){let r=I.fromHexString(e);t[0]=(r>>16&255)/255*n,t[1]=(r>>8&255)/255*n,t[2]=(r&255)/255*n},toHexString([e,t,n],r=1){r=255/r;let i=e*r<<16^t*r<<8^(n*r|0);return I.toHexString(i)}},{isPrimitive:!1,match:e=>Object(e)===e,fromHexString(e,t,n=1){let r=I.fromHexString(e);t.r=(r>>16&255)/255*n,t.g=(r>>8&255)/255*n,t.b=(r&255)/255*n},toHexString({r:e,g:t,b:n},r=1){r=255/r;let i=e*r<<16^t*r<<8^(n*r|0);return I.toHexString(i)}}];function L(e){return ce.find(t=>t.match(e))}var R=class extends N{constructor(e,t,n,r){super(e,t,n,`lil-color`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`color`),this.$input.setAttribute(`tabindex`,-1),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$text=document.createElement(`input`),this.$text.setAttribute(`type`,`text`),this.$text.setAttribute(`spellcheck`,`false`),this.$text.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=L(this.initialValue),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener(`input`,()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$text.addEventListener(`input`,()=>{let e=P(this.$text.value);e&&this._setValueFromHexString(e)}),this.$text.addEventListener(`focus`,()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener(`blur`,()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){let t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}},z=class extends N{constructor(e,t,n){super(e,t,n,`lil-function`),this.$button=document.createElement(`button`),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener(`click`,e=>{e.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$disable=this.$button}},le=class extends N{constructor(e,t,n,r,i,a){super(e,t,n,`lil-number`),this._initInput(),this.min(r),this.max(i);let o=a!==void 0;this.step(o?a:this._getImplicitStep(),o),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){let e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+`%`}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),window.matchMedia(`(pointer: coarse)`).matches&&(this.$input.setAttribute(`type`,`number`),this.$input.setAttribute(`step`,`any`)),this.$widget.appendChild(this.$input),this.$disable=this.$input;let e=()=>{let e=parseFloat(this.$input.value);isNaN(e)||(this._stepExplicit&&(e=this._snap(e)),this.setValue(this._clamp(e)))},t=e=>{let t=parseFloat(this.$input.value);isNaN(t)||(this._snapClampSetValue(t+e),this.$input.value=this.getValue())},n=e=>{e.key===`Enter`&&this.$input.blur(),e.code===`ArrowUp`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e))),e.code===`ArrowDown`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e)*-1))},r=e=>{this._inputFocused&&(e.preventDefault(),t(this._step*this._normalizeMouseWheel(e)))},i=!1,a,o,s,c,l,u=e=>{a=e.clientX,o=s=e.clientY,i=!0,c=this.getValue(),l=0,window.addEventListener(`mousemove`,d),window.addEventListener(`mouseup`,f)},d=e=>{if(i){let t=e.clientX-a,n=e.clientY-o;Math.abs(n)>5?(e.preventDefault(),this.$input.blur(),i=!1,this._setDraggingStyle(!0,`vertical`)):Math.abs(t)>5&&f()}if(!i){let t=e.clientY-s;l-=t*this._step*this._arrowKeyMultiplier(e),c+l>this._max?l=this._max-c:c+l<this._min&&(l=this._min-c),this._snapClampSetValue(c+l)}s=e.clientY},f=()=>{this._setDraggingStyle(!1,`vertical`),this._callOnFinishChange(),window.removeEventListener(`mousemove`,d),window.removeEventListener(`mouseup`,f)};this.$input.addEventListener(`input`,e),this.$input.addEventListener(`keydown`,n),this.$input.addEventListener(`wheel`,r,{passive:!1}),this.$input.addEventListener(`mousedown`,u),this.$input.addEventListener(`focus`,()=>{this._inputFocused=!0}),this.$input.addEventListener(`blur`,()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()})}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement(`div`),this.$slider.classList.add(`lil-slider`),this.$fill=document.createElement(`div`),this.$fill.classList.add(`lil-fill`),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add(`lil-has-slider`);let e=(e,t,n,r,i)=>(e-t)/(n-t)*(i-r)+r,t=t=>{let n=this.$slider.getBoundingClientRect(),r=e(t,n.left,n.right,this._min,this._max);this._snapClampSetValue(r)},n=e=>{this._setDraggingStyle(!0),t(e.clientX),window.addEventListener(`mousemove`,r),window.addEventListener(`mouseup`,i)},r=e=>{t(e.clientX)},i=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`mousemove`,r),window.removeEventListener(`mouseup`,i)},a=!1,o,s,c=e=>{e.preventDefault(),this._setDraggingStyle(!0),t(e.touches[0].clientX),a=!1},l=e=>{e.touches.length>1||(this._hasScrollBar?(o=e.touches[0].clientX,s=e.touches[0].clientY,a=!0):c(e),window.addEventListener(`touchmove`,u,{passive:!1}),window.addEventListener(`touchend`,d))},u=e=>{if(a){let t=e.touches[0].clientX-o,n=e.touches[0].clientY-s;Math.abs(t)>Math.abs(n)?c(e):(window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d))}else e.preventDefault(),t(e.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d)},f=this._callOnFinishChange.bind(this),p;this.$slider.addEventListener(`mousedown`,n),this.$slider.addEventListener(`touchstart`,l,{passive:!1}),this.$slider.addEventListener(`wheel`,e=>{if(Math.abs(e.deltaX)<Math.abs(e.deltaY)&&this._hasScrollBar)return;e.preventDefault();let t=this._normalizeMouseWheel(e)*this._step;this._snapClampSetValue(this.getValue()+t),this.$input.value=this.getValue(),clearTimeout(p),p=setTimeout(f,400)},{passive:!1})}_setDraggingStyle(e,t=`horizontal`){this.$slider&&this.$slider.classList.toggle(`lil-active`,e),document.body.classList.toggle(`lil-dragging`,e),document.body.classList.toggle(`lil-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){let e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}},ue=class extends N{constructor(e,t,n,r){super(e,t,n,`lil-option`),this.$select=document.createElement(`select`),this.$select.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$select.addEventListener(`change`,()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener(`focus`,()=>{this.$display.classList.add(`lil-focus`)}),this.$select.addEventListener(`blur`,()=>{this.$display.classList.remove(`lil-focus`)}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(r)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(e=>{let t=document.createElement(`option`);t.textContent=e,this.$select.appendChild(t)}),this.updateDisplay(),this}updateDisplay(){let e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}},B=class extends N{constructor(e,t,n){super(e,t,n,`lil-string`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`spellcheck`,`false`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$input.addEventListener(`input`,()=>{this.setValue(this.$input.value)}),this.$input.addEventListener(`keydown`,e=>{e.code===`Enter`&&this.$input.blur()}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}},V=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.lil-root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.lil-root > .lil-children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.lil-auto-place, .lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-controller.lil-disabled {
  opacity: 0.5;
}
.lil-controller.lil-disabled, .lil-controller.lil-disabled * {
  pointer-events: none !important;
}
.lil-controller > .lil-name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-controller .lil-widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-controller.lil-string input {
  color: var(--string-color);
}
.lil-controller.lil-boolean {
  cursor: pointer;
}
.lil-controller.lil-color .lil-display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-controller.lil-color .lil-display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-controller.lil-color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-controller.lil-color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-controller.lil-option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-controller.lil-option .lil-display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-display.lil-focus {
    background: var(--focus-color);
  }
}
.lil-controller.lil-option .lil-display.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-option .lil-display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-controller.lil-option .lil-widget,
.lil-controller.lil-option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-widget:hover .lil-display {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number input {
  color: var(--number-color);
}
.lil-controller.lil-number.lil-has-slider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-controller.lil-number .lil-slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-controller.lil-number .lil-slider:hover {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number .lil-slider.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-number .lil-slider.lil-active .lil-fill {
  opacity: 0.95;
}
.lil-controller.lil-number .lil-fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-dragging * {
  cursor: ew-resize !important;
}
.lil-dragging.lil-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .lil-title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .lil-title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .lil-title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-dragging) .lil-gui .lil-title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .lil-title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.lil-root > .lil-title:focus {
  text-decoration: none !important;
}
.lil-gui.lil-closed > .lil-title:before {
  content: "▸";
}
.lil-gui.lil-closed > .lil-children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.lil-closed:not(.lil-transition) > .lil-children {
  display: none;
}
.lil-gui.lil-transition > .lil-children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .lil-children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {
  border-bottom-color: transparent;
}
.lil-gui + .lil-controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .lil-title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .lil-children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .lil-controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .lil-controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .lil-controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .lil-controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .lil-controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=") format("woff2");
}`;function H(e){let t=document.createElement(`style`);t.innerHTML=e;let n=document.querySelector(`head link[rel=stylesheet], head style`);n?document.head.insertBefore(t,n):document.head.appendChild(t)}var U=!1,de=class e{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:r,title:i=`Controls`,closeFolders:a=!1,injectStyles:o=!0,touchStyles:s=!0}={}){this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement(`div`),this.domElement.classList.add(`lil-gui`),this.$title=document.createElement(`button`),this.$title.classList.add(`lil-title`),this.$title.setAttribute(`aria-expanded`,!0),this.$title.addEventListener(`click`,()=>this.openAnimated(this._closed)),this.$title.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$children=document.createElement(`div`),this.$children.classList.add(`lil-children`),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(i),this.parent?(this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement)):(this.domElement.classList.add(`lil-root`),s&&this.domElement.classList.add(`lil-allow-touch-styles`),!U&&o&&(H(V),U=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add(`lil-auto-place`,`autoPlace`),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty(`--width`,r+`px`),this._closeFolders=a)}add(e,t,n,r,i){if(Object(n)===n)return new ue(this,e,t,n);let a=e[t];switch(typeof a){case`number`:return new le(this,e,t,n,r,i);case`boolean`:return new se(this,e,t);case`string`:return new B(this,e,t);case`function`:return new z(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,a)}addColor(e,t,n=1){return new R(this,e,t,n)}addFolder(t){let n=new e({parent:this,title:t});return this.root._closeFolders&&n.close(),n}load(e,t=!0){return e.controllers&&this.controllers.forEach(t=>{t instanceof z||t._name in e.controllers&&t.load(e.controllers[t._name])}),t&&e.folders&&this.folders.forEach(t=>{t._title in e.folders&&t.load(e.folders[t._title])}),this}save(e=!0){let t={controllers:{},folders:{}};return this.controllers.forEach(e=>{if(!(e instanceof z)){if(e._name in t.controllers)throw Error(`Cannot save GUI with duplicate property "${e._name}"`);t.controllers[e._name]=e.save()}}),e&&this.folders.forEach(e=>{if(e._title in t.folders)throw Error(`Cannot save GUI with duplicate folder "${e._title}"`);t.folders[e._title]=e.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),this.domElement.classList.toggle(`lil-closed`,this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),requestAnimationFrame(()=>{let t=this.$children.clientHeight;this.$children.style.height=t+`px`,this.domElement.classList.add(`lil-transition`);let n=e=>{e.target===this.$children&&(this.$children.style.height=``,this.domElement.classList.remove(`lil-transition`),this.$children.removeEventListener(`transitionend`,n))};this.$children.addEventListener(`transitionend`,n);let r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle(`lil-closed`,!e),requestAnimationFrame(()=>{this.$children.style.height=r+`px`})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(e=>e.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}};function W(t,n,r,i){let a=new de({title:e?`${t} · tuning (Tab, save — P)`:`${t} · настройка (Tab, сохранить — P)`});a.domElement.classList.add(`tuning`);for(let e of document.querySelectorAll(`style`))e.textContent?.includes(`.lil-gui`)&&e.textContent.includes(`@font-face`)&&(e.textContent=e.textContent.replace(/@font-face\s*{[^}]*}/g,``));for(let e of Object.keys(r)){let t=r[e];a.add(n,e,t.min,t.max,t.step).name(t.label).onChange(()=>i?.())}a.hide();let o=()=>{let e=JSON.stringify(n,null,2);return console.log(`TUNING ${t}`,e),window.__tuning={id:t,...n},navigator.clipboard?.writeText(e).catch(()=>void 0),e},s=()=>{a._hidden?a.show():a.hide()};return a.add({"сохранить (P)":o},`сохранить (P)`),location.hash.startsWith(`#trip`)?(a.domElement.remove(),{gui:a,dump:o,toggle:()=>void 0}):(window.addEventListener(`keydown`,e=>{e.code===`Tab`?(e.preventDefault(),s()):e.code===`KeyP`&&o()}),{gui:a,dump:o,toggle:s})}export{w as i,M as n,A as r,W as t};