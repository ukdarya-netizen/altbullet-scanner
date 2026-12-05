import { readFileSync, writeFileSync } from "fs";
import { computeSupportZones } from "/home/claude/altbullet-scanner/artifacts/api-server/src/lib/stealth-abneon-detectors.ts";
const D=864e5, START=Date.parse("2026-07-01T00:00:00Z"), END=Date.parse("2026-12-05T00:00:00Z");
const m=new Map<string,any[]>();
for(const l of readFileSync("/home/claude/stl2/d1.csv","utf8").split("\n")){ if(!l)continue; const p=l.split(","); const c={time:+p[2],open:+p[3],high:+p[4],low:+p[5],close:+p[6],volume:+p[7]}; if(!m.has(p[0]))m.set(p[0],[]); m.get(p[0])!.push(c);}
const out=["symbol,day,bottom,top,count"];
for(const [s,a0] of m){ if(s==="BTC-USDT"||s.startsWith("NC"))continue;
  const a=a0.sort((x,y)=>x.time-y.time).filter((c,i,arr)=>i===0||c.time!==arr[i-1].time);
  for(let day=START; day<END; day+=D){
    const zd=a.filter(c=>c.time+D<=day).slice(-702); if(zd.length<60) continue;
    for(const z of computeSupportZones(zd as any)) out.push([s,day,z.bottom,z.top,z.count].join(","));
  }
}
writeFileSync("zones_daily.csv",out.join("\n")); console.log(out.length);
