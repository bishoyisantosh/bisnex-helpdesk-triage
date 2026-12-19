const {triage}=require("./logic.js");
const assert=require("node:assert/strict");
let count=0;const check=(x)=>{assert.ok(x);count++;};
check(triage("DNS and wifi", "One person","Normal").queue==="Network & connectivity");check(triage("phishing email","One person","Normal").priority.startsWith("P1"));check(triage("unknown","One person","Normal").queue==="General service desk");
console.log("Passed "+count+" assertions.");
