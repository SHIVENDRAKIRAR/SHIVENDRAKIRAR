// Regenerate both profile graphics using only publicly visible GitHub data.
// node scripts/activity.mjs output-dir [directory containing calendar.html and repos.json]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const [, , dest = 'generated', snapshot] = process.argv;
const owner = 'SHIVENDRAKIRAR';
const read = name => readFileSync(join(snapshot, name), 'utf8').replace(/^\uFEFF/, '');
async function get(url) {
  const response = await fetch(url, { headers: { 'User-Agent': 'ShivendraProfile' }, signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(url + ' returned ' + response.status);
  return response;
}
async function repositories() {
  if (snapshot) return JSON.parse(read('repos.json'));
  const result = [];
  for (let page = 1; ; page++) {
    const part = await (await get('https://api.github.com/users/' + owner + '/repos?type=owner&per_page=100&page=' + page)).json();
    result.push(...part);
    if (part.length < 100) return result;
  }
}
const [html, repos] = await Promise.all([
  snapshot ? read('calendar.html') : get('https://github.com/users/' + owner + '/contributions').then(r => r.text()),
  repositories()
]);
const attr = (s, key) => s.match(new RegExp('\\b' + key + '="([^"]+)"'))?.[1];
const tips = new Map();
for (const [tag, label] of html.matchAll(/<tool-tip\b[^>]*>\s*(No|[\d,]+) contributions? on [^<]+<\/tool-tip>/gi)) {
  tips.set(attr(tag,'for'), label === 'No' ? 0 : Number(label.replaceAll(',', '')));
}
const days = Array.from(html.matchAll(/<td\b[^>]*data-date="(\d{4}-\d\d-\d\d)"[^>]*>/g), ([tag,date]) => ({
  date, count: tips.get(attr(tag,'id')), level: Number(attr(tag,'data-level'))
})).sort((a,b) => a.date.localeCompare(b.date));
// Preserve the last good artwork if GitHub changes its calendar markup.
assert(days.length >= 365 && days.length <= 378 && repos.length > 0);
assert.equal(new Date(days[0].date).getUTCDay(), 0);
let total = 0, active = 0, run = 0, best = 0;
for (const [i, day] of days.entries()) {
  assert(Number.isInteger(day.count) && day.count >= 0 && day.level >= 0 && day.level <= 4);
  assert.equal(Boolean(day.level), Boolean(day.count));
  assert.equal(Date.parse(day.date) - Date.parse(days[0].date), i * 86400000);
  day.x = Math.floor(i/7);
  day.y = i%7;
  total += day.count;
  if (day.count) active++;
  run = day.count ? run + 1 : 0;
  best = Math.max(run,best);
}
const own = repos.filter(r => !r.fork && !r.private);
const stars = own.reduce((n,r) => n + r.stargazers_count,0);
console.log({first:days[0].date, last:days.at(-1).date, total,active,best,publicRepos:repos.length,stars});

const ice='#f6f7ff', mint='#73ffdd', lilac='#c1aaff', peach='#ffbc95', muted='#bfc8ef';
const rect=(x,y,w,h,fill,rx=0,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const text=(x,y,s,size,c=ice,anchor='start',extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${anchor}" ${extra}>${s}</text>`;
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const star=(x,y,c,s)=>`<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="M-1 -5h2v4h4v2h-4v4h-2v-4h-4v-2h4Z"/>`;
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function graphic(file,h,title,content,style='') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="${h}" viewBox="0 0 1080 ${h}" role="img">
<title>${escape(title)}</title>
<defs>
 <linearGradient id="night" x2="1" y2=".45"><stop stop-color="#080f29"/><stop offset=".57" stop-color="#171842"/><stop offset="1" stop-color="#251e54"/></linearGradient>
 <radialGradient id="aurora"><stop stop-color="#45e9e5" stop-opacity=".27"/><stop offset="1" stop-color="#57d9ed" stop-opacity="0"/></radialGradient>
 <clipPath id="card">${rect(0,0,1080,h,'white',20)}</clipPath>
 <style>text{font-family:Consolas,'Liberation Mono',monospace;font-weight:700}${style}</style>
</defs>
<g clip-path="url(#card)">
${rect(0,0,1080,h,'url(#night)')}${rect(525,-163,700,295,'url(#aurora)')}
${many(72,i=>rect((i*193+15)%1080,(i*i*19+6)%61,1+i%2,1+i%2,'#9999d8'))}
${star(1023,33,mint,1.3)}${star(969,21,lilac,.75)}${star(1060,53,ice,.68)}
${content}
</g></svg>\n`;
  mkdirSync(dest,{recursive:true});
  writeFileSync(join(dest,file+'.svg'),svg);
}

const metrics = [[total,'Contributions',mint],[active,'Active days',lilac],[best+'d','Best streak',peach],[repos.length,'Public repos','#9bd9ff'],[stars,'Stars earned','#ffdc99']];
const langs = new Map();
for(const r of own) if(r.language) langs.set(r.language,(langs.get(r.language)||0)+1);
const ranked=[...langs].sort((a,b)=>b[1]-a[1] || a[0].localeCompare(b[0]));
if (ranked.length>4) ranked.push(['Other',ranked.splice(3).reduce((n,r)=>n+r[1],0)]);
const sum=ranked.reduce((n,row)=>n+row[1],0);
let left=36;
const stamp=days.at(-1).date;
graphic('stats',337,'Public GitHub stats through '+stamp+'. '+metrics.map(([v,label])=>v+' '+label).join(', '),
 text(35,49,'>_ GITHUB STATS',25,mint,'start','letter-spacing="2"')+
 text(931,47,'THROUGH '+stamp,20,muted,'end')+
 metrics.map(([value,label,c],i)=>{
   const x=112+214*i;
   return (i?rect(x-107,87,1,87,'#404776'):'')+
     text(x,128,value,53,c,'middle','font-family="Arial,sans-serif"')+text(x,169,label,21,ice,'middle');
 }).join('')+
 text(36,226,'PRIMARY LANGUAGE BY REPOSITORY',18,muted,'start','letter-spacing="1.4"')+
 ranked.map(([label,count],i)=>{
   const width=1008*count/sum, c=[mint,lilac,peach,'#80baff'][i];
   const x=left;left+=width;
   const pos=Math.round(36+1008*i/ranked.length);
   return rect(x.toFixed(1),245,(width-4).toFixed(1),14,c,4)+rect(pos,288,14,14,c,3)+
     text(pos+25,303,escape(label.slice(0,13))+' · '+count,21,ice);
 }).join(''));

// Sweep runs of adjacent active weeks in alternating directions. Turn on empty weeks.
const cols=days.at(-1).x+1, step=19, origin=Math.round((1080-cols*step)/2);
const px=x=>origin+x*step, py=y=>83+y*step;
const path=[];
let row=3;
const visit=(x,y)=>path.push([x,y]);
const eat=new Map();
const occupied=new Set(days.filter(d=>d.count).map(d=>d.x));
for(let col=-10;col<cols+12;){
  if(!occupied.has(col)){ visit(col++,row); continue; }
  let end=col;
  while(occupied.has(end+1)) end++;
  const rows=days.filter(d=>d.x>=col && d.x<=end && d.count).map(d=>d.y);
  const low=Math.min(...rows),high=Math.max(...rows);
  const first=Math.abs(row-low)<=Math.abs(row-high)?low:high;
  while(row!==first) visit(col-1,row+=Math.sign(first-row));
  for(;col<=end;col++){
    visit(col,row);
    const target=row===low?high:low;
    while(row!==target) visit(col,row+=Math.sign(target-row));
  }
}
path.forEach(([x,y],i)=>{if(!eat.has(x+','+y)) eat.set(x+','+y,i)});
assert.equal(path.length,eat.size);
for(let i=1;i<path.length;i++) assert.equal(Math.abs(path[i][0]-path[i-1][0])+Math.abs(path[i][1]-path[i-1][1]),1);
const frames=path.length+20, duration=(frames*.117).toFixed(3);
const pct=i=>(100*i/frames).toFixed(3)+'%';
const colors=['#283259','#465aaa','#8275e1','#bf99ff',mint];
let style='@media (prefers-reduced-motion:no-preference){\n@keyframes travel{'+path.map(([x,y],i)=>pct(i)+'{transform:translate('+px(x)+'px,'+py(y)+'px)}').join('')+
 '100%{transform:translate(1400px,140px)}}\n.scale{animation:travel '+duration+'s linear infinite}\n';
let grid='',months='';
let lastLabel=-90;
for(const day of days){
  const x=px(day.x),y=py(day.y);
  if(day.date.endsWith('-01') && day.x-lastLabel>=3 && day.x<cols-1) {
    lastLabel=day.x;
    months+=text(x,65,new Date(day.date).toLocaleString('en-US',{month:'short',timeZone:'UTC'}),17,muted);
  }
  grid+=rect(x,y,15,15,colors[0],3);
  if(day.count){
    const t=eat.get(day.x+','+day.y);
    assert(Number.isInteger(t));
    style+=`@keyframes e${t}{0%,${pct(t)}{opacity:1}${pct(t+1)},${pct(frames-12)}{opacity:0}100%{opacity:1}}.d${t}{animation:e${t} ${duration}s -2.34s linear infinite}\n`;
    grid+=rect(x,y,15,15,colors[day.level],3,'class="d'+t+'"');
  }
}
style+='}';
const scales=['#effff6','#79ffe0','#64e7db','#62c8ea','#81abff','#9788ff','#ad88ec','#bc96ec','#8f71d9'];
const snake=many(scales.length,i=>{
 const j=scales.length-1-i;
 const size=19-Math.floor(j*.95),offset=(15-size)/2;
 return `<g class="scale" style="animation-delay:${(j*.117-2.34).toFixed(3)}s" transform="translate(${px(9-j)} ${py(3)})">`+
 rect(offset,offset,size,size,scales[j],4)+
 (j?'':rect(8,1,4,4,'#111934',1)+rect(8,10,4,4,'#111934',1))+'</g>';
});
const peaks=(color,base,amp,shift)=>{
 let p='M0 320';
 for (let x=0;x<=1080;x+=6) p+='V'+Math.round(base+amp*(Math.sin(x/61+shift)+.42*Math.sin(x/22))+4*Math.sin(x))+'h6';
 return '<path d="'+p+'V325Z" fill="'+color+'"/>';
};
graphic('snake',310,'Contribution snake • '+days[0].date+' to '+stamp+' • '+total+' contributions',
 months+grid+peaks('#45357d',270,20,3)+peaks('#25215b',281,20,1)+peaks('#0b1231',294,15,4)+
 many(21,i=>{const x=(i*131+31)%1080, h=15+(i*13)%42;return `<path transform="translate(${x} 312) scale(1 ${(h/50).toFixed(2)})" fill="#0b1231" d="M0 -50l6 19h-3l6 14H6l6 15H-12l6 -15h-3l6 -14h-3Z"/>`})+
 snake,style);
