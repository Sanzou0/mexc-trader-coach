import {createRequire} from "module";const {makeReceipt,verifyReceipt,verifyChain}=createRequire(import.meta.url)("./proof.js");
const a=await makeReceipt({asset:"BTCUSDT",decision:"TAHAN",odds:32,reasons:["news<30m","overtrade"]});
const b=await makeReceipt({asset:"BTCUSDT",decision:"LOLOS",odds:71,reasons:["setup valid"]},a.hash);
console.assert(await verifyReceipt(a),"receipt verify");
console.assert(await verifyChain([a,b]),"chain verify");
const tampered={...a,decision:"LOLOS"};console.assert(!await verifyReceipt(tampered),"tamper detected");
console.log("PASS proof-of-discipline",a.hash.slice(0,16),b.hash.slice(0,16));
