# monta o site. python3 monta.py = versao da pagina do Claude; PUB=1 = versao para a internet; PUB=1 EN=1 e PUB=1 PT=1 = as mesmas, em /en e /pt, com o idioma fixo (a raiz segue o idioma do navegador); com CASO=unika, a pagina propria de um projeto
import json,os,re,subprocess
# textos fixos de /en/ ja saem em ingles no arquivo (sem depender do codigo); o portugues fica guardado para a troca de idioma
def ingles(h):
    h=re.sub(r'<(\w+)([^<>]*?) data-en="([^"]*)"([^<>]*)>([^<]*)</\1>',lambda m:f'<{m[1]}{m[2]} data-en="{m[3]}" data-pt="{m[5]}"{m[4]}>{m[3]}</{m[1]}>',h)
    for a,b in (('aria-label="Principal"','aria-label="Main"'),('aria-label="Idioma"','aria-label="Language"'),('alt="Julianne sorrindo, de cabelo comprido escuro e blusa azul"','alt="Julianne smiling, with long dark hair and a blue top"')):
        assert h.count(a)==1,a;h=h.replace(a,b)
    return h
r=lambda f:open(os.environ.get('SRC','src')+'/'+f).read()
c,a,d=r('style.css')+r('ds.css'),r('app.js').replace('/*DS*/',r('ds.js'),1),r('dados.js')
if os.environ.get('PUB'):
    lim=lambda t:re.sub(r'^[ \t]*/\*[^*]*\*/[ \t]*\n','',t,flags=re.M)
    c,d=lim(c),lim(d);a=a.replace('/*DADOS*/','@@DADOS@@');a=lim(a).replace('@@DADOS@@','/*DADOS*/')
h=r('index.html').replace('/*CSS*/',c,1).replace('/*JS*/',a.replace('/*DADOS*/',d,1),1)
# nome e resumo de cada projeto tambem ficam no arquivo, no idioma da pagina, para quem le sem rodar o codigo (o codigo troca pelos cartoes)
P=json.loads(subprocess.run(['node','-e',"const I=()=>0,BE='';eval(require('fs').readFileSync(process.argv[1],'utf8').replace('const W=','globalThis.W='));console.log(JSON.stringify(W.map(w=>[w.g,w.n,w.d,w.id,w.sub||['','']])))",os.environ.get('SRC','src')+'/dados.js'],capture_output=True,text=True,check=True).stdout)
E=1 if os.environ.get('EN') else 0
for q,g in (('deck','ux'),('brands','logo')):
    assert h.count(f'<div class="{q}"></div>')==1;h=h.replace(f'<div class="{q}"></div>',f'<div class="{q}">'+''.join(f'<article><h3>{n}{": "+s[E] if s[E] else ""}</h3><p>{t[E]}</p><p><a href="{("/en/" if E else "/pt/")+i+"/" if os.environ.get("PUB") else "#"+i}">{("Read case study" if g=="ux" else "View project") if E else ("Ler estudo de caso" if g=="ux" else "Ver projeto")}</a></p></article>' for k,n,t,i,s in P if k==g)+'</div>')
if os.environ.get('PUB'):
    h=re.sub(r'<meta name="claude:search"[^>]*>\n','',h)
    U='https://juholanda.github.io/'
    T='Julianne Holanda, Senior UX/UI Designer';D='Transformo necessidades de usuários e objetivos de negócio em produtos digitais claros, funcionais e escaláveis, conectando UX, Design Systems e tecnologia.'
    I,Q,A,C='','capa.jpg','Julianne Holanda, Senior UX/UI Designer, ao lado de três celulares com telas dos projetos ÚNIKA e FB Online App','pt_BR'
    if os.environ.get('EN'):
        U+='en/';I,Q,C='../','capa-en.jpg','en_US'
        T='Julianne Holanda, Senior UX/UI Designer';D='I turn user needs and business goals into clear, functional and scalable digital products, connecting UX, Design Systems and technology.';A='Julianne Holanda, Senior UX/UI Designer, next to three phones showing screens from the ÚNIKA and FB Online App projects'
        h=ingles(h).replace('<html lang="pt-BR">','<html lang="en" data-l="en">',1)
        h=re.sub(r'<title>[^<]*</title>',f'<title>{T}</title>',h,count=1);h=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Senior UX/UI Designer. I turn user needs and business goals into clear, functional and scalable digital products, connecting UX, Design Systems and technology.">',h,count=1)
        h=re.sub(r'''(["'])img/''',r'\1../img/',h)
    if os.environ.get('PT'):
        U+='pt/';I='../';h=h.replace('<html lang="pt-BR">','<html lang="pt-BR" data-l="pt">',1);h=re.sub(r'''(["'])img/''',r'\1../img/',h)
    # os dois idiomas sao links de verdade, e data-pub avisa o codigo que o endereco pode acompanhar a troca
    h=h.replace('href="?lang=pt"','href="/pt/"').replace('href="?lang=en"','href="/en/"');h=re.sub(r'<html ','<html data-pub="1" ',h,count=1)
    R='https://juholanda.github.io/';K=os.environ.get('CASO','');V=K+'/' if K else ''
    if K:
        _,N,D,_,S=next(p for p in P if p[3]==K);D=D[E];S=S[E]
        T=((S if S.startswith(N) else f'{N}: {S}') if S else N+(', visual identity' if E else ', identidade visual'))+' | Julianne Holanda'
        if not S:D=('Visual identity by Julianne Holanda. ' if E else 'Identidade visual criada por Julianne Holanda. ')+D+'.'
        U+=V;I='../../';h=h.replace('../img/','../../img/').replace('href="/pt/"',f'href="/pt/{V}"',1).replace('href="/en/"',f'href="/en/{V}"',1)
        h=re.sub(r'<title>[^<]*</title>',lambda _:f'<title>{T}</title>',h,count=1);h=re.sub(r'<meta name="description" content="[^"]*">',lambda _:f'<meta name="description" content="{D}">',h,count=1)
    J=json.dumps({'@context':'https://schema.org','@type':'CreativeWork','url':U,'name':N,'headline':T.split(' | ')[0],'description':D,'inLanguage':'en' if E else 'pt-BR','image':R+Q,'author':{'@type':'Person','name':'Julianne Holanda','url':R}} if K else {'@context':'https://schema.org','@type':'ProfilePage','url':U,'inLanguage':'en' if os.environ.get('EN') else 'pt-BR','mainEntity':{'@type':'Person','name':'Julianne Holanda','jobTitle':'UX/UI Design Specialist','worksFor':{'@type':'Organization','name':'Axians'},'alumniOf':{'@type':'CollegeOrUniversity','name':'Universidade Federal do Ceará'},'knowsAbout':['UX design','UI design','Product design','Design systems','UX research'],'sameAs':['https://www.linkedin.com/in/julianneholanda','https://www.behance.net/julianne_holanda']}},ensure_ascii=False,separators=(',',':'))
    M=f'''<link rel="canonical" href="{U}"><link rel="alternate" hreflang="pt-BR" href="{R}pt/{V}"><link rel="alternate" hreflang="en" href="{R}en/{V}"><link rel="alternate" hreflang="x-default" href="{R+("en/"+V if K else "")}">
<script type="application/ld+json">{J}</script>
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="icon" href="{I}icone.svg" type="image/svg+xml"><link rel="icon" href="{I}icone-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="{I}icone-180.png">
<meta property="og:type" content="{"article" if K else "website"}"><meta property="og:url" content="{U}"><meta property="og:title" content="{T}"><meta property="og:description" content="{D}"><meta property="og:image" content="https://juholanda.github.io/{Q}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{A}"><meta property="og:locale" content="{C}"><meta property="og:site_name" content="Julianne Holanda"><meta name="twitter:card" content="summary_large_image">
</head>'''
    h=h.replace('</head>',M,1)
# o case inteiro tambem fica gravado na pagina dele, para quem le sem rodar o codigo (est/ e feito por estatico.mjs). O codigo troca pelo case montado
K=os.environ.get('CASO','') if os.environ.get('PUB') else ''
if K:
    x=r(f'est/{K}-{"en" if E else "pt"}.html');V='<main id="caso" hidden></main>';assert h.count(V)==1 and h.count('<main id="home">')==1
    h=h.replace(V,'',1).replace('<main id="home">',f'<main id="caso"><div class="estatico">{x}</div></main>\n<main id="home">',1).replace('<meta charset="utf-8">','<meta charset="utf-8"><script>document.documentElement.classList.add("js")</script>',1)
o=os.environ.get('OUT','site/index.html'); open(o,'w').write(h); print(o,len(h))
