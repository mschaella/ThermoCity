import assert from 'node:assert/strict';
import {experiment,defaultParams,prepare,tempAt,greedy} from './dist/model.mjs';
const a=experiment(defaultParams);
const zero=experiment({...defaultParams,budget:0});
assert.equal(zero.opt.reduction,0);
for(const method of ['opt','uni','random']){
 const q=a[method]; assert.equal(q.trees.length,defaultParams.budget);
 assert.equal(new Set(q.trees).size,q.trees.length);
 assert.ok(q.trees.every(j=>a.ctx.candidates.includes(j)));
 assert.ok(q.temps.every((t,i)=>t<=a.ctx.base[i]+1e-9&&a.ctx.base[i]-t<=3+1e-9));
}
assert.deepEqual(greedy(a.ctx,defaultParams.budget),a.opt.trees);
assert.deepEqual(experiment(defaultParams).trials,a.trials);
const b=experiment({...defaultParams,budget:defaultParams.budget+1});
assert.ok(b.opt.metrics.weighted<=a.opt.metrics.weighted+1e-8);
for(const seed of [1,123,999999]){const t=experiment({...defaultParams,seed,budget:45});assert.equal(t.opt.trees.length,45);}
console.log(JSON.stringify({tests:'passed',scenario:defaultParams,baseline:a.baseline,optimized:{reduction:a.opt.reduction,metrics:a.opt.metrics},uniform:a.uni.reduction,randomMean:a.randomMean,randomSD:a.randomSD,range:[a.randomMin,a.randomMax]},null,2));
