import { readFileSync, writeFileSync } from "fs";
import { computeSupportZones } from "/home/claude/altbullet-scanner/artifacts/api-server/src/lib/stealth-abneon-detectors.ts";
const START=Date.parse("2026-06-20T00:00:00Z");
const m=new Map<string,any[]>();
for(const l of readFileSync("/home/claude/rc/d.csv","utf8").split("\n")){if(!l)continue;const p=l.split(",");if(!m.has(p[0]))m.set(p[0],[]);m.get(p[0])!.push({time:+p[1],open:+p[2],high:+p[3],low:+p[4],close:+p[5],volume:0});}
const out=["symbol,day,bottom,top,count"];
for(const [s,a] of m){ a.sort((x:any,y:any)=>x.time-y.time);
 for(let i=30;i<=a.length;i++){ const day=i<a.length?a[i].time:a[i-1].time+864e5; if(day<START) continue;
  for(const z of computeSupportZones(a.slice(Math.max(0,i-600),i)) as any[]) out.push([s,day,z.bottom,z.top,z.count].join(","));
 }}
writeFileSync("/home/claude/rc/zones.csv",out.join("\n")); console.log(out.length-1);
