# mapa do site para os buscadores: inicio e projetos, nos dois idiomas
import datetime
R='https://juholanda.github.io/';hoje=datetime.date.today().isoformat();o=[]
def bloco(u,pt,en,x):o.append(f"""  <url>
    <loc>{u}</loc>
    <lastmod>{hoje}</lastmod>
    <xhtml:link rel="alternate" hreflang="pt-BR" href="{pt}"/>
    <xhtml:link rel="alternate" hreflang="en" href="{en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="{x}"/>
  </url>""")
for u in (R,R+'pt/',R+'en/'):bloco(u,R+'pt/',R+'en/',R)
for k in 'unika naveg fbonline fbapp designsystems cientista advogados'.split():
    p,e=f'{R}pt/{k}/',f'{R}en/{k}/'
    for u in (p,e):bloco(u,p,e,e)
open('site/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+'\n'.join(o)+'\n</urlset>\n')
