import json,glob,runpy,sys
P=json.load(open('../dist/places.json'));ids={r[0] for r in P}
L={}
for f in sorted(glob.glob('[a-z][a-z]*.py')):
    if f in('build.py','photos_extra.py','facts_extra.py'):continue
    L.update(runpy.run_path(f)['L'])
import photos_extra
for k,v in photos_extra.PICS.items():
    L[k]['pics']=v
import facts_extra
for k,(para,refs) in facts_extra.FACTS.items():
    L[k]['story']=L[k]['story'].rstrip()+'\n\n'+para
    R=[list(r) for r in L[k].get('refs',[])]
    for t,u in refs:
        hit=[r for r in R if r[1]==u]
        if hit: hit[0][0]=t   # same page already listed: keep the clearer title
        else: R.append([t,u])
    L[k]['refs']=R
bad=[k for k in L if k not in ids];assert not bad,bad
for k,v in L.items():
    assert v['story'].count('\n\n')>=1,k
    for q in v['trivia']: assert len(q)==4 and 0<=q[2]<len(q[1]),(k,q)
json.dump(L,open('../dist/lore.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(L),'places with stories')
