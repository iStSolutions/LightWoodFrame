import test from 'node:test';
import assert from 'node:assert/strict';
import {generatePreview,SAMPLE} from './model.mjs';
test('deterministic geometry and unique IDs',()=>{const m=generatePreview(SAMPLE);assert.deepEqual(m,generatePreview(SAMPLE));assert.equal(new Set(m.members.map(x=>x.id)).size,m.members.length);assert.ok(m.members.every(x=>x.status==='NOT CHECKED'&&Math.hypot(...x.to.map((v,i)=>v-x.from[i]))>0));});
test('story selection changes intermediate floor',()=>{assert.ok(generatePreview(SAMPLE).members.some(x=>x.kind==='joist'));assert.ok(!generatePreview({...SAMPLE,stories:1}).members.some(x=>x.kind==='joist'));});
test('invalid input rejected',()=>{for(const p of [{spacing:0},{stories:3},{width:NaN},{depth:1}])assert.throws(()=>generatePreview({...SAMPLE,...p}));});
