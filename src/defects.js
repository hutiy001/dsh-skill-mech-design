export const SEVERITIES=['critical','high','medium','low'];
export function createDefect(d){if(!d?.id||!SEVERITIES.includes(d.severity))throw TypeError('Defect id and severity required');return {...d,status:d.status??'open',consecutiveOpenCount:d.consecutiveOpenCount??0,verificationEvidence:d.verificationEvidence??[]};}
export function closeDefect(d,e){if(!e?.id||e.verified!==true)throw Error('Closure requires verified evidence');return {...d,status:'verified',verificationEvidence:[...d.verificationEvidence,e.id]};}
export function reopenDefect(d,reason){if(!reason)throw Error('Reopen reason required');return {...d,status:'reopened',reopenReason:reason};}
