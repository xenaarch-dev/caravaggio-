import markdown, re
hb = open('docs/HANDBOOK.md').read(); st = open('docs/STORY.md').read()
# take premise+characters+chapters from story
st_part = st.split('## World')[0].split('\n',1)[1]
html = markdown.markdown(hb.replace('# CARAVAGGIO Handbook','') + '\n\n# Story so far\n' + st_part, extensions=['tables'])
html = html.replace('<h1>Story so far</h1>', '<h2>Story</h2>')
block = f'<div id="handbook"><div class="in"><button class="x" id="hbClose">CLOSE</button><h1>Handbook</h1>{html}</div></div>'
p = 'public/index.html'; s = open(p).read()
s = re.sub(r'<div id="handbook">.*?</div></div>\n', '', s, flags=re.S)
import hashlib
v = hashlib.md5(open('public/game.js','rb').read()).hexdigest()[:10]  # cache-buster: a browser never runs an old game.js after an update
s = re.sub(r'<script src="game\.js(\?v=[^"]*)?"></script>', lambda m: block + '\n<script src="game.js?v=' + v + '"></script>', s)
open(p, 'w').write(s); print(len(html))
