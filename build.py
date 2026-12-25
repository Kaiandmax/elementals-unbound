import re
import os
d=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(d,'src.html')).read()
# Designed confluence catalogs (cards/catalog_<el>.js) load after the specials, each wrapped so its cards replace that
# confluence's older basics (see catalogBegin in src.html); the Forge (cards/forge.js) then picks from them.
cd=os.path.join(d,'cards')
cats=sorted(f for f in os.listdir(cd) if re.fullmatch(r'catalog_[a-z]+\.js', f))
catparts=['catalogBegin("%s");\n' % f[8:-3] + open(os.path.join(cd,f)).read() + '\ncatalogEnd("%s");' % f[8:-3] for f in cats]
order=['dsl.js','value.js','fire.js','water.js','earth.js','wind.js','lightning.js','fusion.js','forge.js','confluences.js','specials_dual.js','specials_triple.js']
parts=[open(os.path.join(cd,f)).read() for f in order]+catparts+[open(os.path.join(cd,f)).read() for f in ['manifests_more.js','decks.js','decks_conf.js','decks_triple.js','decks_catalog.js','catalog.js','winrates.js']]+['catalogFinish();']
# Version number from git: one count for every merged change to the game, and one each for the card game and the RPG.
import subprocess, json
def _git(*a):
    try: return subprocess.run(['git','-C',d]+list(a), capture_output=True, text=True, check=True).stdout.strip()
    except Exception: return None
TCG_PATHS=['cards','src.html','art.js','cardart']; RPG_PATHS=['rpg','story','music','art3d','artpx']
ver={'v':'dev','tcg':0,'rpg':0,'dirty':False,'date':''}
if _git('rev-parse','--is-shallow-repository')=='false':
    n=lambda ps: int(_git('rev-list','--count','HEAD','--',*ps) or 0)
    ver={'v':'0.%d' % n(TCG_PATHS+RPG_PATHS), 'tcg':n(TCG_PATHS), 'rpg':n(RPG_PATHS), 'dirty':bool(_git('status','--porcelain','--',*(TCG_PATHS+RPG_PATHS)))}
    # Last updated: the date of the newest commit that changed the game (today, for a build with uncommitted changes).
    import datetime
    ver['date'] = datetime.date.today().isoformat() if ver['dirty'] else (_git('log','-1','--format=%cs','--',*(TCG_PATHS+RPG_PATHS)) or '')
    # ...and its exact time (ISO 8601 with offset), which the page shows in the player's own time zone.
    ver['at'] = datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat() if ver['dirty'] else (_git('log','-1','--format=%cI','--',*(TCG_PATHS+RPG_PATHS)) or '')
assert s.count('/*__VERSION__*/{ v:"dev", tcg:0, rpg:0, dirty:false, date:"" }')==1
s=s.replace('/*__VERSION__*/{ v:"dev", tcg:0, rpg:0, dirty:false, date:"" }', json.dumps(ver))
assert s.count('/*__CARDS__*/')==1
s=s.replace('/*__ART__*/', open(os.path.join(d,'art.js')).read())
# RPG layer: engine and maps, then Balance's encounter tables, then Story's words (story/data/*.js override placeholders).
assert s.count('/*__RPG__*/')==1
rpg=[open(os.path.join(d,'rpg',f)).read() for f in ['encounters.js','rosters.js','maps.js','worldgen.js','regions.js','quests.js','book1.js','world.js','story.js','actors.js','explore.js','collection.js','world3d.js','worldpx.js']]
sd=os.path.join(d,'story','data')
if os.path.isdir(sd): rpg+= [open(os.path.join(sd,f)).read() for f in sorted(os.listdir(sd)) if f.endswith('.js')]
s=s.replace('/*__RPG__*/','\n'.join(rpg))
# Music (owner: Music): its own script block before the game script, so tools/mk.sh never pulls it into the headless engine.
import json
md=os.path.join(d,'music')
mus=[open(os.path.join(md,f)).read() for f in ['palette.js','synth.js']+[f for f in json.load(open(os.path.join(md,'tracks','order.json'))) if f not in ('palette.js','synth.js')]+['levels.js','player.js']]
assert s.count('/*__MUSIC__*/')==1 and not any('</script' in m for m in mus)
s=s.replace('/*__MUSIC__*/','\n'.join(mus))
# 3D overworld (owner: Game Dev): the three.js bundle and the CC0 models as base64, in their own script block so
# tools/mk.sh never pulls them into the headless engine.
import base64
ad=os.path.join(d,'art3d')
lib=open(os.path.join(ad,'vendor','three.js')).read()
mods={f[:-4]: base64.b64encode(open(os.path.join(ad,'models',f),'rb').read()).decode() for f in sorted(os.listdir(os.path.join(ad,'models'))) if f.endswith('.glb')}
assert s.count('/*__LIB3D__*/')==1 and '</script' not in lib
pxd=os.path.join(d,'artpx'); pximg={f[:-4]: base64.b64encode(open(os.path.join(pxd,f),'rb').read()).decode() for f in sorted(os.listdir(pxd)) if f.endswith('.png')}
# Card art (owner: Game Dev, art by Retro Diffusion): cardart/<card id>.png, used by cardArt() in art.js where it exists.
cad=os.path.join(d,'cardart'); cardimg={f[:-4]: base64.b64encode(open(os.path.join(cad,f),'rb').read()).decode() for f in sorted(os.listdir(cad)) if f.endswith('.png')} if os.path.isdir(cad) else {}
s=s.replace('/*__LIB3D__*/', lib+'\nvar RPG_MODELS='+json.dumps(mods)+';\nvar RPG_PX_IMG='+json.dumps(pximg)+';\nvar CARD_IMG='+json.dumps(cardimg)+';')
open(os.path.join(d,'index.html'),'w').write(s.replace('/*__CARDS__*/','\n'.join(parts)))
print("built", len(s))
