import test from 'node:test';
import assert from 'node:assert/strict';
import {freezeBaseline,compareBaseline} from '../../src/baseline.js';
import {propagateStale,assertNoStaleReleaseArtifacts} from '../../src/dependency-graph.js';
import {createDefect,markDefectFixed,closeDefect,reopenDefect} from '../../src/defects.js';
import {evaluateGate,canRelease} from '../../src/gates.js';
import {transition,shouldStop} from '../../src/workflow.js';

// Fictional actuator fixture: validates workflow controls only; it is not an engineering design or safety certification.
const input={travel_mm:120,axial_load_N:450,supply_V:24,duty_cycle_percent:35,ambient_C:25};
const artifacts=[
 {id:'design-input',status:'current'},
 {id:'force-sizing',dependsOn:['design-input'],status:'current'},
 {id:'motor-selection',dependsOn:['force-sizing'],status:'current'},
 {id:'cad-assembly',dependsOn:['motor-selection'],status:'current'},
 {id:'tolerance-stack',dependsOn:['cad-assembly'],status:'current'},
 {id:'fmea',dependsOn:['cad-assembly','motor-selection'],status:'current'},
 {id:'verification-plan',dependsOn:['fmea','tolerance-stack'],status:'current'},
 {id:'technical-disclosure',dependsOn:['cad-assembly','fmea'],status:'current'}
];
const passingGates=()=>['G1','G2','G3','G4','G5'].map(id=>({id,status:'pass'}));

test('REG-01: a changed travel input invalidates all dependent design evidence',()=>{
 const baseline=freezeBaseline(input,'REG-BASE-A');
 const changed={...input,travel_mm:135};
 assert.equal(compareBaseline(baseline,changed).staleEvidence,true);
 const stale=propagateStale(['design-input'],artifacts);
 assert.equal(assertNoStaleReleaseArtifacts(stale,['force-sizing','motor-selection','cad-assembly','fmea','verification-plan','technical-disclosure']).allowed,false);
 assert.equal(stale.find(x=>x.id==='verification-plan').status,'stale');
 assert.equal(stale.find(x=>x.id==='technical-disclosure').status,'stale');
});

test('REG-02: an unverified high-severity defect blocks release even after a claimed fix',()=>{
 const defect=createDefect({id:'DEF-OVERTRAVEL',severity:'high',description:'Potential overtravel interference'});
 const fixed=markDefectFixed(defect,{description:'Add independent hard stop',changedArtifact:'CAD-REV-C'});
 assert.equal(canRelease(passingGates(),[fixed],true),false);
 const verified=closeDefect(fixed,{id:'EVID-STOP-TEST',verified:true,independent:true,acceptanceCriteria:'Measured stop position remains within frozen limit'});
 assert.equal(canRelease(passingGates(),[verified],true),true);
});

test('REG-03: a regression reopens a previously verified defect and blocks release',()=>{
 const defect=createDefect({id:'DEF-THERMAL',severity:'critical'});
 const fixed=markDefectFixed(defect,{description:'Add thermal cutoff',changedArtifact:'CTRL-REV-B'});
 const verified=closeDefect(fixed,{id:'EVID-THERMAL-1',verified:true,independent:true,acceptanceCriteria:'Cutoff activates at approved threshold'});
 const reopened=reopenDefect(verified,'Regression during endurance retest');
 assert.equal(reopened.status,'reopened');
 assert.equal(canRelease(passingGates(),[reopened],true),false);
});

test('REG-04: missing, duplicate or pending gates fail closed',()=>{
 assert.equal(canRelease(passingGates().slice(0,4),[],true),false);
 assert.equal(canRelease([...passingGates().slice(0,4),{id:'G4',status:'pass'}],[],true),false);
 const gates=passingGates();gates[2]={id:'G3',status:'pending'};
 assert.equal(canRelease(gates,[],true),false);
 assert.equal(evaluateGate({id:'G2',checks:[]}).status,'pending');
});

test('REG-05: stale baseline and stale required artifacts independently prevent release',()=>{
 assert.equal(canRelease(passingGates(),[],false),false);
 const stale=propagateStale(['motor-selection'],artifacts);
 const result=assertNoStaleReleaseArtifacts(stale,['cad-assembly','verification-plan']);
 assert.deepEqual(result,{allowed:false,staleOrMissing:['cad-assembly','verification-plan']});
});

test('REG-06: illegal workflow shortcuts and premature release are rejected',()=>{
 assert.throws(()=>transition('design','released',{gatesPassed:true,baselineCurrent:true,blockingDefects:0}));
 assert.throws(()=>transition('gate_review','released',{gatesPassed:false,baselineCurrent:true,blockingDefects:0}));
 assert.throws(()=>transition('gate_review','released',{gatesPassed:true,baselineCurrent:false,blockingDefects:0}));
 assert.throws(()=>transition('gate_review','released',{gatesPassed:true,baselineCurrent:true,blockingDefects:1}));
 assert.equal(transition('gate_review','released',{gatesPassed:true,baselineCurrent:true,blockingDefects:0}),'released');
});

test('REG-07: repeated unresolved defects and critical risks trigger stop rule',()=>{
 assert.equal(shouldStop({consecutiveOpenRounds:2}),true);
 assert.equal(shouldStop({criticalOpen:true}),true);
 assert.equal(shouldStop({revisionCount:2,maxRevisions:3}),false);
});
