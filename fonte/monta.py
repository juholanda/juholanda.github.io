# monta o site. python3 monta.py = versao da pagina do Claude; PUB=1 = versao para a internet; PUB=1 EN=1 e PUB=1 PT=1 = as mesmas, em /en e /pt, com o idioma fixo (a raiz segue o idioma do navegador)
import json,os,re
r=lambda f:open(os.environ.get('SRC','src')+'/'+f).read()
c,a,d=r('style.css')+r('ds.css'),r('app.js').replace('/*DS*/',r('ds.js'),1),r('dados.js')
if os.environ.get('PUB'):
    lim=lambda t:re.sub(r'^[ \t]*/\*[^*]*\*/[ \t]*\n','',t,flags=re.M)
    c,d=lim(c),lim(d);a=a.replace('/*DADOS*/','@@DADOS@@');a=lim(a).replace('@@DADOS@@','/*DADOS*/')
h=r('index.html').replace('/*CSS*/',c,1).replace('/*JS*/',a.replace('/*DADOS*/',d,1),1)
if os.environ.get('PUB'):
    h=re.sub(r'<meta name="claude:search"[^>]*>\n','',h)
    U='https://juholanda.github.io/'
    T='Julianne Holanda, designer de UX/UI sênior';D='Produtos digitais e design systems. Estudos de caso e trajetória, em português e inglês.'
    I,Q,A,C='','capa.jpg','Nome da Julianne Holanda ao lado de três celulares com telas dos projetos NaVeg e ÚNIKA','pt_BR'
    if os.environ.get('EN'):
        U+='en/';I,Q,C='../','capa-en.jpg','en_US'
        T='Julianne Holanda, Senior UX/UI Designer';D='Digital products and design systems. Case studies and experience.';A='Julianne Holanda’s name next to three phones showing screens from the NaVeg and ÚNIKA projects'
        h=h.replace('<html lang="pt-BR">','<html lang="en" data-l="en">',1)
        h=re.sub(r'<title>[^<]*</title>',f'<title>{T}</title>',h,count=1);h=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Senior UX/UI Designer for digital products and design systems. At Axians Portugal since 2021, working remotely from Brazil. Case studies and experience.">',h,count=1)
        h=re.sub(r'''(["'])img/''',r'\1../img/',h)
    if os.environ.get('PT'):
        U+='pt/';I='../';h=h.replace('<html lang="pt-BR">','<html lang="pt-BR" data-l="pt">',1);h=re.sub(r'''(["'])img/''',r'\1../img/',h)
    # os dois idiomas sao links de verdade, e data-pub avisa o codigo que o endereco pode acompanhar a troca
    h=h.replace('href="?lang=pt"','href="/pt/"').replace('href="?lang=en"','href="/en/"');h=re.sub(r'<html ','<html data-pub="1" ',h,count=1)
    R='https://juholanda.github.io/'
    J=json.dumps({'@context':'https://schema.org','@type':'ProfilePage','url':U,'inLanguage':'en' if os.environ.get('EN') else 'pt-BR','mainEntity':{'@type':'Person','name':'Julianne Holanda','jobTitle':'UX/UI Design Specialist','worksFor':{'@type':'Organization','name':'Axians'},'alumniOf':{'@type':'CollegeOrUniversity','name':'Universidade Federal do Ceará'},'knowsAbout':['UX design','UI design','Product design','Design systems','UX research'],'sameAs':['https://www.linkedin.com/in/julianneholanda','https://www.behance.net/julianne_holanda']}},ensure_ascii=False,separators=(',',':'))
    M=f'''<link rel="canonical" href="{U}"><link rel="alternate" hreflang="pt-BR" href="{R}pt/"><link rel="alternate" hreflang="en" href="{R}en/"><link rel="alternate" hreflang="x-default" href="{R}">
<script type="application/ld+json">{J}</script>
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="icon" href="{I}icone.svg" type="image/svg+xml"><link rel="icon" href="{I}icone-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="{I}icone-180.png">
<meta property="og:type" content="website"><meta property="og:url" content="{U}"><meta property="og:title" content="{T}"><meta property="og:description" content="{D}"><meta property="og:image" content="https://juholanda.github.io/{Q}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{A}"><meta property="og:locale" content="{C}"><meta property="og:site_name" content="Julianne Holanda"><meta name="twitter:card" content="summary_large_image">
</head>'''
    h=h.replace('</head>',M,1)
o=os.environ.get('OUT','site/index.html'); open(o,'w').write(h); print(o,len(h))
