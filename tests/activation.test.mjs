import {readFile} from "node:fs/promises";
import assert from "node:assert/strict";
const html=await readFile(new URL("../index.html",import.meta.url),"utf8");
let script=html.match(/<script>([\s\S]*)<\/script>/)[1];
new Function(script);
script=script.slice(script.indexOf("try {")+5,script.lastIndexOf('render();loadBundledCatalog();if("serviceWorker"'));
const checks=`
paint=()=>{};renderActivation=()=>{};render=()=>{};requestWake=()=>{};releaseWake=()=>{};let pulses=0,ends=0;pulse=(end=false)=>end?ends++:pulses++;let checks=[];
function check(ok,msg){if(!ok)throw Error(msg);checks.push(msg)}
function drive(t){let start=clock.now;while(clock.now-start<t&&["running","closing","preparing"].includes(phase)){clock.now+=10;tick(clock.now)}}
for(let speed of [.5,1,1.5,2,3,5]){data.history=[];queue=[data.codes[0].id];idx=0;reset();prefs.speed=speed;prefs.manual=false;prefs.prep=0;prefs.autoNext=false;pulses=0;ends=0;play();drive(45*prefs.base*1000/speed+3300);check(count===45&&phase==="completed"&&pulses===45&&ends===1&&data.history.length===1,"45 ticks + closing @ "+speed+"x")}
reset();data.history=[];prefs.speed=1;play();drive(5000);pause();let hold=count;clock.now+=20000;tick(clock.now);check(count===hold&&phase==="paused","paused clock does not count");play();prefs.speed=5;drive(25000);check(count===45&&phase==="completed","resume and speed change");
reset();prefs.manual=true;play();for(let i=0;i<45;i++)step();check(count===45&&phase==="closing","manual 45");drive(2990);check(phase==="closing","closure before 3s");drive(20);check(phase==="completed","closure completes at 3s");
reset();prefs.manual=false;prefs.speed=5;prefs.autoNext=true;queue=[data.codes[0].id,data.codes[1].id];idx=0;play();drive(44000);check(idx===1&&phase==="completed"&&count===45,"auto queue two codes");
reset();prefs.autoNext=false;play();drive(1000);cancel();check(phase==="idle"&&count===0&&data.history.at(0).status==="cancelled","cancel records interruption");return checks;
`;
const clock={now:0};const node={value:"",addEventListener(){},classList:{remove(){},add(){}},dataset:{},content:""};const doc={documentElement:{dataset:{}},querySelector(){return node},addEventListener(){},hidden:false,visibilityState:"visible"};
const args={document:doc,window:{addEventListener(){}},navigator:{},localStorage:{getItem(){return null},setItem(){}},matchMedia:()=>({matches:true,addEventListener(){}}),setInterval:()=>0,setTimeout:()=>0,clearTimeout:()=>{},requestAnimationFrame:()=>1,cancelAnimationFrame:()=>{},performance:{now:()=>clock.now},clock,confirm:()=>true};
const results=new Function(...Object.keys(args),script+checks)(...Object.values(args));assert.equal(results.length,13);for(const result of results)console.log("PASS",result);console.log("13/13 engine tests passed (simulated clock and audio events; not browser QA).");
