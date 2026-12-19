"""Generate a standalone, handbook readable without JavaScript. Requires Pandoc 3."""
from pathlib import Path
import subprocess,html,re
chapters=[
 ('launch','Public beta and domain move','docs/LAUNCH.md'),
 ('guide','Family guide','docs/GUIDE.md'),
 ('practice','Communication in practice','docs/PRACTICE.md'),
 ('help','Troubleshooting','docs/SUPPORT.md'),
 ('story','The Pebble story','docs/STORY.md'),
 ('history','Six versions','docs/HISTORY.md'),
 ('product','Product and research','docs/PRODUCT.md'),
 ('access','Accessibility','ACCESSIBILITY.md'),
 ('privacy','Privacy','PRIVACY.md'),
 ('system','System engineering','docs/ENGINEERING.md'),
 ('operations','Maintainer guide','docs/OPERATIONS.md'),
 ('release','Release review','docs/RELEASE.md'),
 ('security','Security','SECURITY.md'),
 ('contribute','Contributing','CONTRIBUTING.md'),
 ('changes','Release notes','CHANGELOG.md'),
 ('credit','Creator and licence','NOTICE')]
repo='https://github.com/ardhin23/pebble'
def render(slug,title,file):
 text=Path(file).read_text()
 if file=='NOTICE':text='# Creator and licence\n\n'+text+'\n\n[Licence text]('+repo+'/blob/main/LICENSE) · [Third-party notices]('+repo+'/tree/main/licenses)'
 text=re.sub(r'~~~mermaid.*?~~~','**Turn sequence**\n\n- Choose a card to display a message, or join several cards.\n- Partner mode offers one option at a time. Next or the timer changes the option. Only Select commits it. Leaving the turn preserves the previous message.\n- Speak requests permission. If speech fails, the visual message remains. Clear returns to the empty display.\n\n[See the state diagram]('+repo+'/blob/main/docs/ENGINEERING.md)',text,flags=re.S)
 body=subprocess.check_output(['pandoc','-f','gfm','-t','html5','--shift-heading-level-by=1','--id-prefix='+slug+'-','--wrap=none'],input=text,text=True)
 body=re.sub('<h2[^>]*>','<h2>',body,count=1)
 body=body.replace('<table>', '<div class="scroll" role="region" aria-label="'+title+' table" tabindex="0"><table>').replace('</table>','</table></div>')
 return f'<article id="{slug}"><a class="back" href="#index">↑ Index</a>{body}</article>'
nav=''.join(f'<li><a href="#{slug}">{name}</a></li>' for slug,name,f in chapters)
body=''.join(render(*c) for c in chapters)
page="""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Free AAC board handbook for families and educators | Pebble Says</title>
<meta name="description" content="Use Pebble picture cards, the body map, speech, drawing and Partner mode. Learn how to personalise your free AAC board and practise communication offline.">
<meta name="referrer" content="no-referrer"><link rel="icon" href="/pebble.svg">
<meta property="og:title" content="Pebble Says | AAC family handbook">
<meta property="og:description" content="Practical guidance for communication partners, families and educators.">
<meta property="og:type" content="article"><meta property="og:url" content="https://pebblesays.xyz/handbook.html">
<meta property="og:image" content="https://pebblesays.xyz/pebble-share.png"><meta name="twitter:card" content="summary_large_image">
<script defer src="/information.js"></script><link rel="canonical" href="https://pebblesays.xyz/handbook.html"><script defer src="/canonical.js"></script>
<style>
*{box-sizing:border-box}html{background:#f5f6fc;color:#232941;font:112.5%/1.63 system-ui,sans-serif;scroll-padding-top:1rem}body{max-width:74rem;margin:auto;padding:1.3rem}a{color:#413497;text-underline-offset:4px;overflow-wrap:anywhere}a:hover{color:#172b53}a:focus-visible,[tabindex]:focus-visible{outline:4px solid #147966;outline-offset:3px}header,nav,article{background:white;border:1px solid #d9deed;border-radius:22px;padding:clamp(1rem,3vw,2rem)}header{background:#e1f4ee;border-color:#cbe9df;margin-bottom:1.3rem}header p{max-width:56ch}header a{display:inline-block;padding:.5rem .7rem;background:white;border-radius:10px;margin:.3rem .45rem .1rem 0;font-weight:650}h1,h2,h3{line-height:1.23;letter-spacing:-.025em}h1{font-size:clamp(1.85rem,4.5vw,3.3rem);margin:.45rem 0}h2{margin:0 0 1rem;font-size:1.6rem}h3{margin:1.7rem 0 .6rem;font-size:1.24rem}.eyebrow{color:#195448;font-weight:bold;letter-spacing:.11em;font-size:.8rem}.grid{display:grid;grid-template-columns:minmax(14rem,19rem) minmax(0,1fr);align-items:start;gap:1.25rem}nav{position:sticky;top:1rem;padding:1.15rem;max-height:92vh;overflow:auto;font-size:.92rem}nav ol{padding-left:1.5rem;margin:0}nav li{padding:.27rem}nav a{display:block}article{margin-bottom:1rem;overflow-wrap:anywhere}article:target{border-color:#5749a3}article li{margin:.55rem 0}article ul,article ol{padding-left:1.4rem}.scroll{overflow:auto}table{border-collapse:collapse;width:100%;font-size:.91rem}th,td{vertical-align:top;text-align:left;padding:.7rem;border:1px solid #ced3e4;min-width:8rem}th{background:#eeecff}tr:nth-child(even){background:#f8f9fc}.back{float:right;font-size:.85rem;margin-left:.8rem}pre{white-space:pre-wrap;background:#202641;color:white;padding:1rem;border-radius:12px;font-size:.9rem}.skip{position:absolute;left:-9999px}.skip:focus{position:static}main{min-width:0}@media(max-width:850px){.grid{display:block}body{padding:.6rem}nav{position:static;max-height:none;margin-bottom:1rem}}@media print{nav,header a,.back{display:none}.grid{display:block}article{border:none;break-before:page}td,th{min-width:0}tr{break-inside:avoid}.scroll{overflow:visible}}
#analytics-choice button{padding:.8rem;margin:.4rem;font:inherit;cursor:pointer;border:2px solid #453893;border-radius:.6rem;background:white;color:#453893}</style></head><body><a class="skip" href="#guide">Skip to guide</a>
<header><div class="eyebrow">PEBBLE SAYS &nbsp; / &nbsp; PROJECT HANDBOOK</div><h1>Your message. Your way.</h1>
<p>Start with a conversation, read the story behind the board or explore the engineering decisions behind this public beta.</p>
<a href="/" target="_blank" rel="noopener">Open board</a><a href="#guide">Family guide</a><a href="#story">Why Pebble?</a><a href="https://github.com/ardhin23/pebble/tree/main/docs">GitHub docs</a><a href="/about.html#support">Support Pebble</a></header>
<div class="grid"><nav id="index" aria-label="Chapters"><h2>Chapters</h2><ol>INDEX</ol><p><a href="https://github.com/ardhin23/pebble/blob/main/docs/README.md#historical-documents">Historical archive ↗</a></p></nav><main>BODY</main></div><footer id="analytics-choice" hidden></footer></body></html>""".replace('INDEX',nav).replace('BODY',body)
assert set(re.findall('href="#([^"]+)"',page))<=set(re.findall('id="([^"]+)"',page))
Path('public/handbook.html').write_text(page)
