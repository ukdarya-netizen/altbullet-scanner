import { readFileSync, writeFileSync } from "fs";
import { computeSupportZones } from "/home/claude/altbullet-scanner/artifacts/api-server/src/lib/stealth-abneon-detectors.ts";
const m=new Map<string,any[]>();
for(const l of readFileSync("/home/claude/dz/d.csv","utf8").split("\n")){if(!l)continue;const p=l.split(",");if(!m.has(p[0]))m.set(p[0],[]);m.get(p[0])!.push({time:+p[1],open:+p[2],high:+p[3],low:+p[4],close:+p[5],volume:0,col:p[6]});}
const out=["symbol,t,col,kind,top,bottom,count,close,prevClose,low,high,open"];
for(const [s,a] of m){ a.sort((x:any,y:any)=>x.time-y.time);
 for(let i=60;i<a.length;i++){ const c=a[i]; if(!["W","M","O"].includes(c.col)) continue;
  const zones:any[]=computeSupportZones(a.slice(Math.max(0,i-600),i));
  const pc=a[i-1].close;
  const sup=zones.filter(z=>c.low<=z.top*1.02 && c.close>=z.bottom && c.close<=z.top*1.05).sort((x,y)=>y.top-x.top)[0];
  const brk=zones.filter(z=>pc<=z.top && c.close>z.top).sort((x,y)=>y.top-x.top)[0];
  const row=(k:string,z:any)=>out.push([s,c.time,c.col,k,z?z.top:"",z?z.bottom:"",z?z.count:"",c.close,pc,c.low,c.high,c.open].join(","));
  if(sup) row("sup",sup); if(brk) row("brk",brk); if(!sup&&!brk) row("none",null);
 }}
writeFileSync("/home/claude/dz/ev.csv",out.join("\n")); console.log(out.length-1);
