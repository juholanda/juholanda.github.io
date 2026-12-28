// grava o texto de cada case (titulos, paragrafos, listas e descricao das imagens) em src/est, para monta.py por dentro da pagina do case
import {open,sl} from './mt/lib.mjs';import fs from 'fs';
fs.mkdirSync('src/est',{recursive:true});const b=await open({port:9700+Math.floor(process.pid%90),nav:false,w:1440,h:900,reduce:true});
const F=`(()=>{const e=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),o=[],tx=n=>{const c=n.cloneNode(true);c.querySelectorAll('[aria-hidden="true"],svg,button,input,.rf .oculto').forEach(x=>x.remove());c.querySelectorAll('li+li').forEach(x=>x.prepend(', '));c.querySelectorAll('b+span,b+p,small+b,b+b,b+ul,b+ol').forEach(x=>{const a=x.previousElementSibling.textContent.trim();x.prepend(/[.:?!]$/.test(a)?' ':': ')});c.querySelectorAll('span+span,p+p,div+div,.rf').forEach(x=>x.prepend(' '));return c.textContent.replace(/\\s+/g,' ').replace(/ ([,.:;])/g,'$1').replace(/::/g,':').trim()};
const BL='H1,H2,H3,H4,H5,H6,P,LI,DT,DD,FIGCAPTION,IMG,UL,OL,DL,TABLE,BLOCKQUOTE';let ul=0;
const put=(t,s)=>{if(s)o.push('<'+t+'>'+e(s)+'</'+t+'>')};
const go=n=>{if(n.nodeType!==1||n.matches('[aria-hidden="true"],svg,button,script,style,.back,.idx,.next,.ds,.mods,dialog'))return;const t=n.tagName;
if(/^H[1-6]$/.test(t)){put(t.toLowerCase(),tx(n));return}
if(t==='IMG'){if(n.alt)put('p','${'${LG}'}'+n.alt+'.');return}
if(t==='DT'){put('p',tx(n)+':');return}
if(['P','DD','FIGCAPTION'].includes(t)||t==='LI'&&!n.querySelector('h3,h4,p,ul,ol,img')){const B=t==='LI'&&n.firstElementChild&&n.firstElementChild.tagName==='B'?tx(n.firstElementChild):'';let s=tx(n);if(B&&s.length>B.length&&s.startsWith(B)){const r=s.slice(B.length).replace(/^[\\s:]+/,'').trim();s=B+(/[.:?!]$/.test(B)?' ':': ')+r}put('p',s);return}
const k=[...n.children];if(!k.length){put('p',tx(n));return}k.forEach(go)};
document.querySelectorAll('#caso>header,#caso>.c').forEach(go);return o.join('\\n')})()`;
let T=0;for(const l of ['pt','en'])for(const id of ['unika','naveg','fbonline','fbapp','designsystems','cientista','advogados']){await b.s('Page.navigate',{url:'about:blank'});await b.s('Page.navigate',{url:`file://${process.cwd()}/site/novo.html?lang=${l}#${id}`});let h='';for(let i=0;i<20;i++){await sl(250);h=await b.ev(F.replace('${LG}',l==='en'?'Image: ':'Imagem: ')).catch(()=>'');if(h&&h.startsWith('<')&&h.includes('<h1>'))break}
const n=h.replace(/<[^>]+>/g,' ').split(/\s+/).length;if(!h.includes('<h1>')||n<60){console.log('ERRO estatico',id,l,n,h.slice(0,200));process.exit(1)}T+=n;fs.writeFileSync(`src/est/${id}-${l}.html`,h)}
console.log('estatico ok',T,'palavras');await b.close();process.exit(0)
