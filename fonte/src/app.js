
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
const mix=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const IMG=$('.foto img').src.replace(/[^/]*$/,'');
let L=0,open=null,homeY=0,mx=.5,my=.5,sx=.5,sy=.5,px=0,py=0,sc=0,intro=calm?1:0;const T=x=>Array.isArray(x)?x[L]:x;

/* trabalhos: [portugues, ingles] */
const I=(s,z,pt,en,c)=>({k:'img',s,z,a:[pt,en],c}),src=n=>IMG+(n.includes('.')?n:n+'.webp'),BE='https://www.behance.net/gallery/';
/*DADOS*/

/* pecas */
/* k = camadas da lateral; s = largura em que aparece, para o navegador escolher a imagem certa */
/* cor da barra de cima, quando a tela comeca com cabecalho escuro */
const BARRA={'tel-disciplinas':'90deg,#0d1629 38%,#004d88','tel-aulas':'90deg,#0d1629 38%,#004d88','tel-carrinho':'90deg,#36b98a,#129d86'};
const phone=(n,k=9,s='(max-width:900px) 216px, 330px',z='')=>`<div class="ph">${Array.from({length:k},(_,i)=>`<s style="transform:translateZ(${-(i+1)*(14.4/k)}px)"></s>`).join('')}<div class="face"><div class="bez"><div class="scr"${BARRA[n]?` style="background:linear-gradient(${BARRA[n]});color:#fff"`:''}><img src="${IMG}${n}.webp" srcset="${IMG}${n}-540.webp 540w, ${IMG}${n}.webp ${n[0]==='t'?904:703}w" sizes="${s}" width="540" height="1172"${z} alt=""></div><div class="glare"></div></div></div></div>`;
const LZ=' loading="lazy"',QC='(max-width:900px) 165px, 300px';
const AM=()=>`<div class="amostra" aria-hidden="true"><div class="am-c"><i style="--c:#0e0d0b;flex:3"></i><i style="--c:#14233a;flex:2"></i><i style="--c:#7a5c24;flex:2.4"></i><i style="--c:#b8934b;flex:1.6"></i><i style="--c:#d9c28f;flex:1.2"></i><i style="--c:#c8d1de;flex:1"></i></div><div class="am-l"><b>Aa</b><p>Manrope<br>400 · 500 · 600</p></div><div class="am-b"><span class="ub1">${T(['Buscar','Search'])}</span><span class="ub2">${T(['Agendar visita','Book a visit'])}</span></div><div class="am-e"><span style="background:#e0f1e8;color:#2f6b4f">${T(['Publicado','Published'])}</span><span style="background:#fdf0d9;color:#8a4f0e">${T(['Rascunho','Draft'])}</span><span style="background:#e0eaf7;color:#2f5a8a">${T(['Novo lead','New lead'])}</span></div><div class="am-s"><i style="--z:4px"></i><i style="--z:8px"></i><i style="--z:16px"></i><i style="--z:24px"></i><i style="--z:40px"></i><i style="--z:64px"></i></div></div>`;
const viz=v=>v.am?AM():v.desk&&v.ph.length?`<div class="cena"><div class="desk"><img src="${IMG}${v.desk}-1400.webp" srcset="${IMG}${v.desk}-760.webp 760w, ${IMG}${v.desk}-1400.webp ${v.dw||1400}w" sizes="(max-width:900px) 84vw, 50vw" width="1400" height="${v.h||765}"${LZ} alt=""></div>${v.ph.map(n=>phone(n,5,'(max-width:900px) 100px, 190px',LZ)).join('')}</div>`:v.ph?`${v.desk?`<div class="desk${v.ph.length?'':' so'}"><img src="${IMG}${v.desk}-1400.webp" srcset="${IMG}${v.desk}-760.webp 760w, ${IMG}${v.desk}-1400.webp ${v.dw||1400}w" sizes="(max-width:900px) 88vw, 54vw" width="1400" height="${v.h||765}"${LZ} alt=""></div>`:''}${v.ph.length?`<div class="wall${v.desk?' um':''}">${v.ph.map(n=>phone(n,5,QC,LZ)).join('')}</div>`:''}`:v.mark?`<div class="glow" style="--glow:${v.glow}"></div><img class="mark${v.tall?' tall':''}" src="${src(v.mark)}" alt="">`:`<img class="mul ${v.c}" src="${src(v.mul)}"${v.c==='dev'?` srcset="${IMG}${v.mul}-900.webp 900w, ${IMG}${v.mul}.webp 2108w" sizes="(max-width:900px) 120vw, 56vw" width="1317" height="922"`:''}${LZ} alt="">`;
const tags=(x,t='span')=>x.map(c=>`<${t}>${T(c)}</${t}>`).join('');
const inner=(w,h)=>`<div class="txt"><div class="chips">${tags(w.tags)}</div><${h}${h==='h3'?` id="t-${w.id}"`:''}>${w.n}${w.sub?`<span class="oculto">: </span><span class="subt" lang="en">${w.sub}</span>`:''}</${h}><p class="tese">${T(w.d)}</p>${w.esp?`<p class="fun" lang="en">${w.esp.map(x=>`<span><i aria-hidden="true">·</i>${x}</span>`).join(' ')}</p>`:''}${w.mini?`<dl class="mini">${w.mini.map(m=>`<div><dt>${T(m[0])}</dt><dd>${T(m[1])}</dd></div>`).join('')}</dl>`:''}${h==='h3'?`<a class="see" id="s-${w.id}" href="#${w.id}" aria-labelledby="s-${w.id} t-${w.id}"><span>${T(['Ler estudo de caso','Read case study'])}</span></a>`:''}</div><div class="viz" data-tilt>${viz(w.viz)}</div>`;
const pic=({s,z:[w,h,mw,mh],a,c},p)=>`<figure class="zoom${p?' pn':''}"><picture>${mw?`<source media="(max-width:600px)" srcset="${IMG}${s}-m.webp" width="${mw}" height="${mh}">`:''}<img src="${IMG}${s}.webp" width="${w}" height="${h}" loading="lazy" decoding="async" alt="${T(a)}"></picture><button type="button" style="--r:${w}/${h}${mw?`;--rm:${mw}/${mh}`:''}" aria-label="${T(['Ampliar imagem: ','Enlarge image: '])+T(a)}"></button>${p?`<span class="pins" style="--r:${w}/${h}" aria-hidden="true">${p.map((q,i)=>`<i style="left:${q[0]}%;top:${q[1]}%">${i+1}</i>`).join('')}</span>`:''}${c?`<figcaption>${T(c)}</figcaption>`:'<figcaption></figcaption>'}</figure>`;
/* anotacoes: principio de UX com link para a fonte */
const RF={rec:['reconhecer em vez de lembrar','recognition over recall','NN/g','nngroup.com/articles/recognition-and-recall/'],err:['prevenção de erros','error prevention','NN/g','nngroup.com/articles/slips/'],vis:['visibilidade do estado','visibility of system status','NN/g','nngroup.com/articles/visibility-system-status/'],con:['consistência e padrões','consistency and standards','NN/g','nngroup.com/articles/consistency-and-standards/'],ia:['arquitetura da informação','information architecture','NN/g','nngroup.com/articles/ia-study-guide/'],ds:['o que é um design system','design systems 101','NN/g','nngroup.com/articles/design-systems-101/'],fil:['filtros aplicados à vista','applied filters in view','Baymard','baymard.com/research-articles/how-to-design-applied-filters'],rev:['revisão do pedido','order review','Baymard','baymard.com/research-articles/office-depot-order-review-experience'],con2:['conta só depois','delayed account creation','Baymard','baymard.com/research-articles/delayed-account-creation'],tok:['design tokens','design tokens','DTCG','www.designtokens.org/'],ato:['partes que formam o todo','atomic design','Brad Frost','atomicdesign.bradfrost.com/chapter-2/'],wc:['contraste mínimo','minimum contrast','WCAG','w3.org/WAI/WCAG22/Understanding/contrast-minimum.html']};
const rf=k=>{if(!k)return '';const r=RF[k],u=r[3].startsWith('nngroup')||r[3].startsWith('w3.')?'www.'+r[3]:r[3];return `<a class="rf" href="https://${u}" target="_blank" rel="noopener">${r[2]}: ${T(r)}<span class="oculto">${T([' (abre em outra aba)',' (opens in a new tab)'])}</span></a>`};
const passo=x=>`<b>${T(x[1])}</b><span>${T(x[2])}</span>${rf(x[3])}`;
const cor=c=>`<li style="--c:${c};--t:${lum(hex(c))>.18?'#111':'#fff'}"><code>${c.toUpperCase()}</code></li>`;
const more=u=>`<p><a href="${u}">${T(['Projeto completo no Behance','Full project on Behance'])}</a></p>`;
const row=(a,h)=>a.map(x=>`<li><b>${h?`<small>${T(h[0])}: </small>`:''}${T(x[0])}</b><span>${h?`<small>${T(h[1])}: </small>`:''}${T(x[1])}${rf(x[2])}</span></li>`).join('');
const B={img:b=>pic(b),link:b=>more(b.u),duo:b=>`<div class="two">${b.i.map(x=>pic(x)).join('')}</div>`,p:b=>`<p>${T(b.t)}</p>`,h:b=>`<h3>${T(b.t)}</h3>`,
ul:b=>`<ul>${tags(b.i,'li')}</ul>`,chips:b=>`<ul class="chips">${tags(b.i,'li')}</ul>`,flow:b=>`<ol class="flow">${tags(b.i,'li')}</ol>`,
ask:b=>`<div>${b.h?`<div class="ask"><div class="hd" aria-hidden="true"><span>${T(b.h[0])}</span><span>${T(b.h[1])}</span></div></div>`:''}<ul class="ask">${row(b.i,b.h)}</ul></div>`,
cards:b=>`<ul class="cards">${b.i.map(x=>`<li${x[3]?' class="out"':''}>${x[2]?`<i>${T(x[2])}</i>`:''}<b>${T(x[0])}</b>${T(x[1])}</li>`).join('')}</ul>`,
tok:b=>`<div class="ds">${b.i.map(k=>DS[k]()).join('')}</div>`,
jor:b=>`<ol class="jor j${b.i.length}${b.c?' '+b.c:''}">${b.i.map(x=>`<li>${pic(x[0])}${passo(x)}</li>`).join('')}</ol>`,
tela:b=>`<ol class="tela">${b.i.map(x=>`<li><div>${passo(x)}</div>${pic(x[0])}</li>`).join('')}</ol>`,
an:b=>`<div class="an${b.c?' '+b.c:''}">${pic(b.i,b.p)}<ol>${b.p.map(q=>`<li><b>${T(q[2])}</b><span>${T(q[3])}</span>${rf(q[4])}</li>`).join('')}</ol></div>`,
par:b=>`<div class="par">${b.i.map(x=>`<div><h3>${T(x[1])}</h3><p>${T(x[2])}</p>${pic(x[0])}</div>`).join('')}<p class="lig"><i aria-hidden="true"></i><span>${T(b.t)}</span></p></div>`,
conv:b=>`<figure class="conv" role="group" aria-label="${T(b.l)}"><ul>${b.i.map((x,i)=>`<li${x[4]?' class="dup"':''}><img src="${src(x[0])}" width="${x[1][0]}" height="${x[1][1]}" loading="lazy" decoding="async" alt=""><p><b>${T(x[2])}</b><span>${T(x[3])}</span></p></li>`).join('')}</ul><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 25C60 25 40 50 100 50"/><path d="M0 75C60 75 40 50 100 50"/></svg><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M25 0C25 60 50 40 50 100"/><path d="M75 0C75 60 50 40 50 100"/></svg></figure>`,
sig:b=>`<p class="sig"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><span>${T(b.t)}</span></p>`,
tres:b=>`<ol class="tres">${b.i.map((x,i)=>`<li><i aria-hidden="true">${i+1}</i><b>${T(x[0])}</b><span>${T(x[1])}</span></li>`).join('')}</ol>`,
gal:b=>`<div class="gal">${b.r.map(l=>`<div>${l.map(x=>x.cor?`<ul class="plt" style="--a:1.3">${x.cor.map(cor).join('')}</ul>`:`<div style="--a:${(x.z[0]/x.z[1]).toFixed(3)}">${pic(x)}</div>`).join('')}</div>`).join('')}</div>`,
ref:b=>`<p class="nr">${T(b.t)} ${rf(b.r)}</p>`,
ir:b=>`<p><a class="ir" href="#${b.h}">${T(b.t)}</a></p>`,
mapa:b=>`<figure class="ia"><p>${T(b.r)}</p><ul>${b.i.map(x=>`<li${x[2]?' class="hl"':''}><b>${T(x[0])}</b><ul>${x[1].map(y=>`<li>${y.map(z=>`<span>${T(z)}</span>`).join('<i aria-hidden="true"></i>')}</li>`).join('')}</ul></li>`).join('')}</ul><figcaption>${T(b.c)}</figcaption></figure>`,
dia:b=>`<figure class="ia dia"><p>${T(b.r)}</p><ol style="--n:${b.i.length}">${b.i.map((x,i)=>`<li${x[3]?' class="hl"':''}><div><i aria-hidden="true">${i+1}</i><b>${T(x[0])}</b><span>${T(x[1])}</span></div>${x[2]?`<p><b>${T(x[2][0])}</b> ${T(x[2][1])}</p>`:''}</li>`).join('')}</ol><figcaption>${T(b.c)}</figcaption></figure>`,
lan:b=>`<figure class="ia lan${b.seq?' seq':''}"><p>${T(b.r)}</p><div><ol>${b.i.map(x=>`<li><b>${T(x[0])}</b><ol>${x[1].map(y=>`<li>${T(y)}</li>`).join('')}</ol>${x[2]?`<p>${T(x[2])}</p>`:''}</li>`).join('')}</ol>${b.z?`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 25C60 25 40 50 100 50"/><path d="M0 75C60 75 40 50 100 50"/></svg><div class="fim"><b>${T(b.z[0])}</b><span>${T(b.z[1])}</span></div>`:''}</div><figcaption>${T(b.c)}</figcaption></figure>`,
vs:b=>`<div class="vs">${[b.a,b.z].map(c=>`<div><h3>${T(c[0])}</h3><ul>${tags(c[1],'li')}</ul></div>`).join('')}</div>`,
pas:b=>`<div class="pas"><div class="pas-n" role="tablist" aria-label="${T(b.t)}" aria-orientation="vertical">${b.i.map((x,i)=>`<button type="button" role="tab" id="${b.id}t${i}" aria-controls="${b.id}p${i}" aria-selected="${!i}"${i?' tabindex="-1"':''}><i aria-hidden="true">${i+1}</i><span>${T(x[1])}</span></button>`).join('')}</div><div class="pas-p">${b.i.map((x,i)=>`<div role="tabpanel" id="${b.id}p${i}" aria-labelledby="${b.id}t${i}"${i?'':' class="on"'}><b aria-hidden="true">${i+1}. ${T(x[1])}</b>${pic(x[0])}<p>${T(x[2])}</p>${rf(x[3])}</div>`).join('')}</div></div>`,
rampa:b=>`<div class="ds">${rampas(b.i,b.p||'')}</div>`,
nums:b=>`<div class="nums">${b.i.map(x=>`<div><b>${T(x[0])}</b><span>${T(x[1])}</span></div>`).join('')}</div>`,
tri:b=>`<div class="ba tri">${b.i.map(x=>`<figure><img src="${IMG}${x[0]}.webp" width="703" height="1527" loading="lazy" alt="${T(['Tela do NaVeg: ','NaVeg screen: '])+T(x[1])}"><figcaption>${T(x[1])}</figcaption></figure>`).join('')}</div>`,
ba:b=>`<div class="ba">${b.i.map(x=>`<figure><figcaption><b>${T(x[1])}</b>${T(x[2])}</figcaption><img src="${IMG}${x[0]}.webp" width="720" height="1520" loading="lazy" alt="${T(['Tela de endereços do NaVeg, ','NaVeg address screen, '])+T(x[1]).toLowerCase()+T([' do teste',' testing'])}"></figure>`).join('')}${b.c?`<p class="nota">${T(b.c)}</p>`:''}</div>`,
side:b=>`<div class="side${b.c?' '+b.c:''}"><div><h3>${T(b.h)}</h3><p>${T(b.t)}</p></div>${pic(b.i)}</div>`,
gold:()=>`<div><h3 style="margin-bottom:12px">${T(['Um dourado claro demais para texto','A gold too light for text'])}</h3><p style="margin-bottom:32px">${T(['O dourado da marca funciona no preto e some no fundo claro. Criei um tom mais escuro para textos e registrei a regra no design system. Arraste para ver quando o contraste chega a 4,5 : 1, o mínimo para textos pequenos na WCAG, nível AA.','The brand’s gold works on black and fades on a light background. I created a darker tone for text and wrote the rule into the design system. Drag to see when the contrast reaches 4.5 : 1, the WCAG AA minimum for small text.'])}</p>
<div class="gold"><div class="demo"><span>${T(['Agendar visita','Book a visit'])}</span><small>${T(['Texto pequeno, do tamanho usado nos links do site.','Small text, the size used for links on the website.'])}</small></div><div class="ctl"><span class="st" role="status"></span><output for="gd" aria-live="off"></output><label for="gd">${T(['De Ouro a Ouro profundo','From Gold to Deep gold'])}<input id="gd" type="range" min="0" max="100" value="0"></label></div></div></div>`};
const lum=c=>c.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
/*DS*/
const pass=()=>$$('.pas').forEach(q=>{const ts=$$('[role=tab]',q),ps=$$('[role=tabpanel]',q),vai=(n,f)=>{ts.forEach((x,i)=>{const s=i===n;x.setAttribute('aria-selected',s);x.tabIndex=s?0:-1;x.classList.toggle('ok',i<n);ps[i].classList.toggle('on',s)});f&&ts[n].focus({preventScroll:true})};
ts.forEach((x,i)=>{x.addEventListener('click',()=>vai(i));x.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key],n=e.key==='Home'?0:e.key==='End'?ts.length-1:d?(i+d+ts.length)%ts.length:-1;if(n>=0){e.preventDefault();e.stopPropagation();vai(n,1)}})})});
const gold=()=>{const g=$('.gold');if(!g)return;const r=$('input',g),f=()=>{const c=hex('#b8934b').map((v,i)=>Math.round(mix(v,hex('#7a5c24')[i],r.value/100))),q=(lum(hex('#f7f9fc'))+.05)/(lum(c)+.05),ok=q>=4.5,s=$('.st',g);g.style.setProperty('--g',`rgb(${c})`);$('output',g).textContent=(Math.floor(q*10)/10).toLocaleString(L?'en':'pt-BR',{minimumFractionDigits:1})+' : 1';s.classList.toggle('ok',ok);const t=ok?T(['Atinge o mínimo','Meets the minimum']):T(['Abaixo do mínimo','Below the minimum']);r.setAttribute('aria-valuetext',$('output',g).textContent+', '+t);if(s.textContent!==t)s.textContent=t};r.addEventListener('input',f);f()};

/* luz do palco */
const P={palco:['#030304','#8a4a1c','#0c4552','#f3cd8c'],sobre:['#030304','#0c5563','#1d3f86','#8fd8cb'],ux:['#030304','#0c5563','#8a4a1c','#ffb27a'],marcas:['#030304','#1d3f86','#0c5563','#9fd6ff'],trajetoria:['#030304','#a24a1c','#0c4552','#ffcf9a'],contato:['#050308','#ff5b37','#0d6b78','#ffd08a']};
const S={palco:[.66,.42,.78,.72],sobre:[1,.85,.6,.5],ux:[.6,.05,.7,.7],marcas:[.95,.8,.66,.6],trajetoria:[1.04,.2,.62,.46],contato:[.64,-.22,1,.8]};
const n1=p=>p.map(c=>hex(c).map(v=>v/255));let cur=n1(P.palco),goal=n1(P.palco),li=[...S.palco],lg=S.palco,scene='palco';li[3]=intro;
const cv=$('#gl'),gl=cv.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:true});let U,ok=false;
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 r,m;uniform float t;uniform vec4 l;uniform vec3 a,b,c,d;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 u=gl_FragCoord.xy/r,p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y)*1.5;vec2 q=u-m;p+=q*.55*exp(-dot(q,q)*5.);
for(float i=1.;i<5.;i++){p.x+=.62/i*sin(i*1.55*p.y+t*.23+i*1.7+m.x*.7);p.y+=.5/i*cos(i*1.35*p.x+t*.19+i*2.3+m.y*.7);}
float s=.5+.5*sin(p.x*1.35+p.y*.9),v=.5+.5*cos(p.y*1.6-p.x*.5+.8),f=.5+.5*sin((p.x-p.y)*2.2);
vec3 k=mix(a,b,smoothstep(.12,.86,s));k=mix(k,c,smoothstep(.4,1.,v)*.92);k=mix(k,d,smoothstep(.62,1.,s*v*1.45));k*=.8+.34*f;k+=pow(f,9.)*.09;
float g=smoothstep(1.,0.,length((gl_FragCoord.xy-l.xy*r)/max(r.x,r.y)*vec2(1.,1.2))/l.z)*l.w;k=mix(vec3(.012,.012,.016),k,g);
float yy=dot(pow(max(k,0.),vec3(2.2)),vec3(.2126,.7152,.0722));k*=pow(.115*(1.-exp(-yy/.115))/max(yy,1e-4),1./2.2);
k+=(h(gl_FragCoord.xy+fract(t)*61.)-.5)*(.012+.04*g);gl_FragColor=vec4(k,1.);}`));
gl.linkProgram(pr);if(gl.getProgramParameter(pr,gl.LINK_STATUS)){ok=true;gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const at=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);U=Object.fromEntries(['r','m','t','l','a','b','c','d'].map(n=>[n,gl.getUniformLocation(pr,n)]))}}
if(!ok)cv.style.display='none';cv.addEventListener('webglcontextlost',()=>{ok=false;cv.style.display='none'});
const size=()=>{const q=Math.min(devicePixelRatio,1.5)*.7;cv.width=innerWidth*q;cv.height=innerHeight*q;ok&&gl.viewport(0,0,cv.width,cv.height)};size();
const paint=t=>{if(!ok)return;const e=calm?1:k(.045);cur.forEach((c,i)=>c.forEach((_,j)=>c[j]=mix(c[j],goal[i][j],e)));li=li.map((v,i)=>mix(v,lg[i],e));gl.uniform2f(U.r,cv.width,cv.height);gl.uniform2f(U.m,sx,1-sy);gl.uniform1f(U.t,t+20);gl.uniform4f(U.l,li[0]+(sx-.5)*.1,li[1],li[2],li[3]);['a','b','c','d'].forEach((n,i)=>gl.uniform3fv(U[n],cur[i]));gl.drawArrays(gl.TRIANGLES,0,3)};

/* palco 3D */
const rig=$('.rig'),RG=[['unika','tel-inicio'],['unika','tel-imovel'],['fbapp','tel-disciplinas'],['fbapp','tel-aulas']],DU=[['unika',['Site de imóveis com painel para a equipe','Real estate website with an admin panel']],['fbapp',['Plataforma de estudos com seis módulos','Learning platform with six modules']]];
rig.innerHTML=RG.map(r=>phone(r[1]).slice(0,-6)+`<a class="hit" href="#${r[0]}" tabindex="-1" aria-hidden="true"></a></div>`).join('');
$('.duos').innerHTML=DU.map(d=>`<a class="duo" href="#${d[0]}"><b>${W.find(w=>w.id===d[0]).n}</b><span></span><span class="see"><span></span></span></a>`).join('');
const duos=$$('.duo');let hg=-1;const hv=[0,0];
[[rig,'.hit'],[$('.duos'),'.duo']].forEach(([e,q])=>{e.addEventListener('pointerover',v=>{const c=v.target.closest(q);hg=c?DU.findIndex(d=>d[0]===alvo(c)):-1;duos.forEach((d,i)=>d.classList.toggle('h',i===hg))});e.addEventListener('pointerout',()=>{hg=-1;duos.forEach(d=>d.classList.remove('h'))})});
const phones=$$('.ph',rig),t1=$('.t1'),t3=$('.t3'),hint=$('.hint'),stage=$('#palco');
const show=(e,o,y)=>{e.style.opacity=o;e.style.visibility=o<.01?'hidden':'visible';e.style.transform=`translateY(${y}px)`;e.style.filter=o<.99&&o>.01?`blur(${(1-o)*10}px)`:'none'};
const A0=[[.095,.09,40,1],[.31,.02,-150,0],[.285,-.05,-70,1],[.455,-.12,-170,1]],A1=[[-.15,.5,40,1],[-.3,.5,-200,0],[.32,.6,-120,1],[.6,.6,-200,0]];
let clk=0,snap=0,dt=16.7;const k=r=>1-Math.pow(1-r,dt/16.7);
let drop=0;const LY={f:.8,C:0,s:0,up:0},VAO=1.23;const fit=()=>{const w=phones[0].offsetWidth,h=phones[0].offsetHeight,small=innerWidth<=900,duo=innerWidth<600,cw=duos[0].offsetWidth,ch=Math.max(...duos.map(d=>d.offsetHeight)),top=t3.offsetTop+t3.offsetHeight+(small?20:30),bot=small?92:28,gap=small?16:24,f=Math.max(.28,Math.min(duo?.74:.86,duo?innerWidth*.42/w:innerWidth*.88/(w*4.6),(innerHeight-top-bot-ch-gap)/h)),y0=top+Math.max(0,(innerHeight-bot-top-h*f-gap-ch)/2);
if(w){LY.f=f;LY.s=duo?0:w*f*.54;LY.C=Math.max(w*f*(duo?.55:VAO),cw/2+8);LY.up=y0+h*f/2-rig.offsetTop;duos.forEach((d,i)=>{d.style.left=innerWidth/2+(i?LY.C:-LY.C)+'px';d.style.top=y0+h*f+gap+'px'})}
const g=$('.t1 .go');if(g&&g.offsetParent)drop=Math.max(0,g.offsetParent.offsetTop+g.offsetTop+g.offsetHeight-innerHeight/2+(innerWidth<600?4:0))};
const two=()=>{const H=stage.offsetHeight-innerHeight,g=calm?0:cl(scrollY/(H*.8));if(scrollY>H+innerHeight){sc=1;return}sc=calm||snap?g:mix(sc,g,k(.11));const small=innerWidth<=900,duo=innerWidth<600,b=sm(.06,.62,sc),W=phones[0].offsetWidth,h=phones[0].offsetHeight,tx=calm?0:sx-.5,ty=calm?0:sy-.5,j=1-Math.pow(1-intro,3);
phones.forEach((p,i)=>{const a=(small?A1:A0)[i],u=i<2?0:1,o=(u?1:-1)*VAO+(i%2?.54:-.54),f=LY.f,e=cl(j*1.5-i*.16),up=LY.up;
const x=mix(a[0]*innerWidth,(u?LY.C:-LY.C)+(i%2?LY.s:-LY.s),b),y=mix(a[1]*h+(small?drop:0),up,b)+Math.sin(clk/1900+i*1.7)*(calm?0:7)*(1-b)-12*hv[u]*b,z=mix(a[2],0,b);
const ry=mix(-30-60*(1-e),duo?0:-o*6,b)+tx*20,rx=mix(12,3,b)-ty*13,rz=mix(8,0,b),op=a[3]?Math.min(1,e*1.3):duo?0:b;
p.style.opacity=op;p.style.visibility=op>.01?'visible':'hidden';p.style.transform=`translate(-50%,-50%) translate3d(${x}px,${y+(1-e)*h*.25}px,${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${mix(1,f,b)})`;p.style.setProperty('--gx',50+tx*120+ry*1.4+'%');});const dc=sm(.6,.78,sc);duos.forEach((d,i)=>{hv[i]=calm?0:mix(hv[i],hg===i?1:0,k(.14));d.style.opacity=dc;d.style.visibility=dc>.3?'visible':'hidden';d.style.transform=`translateY(${(1-dc)*18}px)`});
rig.classList.toggle('open',b>.85);
const q=sm(.08,.3,sc);show(t1,(1-q)*Math.min(1,j*1.2),-110*q+(1-j)*40-(small?0:t1.offsetHeight/2));const e=sm(.4,.6,sc);show(t3,e,-40*(1-e));hint.style.opacity=.8*(1-sm(0,.06,sc))*j;
if(scene==='palco')lg=[mix(small?.6:.68,.5,b),mix(.44,.4,b),mix(.76,.86,b),.72]};

/* trajetoria e pilha */
const path=$('.path'),rows=$$('.job'),deck=$('.deck'),brands=$('.brands');let cards=[];
const flow=()=>{const vh=innerHeight;const r=path.getBoundingClientRect();path.style.setProperty('--p',calm?1:cl((vh*.62-r.top)/r.height));rows.forEach(e=>e.classList.toggle('on',calm||e.getBoundingClientRect().top<vh*.62));
cards.forEach((c,i)=>{const nx=cards[i+1];if(!nx)return;const a=c.getBoundingClientRect(),d=cl(1-(nx.getBoundingClientRect().top-a.top)/c.offsetHeight);if(d!==c._d){c._d=d;c.style.transform=calm?'':`scale(${1-.055*d})`;c.style.setProperty('--d',d*.2)}})};

/* enderecos: na internet cada projeto tem pagina propria (/en/unika/); aberto como arquivo, o site usa so o # */
const WEB=!!root.dataset.pub&&/^http/.test(location.protocol);let HP='/';
const url=(h,p)=>WEB?`/${L?'en':'pt'}/${h}/${p?'#'+p:''}`:`#${h}${p?'/'+p:''}`;
const loc=()=>{const q=location.hash.slice(1),m=WEB&&location.pathname.match(/^\/(?:en|pt)\/([a-z]+)\/$/);return m?[m[1],q,1]:q.split('/')};
const alvo=a=>{if(a.dataset.h!=null)return a.dataset.h;const r=a.getAttribute('href')||'';return r[0]==='#'?r.slice(1):null};
const lk=()=>{if(!WEB)return;$$('a[href]:not(.skip)').forEach(a=>{const h=alvo(a);if(h==null)return;a.dataset.h=h;const [i,p]=h.split('/');a.setAttribute('href',W.some(w=>w.id===i)?url(i,p):HP+'#'+i)});$$('.lang a').forEach((a,i)=>a.setAttribute('href',`/${i?'en':'pt'}/${open?open+'/':''}`))};

/* textos, idioma e desenho das listas */
const tx=$$('[data-en]');tx.forEach(e=>e.dataset.pt??=e.textContent);
const split=h=>{const s=h.textContent;h.setAttribute('aria-label',s);h.innerHTML=s.split(' ').map((w,i)=>`<span class="word" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ');h.classList.add('rise')};
const seen=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('seen')),{threshold:.35});
const text=()=>{root.lang=L?'en':'pt-BR';tx.forEach(e=>e.textContent=L?e.dataset.en:e.dataset.pt);$('.foto img').alt=T(['Julianne sorrindo, de cabelo comprido escuro e blusa azul','Julianne smiling, with long dark hair and a blue top']);$('.pill').setAttribute('aria-label',T(['Principal','Main']));$('.lang').setAttribute('aria-label',T(['Idioma','Language']));$$('.lang a').forEach((l,i)=>i===L?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current'));
$$('[data-rise]').forEach(h=>{split(h);seen.observe(h)});
const G=g=>W.filter(w=>w.g===g);deck.innerHTML=G('ux').map((w,i)=>`<article class="work" data-id="${w.id}" style="--i:${i};--bg:${w.bg};--ink:${w.ink}">${inner(w,'h3')}</article>`).join('');
brands.innerHTML=G('logo').map(w=>`<a class="brand" href="#${w.id}" data-id="${w.id}" style="--bg:${w.bg};--ink:${w.ink}"><div class="pic"><div class="viz" data-tilt>${viz(w.viz)}</div></div><div class="apl">${w.apl.map(x=>`<img src="${src(x)}" width="700" height="467" loading="lazy" decoding="async" alt="">`).join('')}</div><h3>${w.n}</h3><p>${T(w.d)}</p><span class="see"><span>${T(['Ver projeto','View project'])}</span></span></a>`).join('');
duos.forEach((d,i)=>{d.children[1].textContent=T(DU[i][1]);$('.see>span',d).textContent=T(['Ler estudo de caso','Read case study'])});cards=$$('.work',deck);clock();if(open)draw(open);tilt();pillAt();ttl();lk()};
const ttl=()=>document.title=open?(w=>w.n+(w.sub?': '+w.sub:T([', identidade visual',', visual identity'])))(W.find(w=>w.id===open))+' | Julianne Holanda':'Julianne Holanda, Senior UX/UI Designer';
const clock=()=>$$('[data-z]').forEach(e=>e.textContent=new Date().toLocaleTimeString('pt-BR',{timeZone:e.dataset.z,hour:'2-digit',minute:'2-digit'}));setInterval(clock,5000);
const caso=$('#caso'),home=$('#home'),big=document.createElement('dialog');big.id='big';document.body.append(big);
let thumb=null;const photo=(a,fn,to)=>{if(calm||!document.startViewTransition){fn();return}let b=null;a.style.viewTransitionName='foto';const v=document.startViewTransition(()=>{a.style.viewTransitionName='';fn();b=to();b.style.viewTransitionName='foto'});v.ready.catch(()=>{});v.finished.catch(()=>{}).then(()=>{b&&(b.style.viewTransitionName='')})};
caso.addEventListener('click',e=>{const b=e.target.closest('.zoom button');if(!b)return;const m=$('img',b.parentNode);big.innerHTML=`<button type="button">${T(['Fechar','Close'])}</button><img src="${m.currentSrc||m.src}" alt="${m.alt}"${m.naturalHeight>m.naturalWidth*.8?' class="tall"':''}>`;big.setAttribute('aria-label',m.alt);thumb=m;photo(m,()=>big.showModal(),()=>$('img',big))});const shut=()=>photo($('img',big),()=>big.close(),()=>thumb);big.addEventListener('click',e=>{if(e.target===big||e.target.closest('button'))shut()});big.addEventListener('cancel',e=>{e.preventDefault();shut()});
const draw=id=>{const w=W.find(w=>w.id===id),g=W.filter(x=>x.g===w.g),n=g[(g.indexOf(w)+1)%g.length],ux=w.g==='ux';
caso.innerHTML=`<a class="back" href="#${ux?'ux':'marcas'}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4M11 5l-7 7 7 7"/></svg>${T(ux?['Voltar para os estudos de caso','Back to case studies']:['Voltar para as identidades visuais','Back to visual identities'])}</a><header class="work top" style="--bg:${w.bg};--ink:${w.ink}">${inner(w,'h1')}</header><div class="c"><div class="sum"><div>${T(w.l).split('\n').map(x=>`<p class="lead">${x}</p>`).join('')}</div><dl class="sheet">${w.sheet.map(m=>`<div${m[2]||m[1].c?' class="w"':''}><dt>${T(m[0])}</dt><dd>${m[1].c?`<ul class="chips">${tags(m[1].c,'li')}</ul>`:T(m[1])}</dd></div>`).join('')}</dl></div>
<div class="case${ux?'':' solo'}">${ux?`<nav class="idx" aria-label="${T(['Partes do estudo de caso','Case study sections'])}">${w.s.map((s,i)=>`<button type="button" data-go="${i}">${T(s.n)}</button>`).join('')}</nav>`:''}<div class="parts">${w.s.map(s=>`<section${s.id?` id="p-${s.id}"`:''}><div class="tt">${s.q?`<p class="kk">${T(s.q)}</p>`:''}<h2 tabindex="-1">${T(s.t)}</h2>${s.u?`<p class="sb">${T(s.u)}</p>`:''}</div>${s.b.map(b=>B[b.k](b)).join('')}</section>`).join('')}</div></div></div><a class="next" href="#${n.id}" style="--bg:${n.bg};--ink:${n.ink}"><span>${T(ux?['Próximo estudo de caso','Next case study']:['Próximo projeto','Next project'])}</span><b>${n.n}</b><span class="seta" aria-hidden="true">${SETA}${SETA}</span></a><nav class="end" aria-label="${T(['Fim da página','End of page'])}"><a class="btn" href="#contato"><span>${T(['Falar comigo','Contact me'])}</span></a><a class="btn ghost" href="#${ux?'ux':'marcas'}"><span>${T(ux?['Todos os estudos de caso','All case studies']:['Todas as identidades visuais','All visual identities'])}</span></a></nav>`;
parts=$$('.parts>section',caso);ibs=$$('.idx button',caso);at=-1;ibs.forEach((b,i)=>b.addEventListener('click',()=>{suave(parts[i],$('.parts',caso));marca(i);$('h2',parts[i]).focus({preventScroll:true})}));gold();pass();dsUp();tilt();spy();const nx=$('.next',caso);new IntersectionObserver(([e])=>nx.classList.toggle('on',e.isIntersecting),{threshold:.35}).observe(nx);lk()};
let parts=[],ibs=[],at=-1;
const spy=()=>{if(!ibs.length||performance.now()<trava)return;let k=0;parts.forEach((p,i)=>{if(p.getBoundingClientRect().top<innerHeight*.42)k=i});marca(k)};
const marca=k=>{if(k===at)return;at=k;ibs.forEach((b,i)=>{b.classList.toggle('on',i===k);i===k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')});const n=$('.idx',caso);if(n.scrollWidth>n.clientWidth)n.scrollTo({left:ibs[k].offsetLeft-20,behavior:calm?'instant':'smooth'})};

const SETA='<svg viewBox="0 0 100 72" fill="none" stroke="currentColor" stroke-width="10"><path d="M0 36H92M61 4l32 32-32 32"/></svg>';
/* caminho entre paginas */
const jump=y=>scrollTo({top:y,behavior:'instant'});
let ida=0,trava=0;const ondeFica=e=>e.id==='palco'?0:Math.max(0,e.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(e).scrollMarginTop)||0));
const suave=(el,caixa)=>{const n=++ida,o=getComputedStyle(caixa).opacity;caixa.getAnimations().forEach(a=>a.id==='suave'&&a.cancel());
const y=ondeFica(el),d=y-scrollY,s=d>0?1:-1,vai=(k,t)=>caixa.animate(k,{id:'suave',fill:'none',...t});if(calm||document.hidden){jump(y);return}trava=performance.now()+700;
if(Math.abs(d)<innerHeight*.9&&o>.99){scrollTo({top:y,behavior:'smooth'});return}
const sai=vai([{opacity:o,transform:'none'},{opacity:0,transform:`translateY(${-12*s}px)`}],{duration:160*o+1,easing:'ease-in',fill:'forwards'});
sai.finished.then(()=>{sai.cancel();if(n!==ida)return;jump(ondeFica(el));vai([{opacity:0,transform:`translateY(${20*s}px)`},{opacity:1,transform:'none'}],{duration:460,easing:'cubic-bezier(.2,.8,.2,1)'})}).catch(()=>{})};
history.scrollRestoration='manual';
const inView=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.height>0&&r.bottom>120&&r.top<innerHeight-60};
const vtName=(e,s)=>{if(!e)return;(e.matches('.brand')?$('.pic',e):e).style.viewTransitionName=s?'obra':'';const t=$('h1,h3,b',e);if(t)t.style.viewTransitionName=s?'obra-t':'';const m=$('.mark,.mul.grid',e);if(m){m.style.viewTransitionName=s?'obra-v':'';if(s)root.classList.toggle('vt-mul',m.matches('.mul'))}};
const morph=(from,go,to)=>{if(calm||!document.startViewTransition||document.hidden){go();return}
let b=null;root.classList.add('vt');const a=inView(from)?from:null;vtName(a,1);
const v=document.startViewTransition(()=>{vtName(a,0);go();b=to();b=inView(b)?b:null;vtName(b,1);snap=1;step(clk/1000);snap=0});
v.ready.catch(()=>{});v.finished.catch(()=>{}).then(()=>{vtName(b,0);root.classList.remove('vt')})};
let from=null;
const goTo=el=>{const t=$('h1,h2',el);suave(el,home);
if(t){t.tabIndex=-1;t.focus({preventScroll:true})}};
document.addEventListener('click',e=>{const a=e.target.closest('a'),h=a?alvo(a):null;if(h==null||a.matches('.skip')||e.metaKey||e.ctrlKey||e.shiftKey)return;from=a;
if(WEB&&(open||W.some(w=>w.id===h.split('/')[0]))){e.preventDefault();const u=a.getAttribute('href');if(u!==location.pathname+location.hash)history.pushState(null,'',u);route();return}
if(open)return;const el=document.getElementById(h);if(!el)return;e.preventDefault();if(location.hash!=='#'+h)history.pushState(null,'','#'+h);goTo(el)});
const naParte=(p,ja)=>{const s=document.getElementById('p-'+p);if(!s)return false;ja?s.scrollIntoView({behavior:'instant'}):suave(s,$('.parts',caso));$('h2',s).focus({preventScroll:true});return true};
let visto=0;/* 0 = a pessoa entrou direto em um projeto e ainda nao passou pelo inicio */
const route=ini=>{ini=ini===true;const [h,parte,pag]=loc(),w=W.find(w=>w.id===h),was=open,src=from;from=null;if(WEB&&w&&!pag)history.replaceState(null,'',url(h,parte));
if(w){if(open===h){if(parte)naParte(parte);return}if(!was&&!ini)visto=1;const card=was?$('.next',caso):$(`[data-id="${h}"]`,home),go=()=>{open=h;home.hidden=true;caso.hidden=false;draw(h);ttl();jump(0);if(parte&&naParte(parte,1))return;const t=$('h1',caso);t.tabIndex=-1;t.style.outline='none';t.focus({preventScroll:true})};
if(ini)go();else morph(was?(src&&src.matches('.next')?card:null):(parte||src&&src.matches('.hit,.duo')?null:card),go,()=>parte?null:$('.work.top',caso));return}
const el=h&&document.getElementById(h);if(!was){if(ini){el&&jump(el.getBoundingClientRect().top+scrollY)}else goTo(el||stage);return}
const sec=W.find(w=>w.id===was).g==='ux'?'ux':'marcas',card=$(`[data-id="${was}"]`,home),back=!h||h===sec,go=()=>{open=null;ttl();caso.hidden=true;caso.innerHTML='';ibs=[];home.hidden=false;const top=(el||$('#'+sec)).getBoundingClientRect().top+scrollY,keep=back&&visto&&(!h||homeY>top-innerHeight*.5),i=cards.indexOf(card);jump(keep?homeY:back&&!visto?(i<0||getComputedStyle(card).position!=='sticky'?card.getBoundingClientRect().top+scrollY-(i<0?innerHeight*.2:90):deck.getBoundingClientRect().top+scrollY+i*(card.offsetHeight+28)-(parseFloat(getComputedStyle(card).top)||innerHeight*.12)):top);flow();if(back&&!visto||keep&&homeY>innerHeight)($('a',card)||card).focus({preventScroll:true});else{const t=$('h1,h2',el||$('#'+sec));t.tabIndex=-1;t.focus({preventScroll:true})}};
morph($('.work.top',caso),go,()=>card)};
addEventListener(WEB?'popstate':'hashchange',route);$('.skip').addEventListener('click',e=>{e.preventDefault();const m=open?caso:home;m.tabIndex=-1;m.focus({preventScroll:true})});
deck.addEventListener('focusin',e=>{const c=e.target.closest('.work');if(!c||!e.target.matches(':focus-visible')||open)return;const q=getComputedStyle(c);if(q.position==='sticky')jump(deck.getBoundingClientRect().top+scrollY+cards.indexOf(c)*(c.offsetHeight+28)-parseFloat(q.top))});
addEventListener('scroll',()=>{if(!open){homeY=scrollY;visto=1}},{passive:true});
let ly=0;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-ly)<8)return;root.classList.toggle('down',!!open&&y>ly&&y>300&&y+innerHeight<root.scrollHeight-320);ly=y},{passive:true});

/* menu, luz de cada parte, cursor e inclinacao */
const pill=$('.pill'),ind=$('i',pill),links=$$('a',pill);let hov=null;
const pillAt=()=>{const a=hov||links.find(l=>l.classList.contains('on'));ind.style.opacity=a?1:0;if(a){ind.style.width=a.offsetWidth+'px';ind.style.transform=`translateX(${a.offsetLeft}px)`}};
links.forEach(a=>a.addEventListener('pointerenter',()=>{hov=a;pillAt()}));pill.addEventListener('pointerleave',()=>{hov=null;pillAt()});
const secs=$$('#home>section');
const where=()=>{root.classList.toggle('topo',!open&&scrollY<innerHeight*.18);$('.bar').classList.toggle('sc',!!open||scrollY>stage.offsetHeight-innerHeight-24);let s='palco';if(open){s=open}else secs.forEach(e=>{if(e.getBoundingClientRect().top<innerHeight*.55)s=e.id});if(s===scene)return;scene=s;const w=W.find(w=>w.id===s);goal=n1(w?w.pal:calm?P.palco:P[s]);lg=w?[1,.12,.66,.5]:calm?S.palco:S[s];links.forEach(l=>{const on=alvo(l)===(w?(w.g==='ux'?'ux':'marcas'):s);l.classList.toggle('on',on);on?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current')});pillAt()};
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;mx=px/innerWidth;my=py/innerHeight},{passive:true});
const tilt=()=>{if(calm)return;$$('[data-tilt]').forEach(v=>{if(v._t)return;v._t=1;const z=v.closest('.work,.brand')||v;z.addEventListener('pointermove',e=>{const r=z.getBoundingClientRect();v.style.setProperty('--tx',((e.clientX-r.left)/r.width-.5).toFixed(3));v.style.setProperty('--ty',((e.clientY-r.top)/r.height-.5).toFixed(3))});z.addEventListener('pointerleave',()=>{v.style.setProperty('--tx',0);v.style.setProperty('--ty',0)})})};
const ks=$$('.k');$$('.kit').forEach(t=>t.addEventListener('pointermove',e=>$$('.k',t).forEach(k=>{const r=k.getBoundingClientRect();k.style.setProperty('--x',e.clientX-r.left+'px');k.style.setProperty('--y',e.clientY-r.top+'px')}),{passive:true}));const near=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.parentNode.classList.add('seen')),{threshold:.6,rootMargin:'0px 0px -72px'});ks.forEach(k=>near.observe($('svg',k)));
$$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;b.style.setProperty('--x',x+'px');b.style.setProperty('--y',y+'px');})});
const swapText=()=>{const v=$('#gd')?.value,els=()=>$$('.parts>section>*',caso),i=open?els().findIndex(e=>e.getBoundingClientRect().bottom>120):-1,y=i<0?0:els()[i].getBoundingClientRect().top;text();fit();const r=$('#gd');if(r&&v){r.value=v;r.dispatchEvent(new Event('input'))}if(i>=0&&scrollY>innerHeight*.5)jump(scrollY+els()[i].getBoundingClientRect().top-y)};
$('.lang').addEventListener('click',e=>{const l=e.target.closest('a'),n=$$('.lang a').indexOf(l);if(n<0||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();if(n===L)return;L=n;try{localStorage.setItem('lang',L)}catch{}if(WEB){const p=loc()[1];HP=`/${L?'en':'pt'}/`;history.replaceState(null,'',open?url(open,p):HP+location.hash)}if(calm||!document.startViewTransition)swapText();else document.startViewTransition(swapText).finished.catch(()=>{})});L=/^pt/i.test(navigator.language||'pt')?0:1;try{const v=localStorage.getItem('lang');if(v!==null)L=+v}catch{}{const q=new URLSearchParams(location.search).get('lang')||root.dataset.l;if(q)L=/^en/i.test(q)?1:0}
matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',()=>location.reload());

/* movimento */
let t0=0;const step=t=>{sx=calm?.5:mix(sx,mx,k(.06));sy=calm?.5:mix(sy,my,k(.06));where();if(open)spy();else{two();flow()}paint(t);};
let pm=0,last=0,on=1;const wake=()=>{last=performance.now();if(!on&&!calm){on=1;pm=0;requestAnimationFrame(frame)}};['pointermove','pointerdown','scroll','keydown','touchstart','hashchange','popstate','resize','visibilitychange'].forEach(e=>addEventListener(e,wake,{passive:true}));
const frame=ms=>{if(!t0){t0=ms;last=Math.max(last,ms)}dt=Math.min(50,ms-(pm||ms-16.7));intro=calm?1:cl((ms-t0-150)/1500);clk+=Math.min(50,ms-(pm||ms))*cl((last+5000-ms)/1000);pm=ms;step(clk/1000);if(calm)return;if(ms<last+5200)requestAnimationFrame(frame);else on=0};
addEventListener('resize',()=>{size();pillAt();fit();step(clk/1000)});
if(WEB&&location.pathname!=='/')HP=`/${L?'en':'pt'}/`;text();fit();route(true);document.fonts.ready.then(()=>{pillAt();fit()});step(1);requestAnimationFrame(frame);if(calm)addEventListener('scroll',()=>step(1),{passive:true});
setTimeout(()=>{if(!t0){intro=1;li=[...lg];step(1)}},900);
}
