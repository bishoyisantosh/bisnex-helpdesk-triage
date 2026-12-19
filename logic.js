"use strict";
function triage(text,impact,urgency){
const categories=[
["Network & connectivity",["internet","wifi","wi-fi","dns","router","network","vpn","connection"],["Check whether other devices can connect.","Check IP configuration and gateway.","Escalate a widespread outage to network support."]],
["Account & access",["password","login","locked","account","mfa","permission","access"],["Verify identity and approved access.","Check sign-in error and account status.","Escalate access changes to the authorized owner."]],
["Hardware & peripherals",["printer","keyboard","mouse","monitor","hardware","battery","power"],["Check power and cables.","Try a known-good peripheral if appropriate.","Record device details and observed symptoms."]],
["Application support",["erp","software","application","excel","crash","error","install","outlook"],["Record the exact error and version.","Check if the issue reproduces.","Consult the application knowledge base."]],
["Security review",["phishing","malware","ransomware","suspicious","stolen","breach"],["Stop interacting with suspicious content.","Follow your organization's approved incident process.","Escalate to security staff promptly."]]];
const t=text.toLowerCase();const scores=categories.map(([name,keys,steps])=>{const hits=keys.filter(k=>new RegExp("\\b"+k+"\\b","i").test(t));return {name,hits,score:hits.length,steps}}).sort((a,b)=>b.score-a.score);
const security=scores.find(s=>s.name==="Security review"&&s.score);
const best=security||scores[0]; const priority=security||impact==="Whole organization"?"P1 • urgent review":impact==="Multiple people"||urgency==="Work blocked"?"P2 • high":"P3 • normal";
return {queue:best.score?best.name:"General service desk",priority,steps:best.score?best.steps:["Ask for the exact symptom, device and business impact.","Reproduce the issue safely."],scores};
}
if(typeof module!=="undefined"&&module.exports)module.exports={triage};
