import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs'
let f=R('/input')[0],r=F('/input/'+f,'utf8').split('\n')
r.at(-1)||r.pop()
r=r.map(x=>[(x.split('\t')[1]||'').replace(/\d+/g,m=>{let t=m.replace(/^0+/,'');return'1'.repeat(t.length)+'0'+t}),x]).sort((a,b)=>(a[0]>b[0])-(a[0]<b[0])).map(x=>x[1])
W('/output/'+f.slice(0,-2)+'out',r.length?r.join('\n')+'\n':'')
