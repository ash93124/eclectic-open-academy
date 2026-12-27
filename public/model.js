"use strict";
(function(root){
 const model={
  runoff(rainMm,areaM2,greenPct){return rainMm/1000*areaM2*((1-greenPct/100)*0.85+greenPct/100*0.25)},
  budget(budget,alloc,pop){const total=alloc.reduce((a,b)=>a+b,0);return {total,remaining:budget*(100-total)/100,perResident:budget/pop,valid:total<=100}},
  comparisonValid(choice,evidence){return choice==="60% green"&&!!evidence.trim()},
  projectValid(t){return [0,1,2,3].every(i=>t.checks.includes(i))&&model.comparisonValid(t.choice,t.evidence)&&!!t.decision.trim()&&model.budget(t.budget,t.alloc,t.pop).valid&&!!t.presentation.trim()}
 };
 if(typeof module!=="undefined")module.exports=model;else root.AcademyModel=model
})(typeof window!=="undefined"?window:globalThis);
