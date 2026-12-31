import {createHash} from 'node:crypto';
function stable(v){if(Array.isArray(v))return v.map(stable);if(v&&typeof v==='object')return Object.fromEntries(Object.keys(v).sort().map(k=>[k,stable(v[k])]));return v;}
export function fingerprint(input){return createHash('sha256').update(JSON.stringify(stable(input))).digest('hex');}
export function freezeBaseline(input,revision='A'){if(!input||typeof input!=='object'||Array.isArray(input))throw TypeError('Design input must be an object');return Object.freeze({revision,fingerprint:fingerprint(input),snapshot:structuredClone(input),frozenAt:new Date().toISOString()});}
export function compareBaseline(base,current){if(!base?.fingerprint)throw TypeError('Valid baseline required');const now=fingerprint(current);return {changed:now!==base.fingerprint,previousFingerprint:base.fingerprint,currentFingerprint:now,staleEvidence:now!==base.fingerprint};}
