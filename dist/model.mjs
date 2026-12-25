// ThermoCity: transparent, deterministic, synthetic experiment. No external API.
export const W=24,H=18,N=W*H;
export function rng(seed){let s=seed>>>0; return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0; return s/4294967296;};}
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const g=(x,y,a,b,s)=>Math.exp(-((x-a)**2+(y-b)**2)/(2*s*s));
export function city(seed=42){
 const r=rng(seed),cells=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const road=x%6===0||y%5===0,park=g(x,y,4,13,3.2)+g(x,y,19,3,2.3),center=g(x,y,15,10,5);
  const green=clamp(.12+.65*park+.08*r(),0,.85);
  const impervious=clamp(.22+.58*center+.13*r()+.15*road-.45*park,0,1);
  const pop=Math.round(10+120*center+100*g(x,y,6,5,3)+30*r());
  const vulnerability=clamp(.18+.65*g(x,y,6,5,3.5)+.15*r(),0,1);
  const type=road?'Street':green>.45?'Park':impervious>.68?'Dense block':'Mixed block';
  const eligible=!road&&((x+y)%3!==0)&&green<.63&&impervious<.91;
  cells.push({id:y*W+x,x,y,green,impervious,pop,vulnerability,type,eligible,base:31+7*impervious-2.8*green+2.4*g(x,y,16,10,4)+.45*(r()-.5)});
 }
 return cells;
}
export const defaultParams={seed:42,budget:18,heat:1,cooling:1.3,radius:1.65,threshold:34,equity:1};
export function prepare(p){
 const cells=city(p.seed), candidates=cells.filter(c=>c.eligible).map(c=>c.id);
 const base=cells.map(c=>c.base+p.heat), weights=cells.map(c=>c.pop*(1+p.equity*c.vulnerability));
 const kernels=new Map(candidates.map(j=>[j,Float64Array.from(cells,c=>{const d2=(c.x-cells[j].x)**2+(c.y-cells[j].y)**2;return d2>9*p.radius*p.radius?0:p.cooling*Math.exp(-d2/(2*p.radius*p.radius));})]));
 return {cells,candidates,base,weights,kernels,p};
}
export function tempAt(ctx,trees){
 const cool=new Float64Array(N); for(const j of trees){const k=ctx.kernels.get(j);if(!k)throw Error('Ineligible site');for(let i=0;i<N;i++)cool[i]+=k[i];}
 return ctx.base.map((t,i)=>t-Math.min(3,cool[i]));
}
const excess=(t,threshold)=>Math.max(0,t-threshold);
export function score(ctx,temps){
 let weighted=0,popBurden=0,pop=0,vulnBurden=0,vulnPop=0,hot=0,mean=0;
 temps.forEach((t,i)=>{const c=ctx.cells[i],e=excess(t,ctx.p.threshold);weighted+=ctx.weights[i]*e;popBurden+=c.pop*e;pop+=c.pop;if(c.vulnerability>=.55){vulnBurden+=c.pop*e;vulnPop+=c.pop;}if(e>0)hot+=c.pop;mean+=t;});
 return {weighted,popBurden,exposure:popBurden/pop,vulnerable:vulnPop?vulnBurden/vulnPop:0,hot,mean:mean/N,pop};
}
export function greedy(ctx,budget){
 const chosen=[],available=new Set(ctx.candidates),cool=new Float64Array(N);
 for(let step=0;step<Math.min(budget,ctx.candidates.length);step++){
  let most=-1,best=-1;
  for(const j of available){const k=ctx.kernels.get(j);let gain=0;for(let i=0;i<N;i++){const before=excess(ctx.base[i]-Math.min(3,cool[i]),ctx.p.threshold);const after=excess(ctx.base[i]-Math.min(3,cool[i]+k[i]),ctx.p.threshold);gain+=ctx.weights[i]*(before-after);}if(gain>most+1e-9){most=gain;best=j;}}
  if(best<0)break;chosen.push(best);available.delete(best);
  const k=ctx.kernels.get(best);for(let i=0;i<N;i++)cool[i]+=k[i];
 }return chosen;
}
export function uniform(ctx,budget){
 const chosen=[],remaining=new Set(ctx.candidates),dist=(a,b)=>(ctx.cells[a].x-ctx.cells[b].x)**2+(ctx.cells[a].y-ctx.cells[b].y)**2;
 for(let i=0;i<Math.min(budget,ctx.candidates.length);i++){let best=-1,bestD=-Infinity;for(const c of remaining){const d=chosen.length?Math.min(...chosen.map(j=>dist(c,j))):-((ctx.cells[c].x-(W-1)/2)**2+(ctx.cells[c].y-(H-1)/2)**2);if(d>bestD){bestD=d;best=c;}}chosen.push(best);remaining.delete(best);}
 return chosen;
}
export function random(ctx,budget,seed){const a=ctx.candidates.slice(),r=rng(seed);for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,budget);}
export function experiment(p,runs=40){
 const ctx=prepare(p),baseline=score(ctx,ctx.base),opt=greedy(ctx,p.budget),uni=uniform(ctx,p.budget),representative=random(ctx,p.budget,p.seed+1000);
 const evaluate=(trees)=>{const temps=tempAt(ctx,trees),metrics=score(ctx,temps);return {trees,temps,metrics,reduction:baseline.weighted?100*(baseline.weighted-metrics.weighted)/baseline.weighted:0};};
 const trials=Array.from({length:runs},(_,i)=>evaluate(random(ctx,p.budget,p.seed+1000+i)).reduction);
 const avg=trials.reduce((s,x)=>s+x,0)/runs;
 return {ctx,baseline,opt:evaluate(opt),uni:evaluate(uni),random:evaluate(representative),trials,randomMean:avg,randomSD:Math.sqrt(trials.reduce((s,x)=>s+(x-avg)**2,0)/runs),randomMin:Math.min(...trials),randomMax:Math.max(...trials)};
}
