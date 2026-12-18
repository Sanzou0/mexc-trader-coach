// Proof of Discipline: tamper-evident decision receipts (SHA-256 hash chain)
async function sha256(text){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
function canonical(r){return JSON.stringify({ts:r.ts,asset:r.asset,decision:r.decision,odds:r.odds,reasons:[...r.reasons].sort(),prev:r.prev})}
async function makeReceipt(input,prev="GENESIS"){const r={ts:input.ts||new Date().toISOString(),asset:input.asset,decision:input.decision,odds:input.odds,reasons:input.reasons||[],prev};r.hash=await sha256(canonical(r));return r}
async function verifyReceipt(r){return r.hash===await sha256(canonical(r))}
async function verifyChain(rs){let prev="GENESIS";for(const r of rs){if(r.prev!==prev||!await verifyReceipt(r))return false;prev=r.hash}return true}
if(typeof process!=="undefined"&&process.versions?.node)module.exports={sha256,canonical,makeReceipt,verifyReceipt,verifyChain};
