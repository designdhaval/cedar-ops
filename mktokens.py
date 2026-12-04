import json, os
C = {
 "bg/canvas":("#f1f3f6","#0a0d14"),"bg/surface":("#ffffff","#11151f"),"bg/raised":("#ffffff","#171c29"),"bg/subtle":("#f7f8fa","#1f2534"),
 "border/default":("#e6e9ef","#1f2534"),"border/strong":("#d3d8e1","#333b4d"),
 "text/primary":("#11151f","#f1f3f6"),"text/secondary":("#4b5468","#8a93a6"),"text/muted":("#8a93a6","#667085"),"text/on-primary":("#ffffff","#0a0d14"),"text/link":("#3d4cf2","#a9b1ff"),
 "action/primary":("#3d4cf2","#7f8bff"),"action/primary-hover":("#2e3ac7","#a9b1ff"),"action/primary-subtle":("#eef0ff","#1c2366"),
 "status/success-fg":("#047857","#34d399"),"status/success-bg":("#dcf7ea","#0b3b2c"),"status/warning-fg":("#b45309","#fbbf24"),"status/warning-bg":("#fef3c7","#422a06"),
 "status/danger-fg":("#dc2626","#f87171"),"status/danger-bg":("#fee2e2","#4a1416"),"status/info-bg":("#d9f8fb","#0b3a44"),
 "chart/primary":("#5867ff","#7f8bff"),"chart/secondary":("#06b6cc","#22d3e6"),"chart/neutral":("#d3d8e1","#333b4d"),"focus/ring":("#5867ff","#7f8bff"),
 "bg/brand":("#0d1240","#0d1240"),"bg/brand-raised":("#161d5c","#161d5c"),"border/brand":("#232c7a","#232c7a"),"text/on-brand":("#ffffff","#ffffff"),"text/on-brand-muted":("#b4b9e3","#8c93c9"),
 "accent/cyan":("#22d3e6","#22d3e6"),"accent/magenta":("#f472d0","#f472d0"),
}
S = {"1":4,"2":8,"3":12,"4":16,"5":20,"6":24,"8":32,"10":40,"12":48}
R = {"sm":4,"md":8,"lg":16,"xl":24,"full":999}
dtcg = {"color":{}, "space":{k:{"$type":"dimension","$value":f"{v}px"} for k,v in S.items()}, "radius":{k:{"$type":"dimension","$value":f"{v}px"} for k,v in R.items()}}
for k,(l,d) in C.items():
    g,n = k.split("/")
    dtcg["color"].setdefault(g,{})[n] = {"$type":"color","$value":l,"$extensions":{"mode":{"dark":d}}}
os.makedirs("tokens",exist_ok=True)
json.dump(dtcg,open("tokens/aerodesk.tokens.json","w"),indent=2)
var = lambda k: "--color-"+k.replace("/","-")
light = "\n".join(f"  {var(k)}: {l};" for k,(l,d) in C.items())
dark = "\n".join(f"  {var(k)}: {d};" for k,(l,d) in C.items() if l!=d)
sp = "\n".join(f"  --space-{k}: {v}px;" for k,v in S.items())
rr = "\n".join(f"  --radius-{k}: {v}px;" for k,v in R.items())
css = f"""/* AeroDesk tokens · generated from tokens/aerodesk.tokens.json (Figma variables). Do not edit by hand. */
:root {{
{light}
{sp}
{rr}
  --font-sans: 'Plus Jakarta Sans', system-ui, sans-serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
}}
[data-theme='dark'] {{
{dark}
}}
"""
open("src/tokens.scss","w").write(css)
print(len(C),"colours")
