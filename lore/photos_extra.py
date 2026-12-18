# Extra photos linked from Wikimedia Commons. File names copied verbatim from Commons search results.
import urllib.parse,os
_here=os.path.dirname(os.path.abspath(__file__))
PICS={}
for line in open(os.path.join(_here,'photos_raw.txt'),encoding='utf-8'):
    if not line.strip(): continue
    code,f,cap=line.rstrip('\n').split('|')
    name=f[len('File:'):]
    url='https://commons.wikimedia.org/wiki/Special:FilePath/'+urllib.parse.quote(name,safe="_-.,()'!")+'?width=1024'
    PICS.setdefault(code,[]).append([url,cap,'Wikimedia Commons'])
