import {readFile, writeFile, mkdir} from 'node:fs/promises'
import subset from 'subset-font'
import * as icons from 'simple-icons'
import config from './config.json' with { type: 'json' }
import {streaks, languages} from './metrics.mjs'

const relative = path => new URL(path, import.meta.url)
const data = JSON.parse(await readFile(relative('data/github.json'), 'utf8'))
if (data.username !== config.username) throw Error('Profile and data mismatch')
if (process.env.CI && data.preview) throw Error('Refusing to publish local data')
const dir = data.preview ? 'data/preview/' : 'cards/'
await mkdir(relative(dir),{recursive:true})
const font = await readFile(relative('node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2'))
const styles = {
  dark: {
    bg:'#151339', edge:'#3b3765', tile:'#22204c', text:'#fff4d9', muted:'#c0bde4',
    inks:['#ffdc7d','#ff92b8','#65e4e3','#c4a3ff','#8999cb'],
    steps:['#2b2953','#514093','#8457d2','#cf69bc','#ff9d91']
  },
  light: {
    bg:'#f7f5ff', edge:'#ded7f7', tile:'#ebe7fc', text:'#201744', muted:'#5c547a',
    inks:['#955200','#b92564','#006e79','#6139b1','#516899'],
    steps:['#e4def6','#bda7ef','#9066da','#b63d94','#dd415a']
  }
}
const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const square = (x,y,n,c,r=3) => box(x,y,n,n,c,r)
const box = (x,y,w,h,c,r=8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`
const animate = (ms,s,type='pop') => `<g class="${type}" style="animation-delay:${ms}ms">${s}</g>`
const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
const text = (x,y,s,size,c,anchor='start') => `<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${anchor}">${escape(s)}</text>`
const path = (d,c) => `<path d="${d}" stroke="${c}" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
const custom = {
  scrum:'M5 6a9 9 0 0 1 16 6M5 2v5h5M19 18a9 9 0 0 1-16-6m16 10v-5h-5',
  pr:'M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6v8a3 3 0 1 0 0 6 3 3 0 0 0 0-6M18 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6V8q0-3-3-3h-3l3-3m-3 3 3 3',
  excel:'M8 3h13v18H8zM12 9h9m-9 6h9M2 8l8 8m0-8-8 8M15 3v18',
  stories:'M3 4h18v13H9l-5 4v-4H3zM7 9h10m-10 4h6',
  criteria:'M4 5h16v16H4zM9 3h6v4H9zM8 13l3 3 5-6',
  notes:'M5 2h10l4 4v16H5zM9 10h6m-6 4h6m-6 4h4',
  aws:'M7 18h11a4 4 0 1 0 0-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9zM8 14h8m-6-3h4',
  checks:'M2 4h20v15H2zM9 22h6M5 12h3l2-4 3 7 2-4h4'
}
function icon(name,x,y,c) {
  const logo = icons['si'+name[0].toUpperCase()+name.slice(1)]
  if (!logo && !custom[name]) throw Error('Missing icon for '+name)
  const shape = logo ? `<path fill="${c}" d="${logo.path}"/>` : path(custom[name],c)
  return `<g transform="translate(${x} ${y}) scale(2.25)">${shape}</g>`
}

const subsets = new Map()
for (const [theme,p] of Object.entries(styles)) {
  const {text:fg,muted,inks,steps,tile} = p
  const t = (x,y,s,n=28,c=fg,anchor='start')=>text(x,y,s,n,c,anchor)
  async function card(id,w,h,title,body) {
    const chars = [...new Set([...body.matchAll(/<text [^>]+>(.*?)<\/text>/g)]
      .map(m=>m[1].replaceAll('&amp;','&').replaceAll('&gt;','>')).join(''))].sort().join('')
    if (!subsets.has(chars)) {
      subsets.set(chars,(await subset(font,chars,{targetFormat:'woff2'})).toString('base64'))
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
<title>${escape(title)}</title>
<style>
@font-face{font-family:Mono;src:url(data:font/woff2;base64,${subsets.get(chars)}) format('woff2');font-weight:700}
text{font-family:Mono,monospace;font-weight:700;font-variant-ligatures:none}
@media (prefers-reduced-motion:no-preference){
.pop,.flip,.drop,.glow{transform-box:fill-box;transform-origin:center;animation:pop 12s ease-out infinite backwards}
.flip{animation-name:flip}.drop{animation-name:drop}.glow{animation-name:glow}
@keyframes pop{0%,100%{opacity:0;transform:scale(.45)}4%,93%{opacity:1;transform:none}}
@keyframes flip{0%,100%{opacity:0;transform:scaleX(.05)}5%,92%{opacity:1;transform:none}}
@keyframes drop{0%,100%{opacity:0;transform:translateY(-18px)}4%,92%{opacity:1;transform:none}}
@keyframes glow{0%,100%{opacity:0}4%,90%{opacity:1}}
}
</style>
${box(0,0,w,h,p.edge,22)}${box(2,2,w-4,h-4,p.bg,20)}
${body}
</svg>\n`
    await writeFile(relative(dir+id+'-'+theme+'.svg'),svg)
  }
  const heading = (label,c) => square(34,34,20,c)+t(70,56,label,34)
  const intro = config.activity.map(([label,line],i)=>{
    const y=114+i*54, x=i===1||i===2 ? 79 : 44
    return animate(170+i*285,square(x-10,y-19,20,inks[i])+t(115,y,label,28,inks[i])+t(230,y,line,30),'glow')
  }).join('')
  await card('about',1280,316,'About me',heading('About me',inks[0])+
    t(1240,55,'git log --graph',25,muted,'end')+
    path('M44 104v162m0-160 35 52v54l-35 54',muted)+intro)
  for (const [i,[id,label,tools]] of config.groups.entries()) {
    const c=inks[i]
    const items=tools.map(([name,key],j)=>{
      const x = 28+j*145
      return animate(i*115+j*175,box(x,82,132,126,tile,12)+icon(key,x+39,98,c)+
        t(x+66,189,name,name.length>7?22:26,fg,'middle'),'flip')
    }).join('')
    await card(id,630,234,label,heading(label,c)+
      `<path d="M573 56l24-24m-23 0h23v23" stroke="${c}" stroke-width="5" fill="none"/>`+items)
  }

  const metrics = [['Commits',data.commits],['PRs',data.prs],['Issues',data.issues],['Stars',data.stars],['Repos',data.repos]]
  const max = Math.log1p(Math.max(1,...metrics.map(m=>m[1])))
  const towers=metrics.map(([label,value],i)=>{
    const x=83+i*116, n=Math.ceil(Math.log1p(value)*9/max)
    return repeat(n,j=>animate(i*140+j*78,repeat(4,k=>square(x-34+k*18,274-j*18,15,inks[i])),'drop'))+
      t(x,260-n*18,value,31,fg,'middle')+t(x,329,label,24,muted,'middle')
  }).join('')
  await card('stats',630,390,'Public activity',heading('GitHub activity',inks[1])+t(595,54,data.followers+' followers',22,muted,'end')+
    towers+t(315,369,'12 months / stars & repos are totals',23,muted,'middle'))

  let index=0, grid=''
  const legend = languages(data.sizes).map(({name,pct},i)=>{
    for(let k=0;k<pct;k++,index++) {
      grid+=animate(index*13,square(30+index%10*24,94+Math.floor(index/10)*24,20,inks[i]))
    }
    return square(292,106+47*i,17,inks[i])+t(323,122+47*i,name==='Jupyter Notebook'?'Jupyter':name.slice(0,12),25)+
      t(598,122+47*i,pct+'%',25,muted,'end')
  }).join('')
  await card('languages',630,390,'Languages by byte size in non-fork public repositories',heading('Languages',inks[2])+
    grid+(legend || t(35,189,'No language data yet'))+t(315,369,'Code size in public source repos',23,muted,'middle'))

  const {days}=data
  const {best,current,start,end}=streaks(days)
  const total=days.reduce((sum,[,n])=>sum+n,0)
  const offset=new Date(days[0][0]).getUTCDay()
  const columns=Math.ceil((offset+days.length)/7)
  const pitch=860/columns
  const peak=Math.log1p(Math.max(1,...days.map(d=>d[1])))
  const short=date=>new Date(date).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})
  let labels='', cells=''
  days.forEach(([date,count],i)=>{
    const col=Math.floor((i+offset)/7)
    const x=Math.round(34+col*pitch), y=133+((i+offset)%7)*17
    if(date.endsWith('-01') && col<columns-2) labels+=t(x,114,short(date).split(' ')[1],20,muted)
    const level=Math.ceil(Math.log1p(count)*4/peak)
    const active=best && i>=start && i<=end
    cells+=animate(col*16+i%7*27,square(x,y,13,steps[level],2))
    if(active) cells+=animate(1300+Math.round((i-start)*1400/best),square(x,y,13,inks[0],2),'glow')
  })
  const bestRange=best ? short(days[start][0])+' - '+short(days[end][0]) : 'No streak yet'
  await card('streak',1280,318,'Contribution calendar and streaks over the past year',
    heading(total.toLocaleString('en-US')+' contributions',inks[3])+
    t(893,53,days[0][0]+' / '+days.at(-1)[0],23,muted,'end')+labels+cells+
    square(34,275,16,inks[0])+t(65,290,'Longest streak   '+bestRange,23,muted)+
    t(682,290,'Less',20,muted)+repeat(5,i=>square(746+i*19,275,15,steps[i]))+t(848,290,'More',20,muted)+
    box(934,35,2,248,p.edge)+t(978,74,'CURRENT',23,muted)+t(978,131,current+(current===1?' day':' days'),45,inks[2])+
    t(978,208,'LONGEST',23,muted)+t(978,265,best+(best===1?' day':' days'),45,inks[0]))
  await card('footer',1280,110,'git push origin main',t(34,65,'$ git push origin main',28)+
    repeat(19,i=>animate(62*i,square(452+i*21,46,17,inks[Math.floor(i/5)])))+
    animate(1320,t(1246,65,'Everything up-to-date',27,inks[2],'end'),'glow'))

  // Narrow screens get the same content with larger text and stacked totals.
  const mobileIntro = config.activity.map(([label,line],i)=>{
    const y=113+i*101, x=i===1||i===2 ? 60 : 38
    const words = line.split(' ')
    let split = 1
    while (split < words.length && words.slice(0,split+1).join(' ').length <= 28) split++
    return animate(170+i*285,square(x-8,y-18,16,inks[i])+t(86,y,label,24,inks[i])+
      t(165,y,words.slice(0,split).join(' '),26)+t(165,y+35,words.slice(split).join(' '),26),'glow')
  }).join('')
  await card('about-mobile',630,490,'About me',heading('About me',inks[0])+
    t(598,54,'git log --graph',23,muted,'end')+path('M38 103v303m0-303 22 100v101l-22 102',muted)+mobileIntro)
  await card('streak-mobile',630,382,'Past year and contribution streaks',
    heading(total.toLocaleString('en-US')+' contributions',inks[3])+
    t(34,96,days[0][0]+' / '+days.at(-1)[0],24,muted)+
    `<g transform="translate(11 33) scale(.65 .7)">${cells}</g>`+
    t(34,253,'Current streak',24,muted)+t(330,253,'Longest streak',24,muted)+
    t(34,309,current+(current===1?' day':' days'),44,inks[2])+t(330,309,best+(best===1?' day':' days'),44,inks[0])+
    square(333,333,15,inks[0])+t(361,348,bestRange,23,muted))
  await card('footer-mobile',630,136,'git push origin main',t(32,54,'$ git push origin main',29)+
    repeat(14,i=>animate(85*i,square(32+i*18,88,14,inks[Math.floor(i/4)])))+
    animate(1320,t(598,105,'Everything up-to-date',24,inks[2],'end'),'glow'))
}
