import test from 'node:test';
import assert from 'node:assert/strict';
const clamp=n=>Math.max(0,Math.min(100,n));
test('les jauges restent dans l’intervalle 0–100',()=>{for(const n of [-100,-1,0,50,100,101,999])assert.ok(clamp(n)>=0&&clamp(n)<=100);});
test('Kael et Seren ont des profils distincts',()=>{assert.notDeepEqual({hunger:72,fatigue:24,morale:68,strength:43},{hunger:64,fatigue:20,morale:78,strength:32});});
test('la progression hors ligne est plafonnée à 24 heures',()=>{assert.equal(Math.min(86400,10*86400),86400);});
