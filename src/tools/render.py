import json, os, sys
from playwright.sync_api import sync_playwright
KIT=os.path.abspath('kit/screens.html'); OUT=os.path.abspath('out')
DEVS={'ios':(393,852,3),'android':(360,800,3)}
only=set(a for a in sys.argv[1:] if not a.startswith('--')); MODES=['gb','ref'] if '--both' in sys.argv else ['ref']
if '--gb' in sys.argv: MODES=['gb']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(); pg.goto(f'file://{KIT}?s=G01&step=0'); screens=pg.evaluate('window.__SCREENS'); pg.close()
    n=0
    for sc in screens:
        if only and sc['id'] not in only: continue
        for dev in (['ios','android'] if sc['size']=='phone' else ['landscape']):
            ctx=b.new_context(viewport={'width':1920,'height':1080},device_scale_factor=1) if dev=='landscape' else b.new_context(viewport={'width':DEVS[dev][0],'height':DEVS[dev][1]},device_scale_factor=DEVS[dev][2])
            page=ctx.new_page()
            for mode in MODES:
                for st in sc['exp']:
                    d='ios' if dev=='landscape' else dev
                    page.goto(f'file://{KIT}?s={sc["id"]}&step={st}&device={d}'+('&gb=1' if mode=='gb' else '')); page.wait_for_timeout(200)
                    os.makedirs(f'{OUT}/{mode}/{dev}',exist_ok=True)
                    suf=f'_{st+1}' if sc['steps']>1 else ''
                    page.screenshot(path=f'{OUT}/{mode}/{dev}/{sc["id"]}{suf}.png'); n+=1
            ctx.close()
print(n)
