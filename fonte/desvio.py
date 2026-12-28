# pagina de desvio: o endereco antigo do Seja Lux (retirado em 28/12/2026) leva para a lista de marcas
import os
for l,t,x in (('pt','Identidades visuais','Este projeto saiu do portfólio. Ver as identidades visuais'),('en','Visual identities','This project is no longer in the portfolio. See the visual identities')):
    d=f'site/{l}/sejalux';os.makedirs(d,exist_ok=True)
    open(d+'/index.html','w').write(f'<!doctype html><html lang="{"pt-BR" if l=="pt" else "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>{t} | Julianne Holanda</title><meta name="robots" content="noindex"><link rel="canonical" href="https://juholanda.github.io/{l}/"><meta http-equiv="refresh" content="0;url=/{l}/#marcas"></head><body style="background:#030304;color:#fff;font:18px system-ui;padding:40px"><a style="color:#fff" href="/{l}/#marcas">{x}</a></body></html>')
