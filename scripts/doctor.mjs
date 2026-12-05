import {existsSync} from "node:fs";
import {randomUUID,createHash} from "node:crypto";
if(existsSync(".env.local"))process.loadEnvFile(".env.local");
const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SECRET_KEY;
const fail=(s)=>{console.error("FAIL:",s);process.exitCode=1;};
if(Number(process.versions.node.split(".")[0])!==22)fail("Install Node.js 22.");
else console.log("PASS: Node.js",process.version);
if(!url||!key||url.includes("YOUR-PROJECT")||key.includes("REPLACE_ME")){fail("Fill SUPABASE_URL and SUPABASE_SECRET_KEY in .env.local.");process.exit();}
let origin;
try{const u=new URL(url);if(u.protocol!=="https:"||!u.hostname.endsWith(".supabase.co"))throw Error();origin=u.origin;}catch{fail("Use the HTTPS Supabase Project URL, not the dashboard URL.");process.exit();}
if(!key.startsWith("sb_secret_")&&!key.startsWith("eyJ")){fail("Use a server secret key, not a publishable key.");process.exit();}
const headers={apikey:key,"Content-Type":"application/json",Prefer:"return=representation"};
if(key.startsWith("eyJ"))headers.Authorization=`Bearer ${key}`;
async function request(path,method="GET",body){
 const r=await fetch(`${origin}/rest/v1/${path}`,{method,headers,body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(15000)});
 if(!r.ok){let code;try{code=(await r.json()).code;}catch{}throw Error(`HTTP ${r.status}${code?" / "+code:""} on ${path.split("?")[0]}`);}
 return r.status===204?null:r.json();
}
let id=randomUUID(), sid=randomUUID(), created=false;
try{
 for(const t of ["challenges","submissions","reviews"]){await request(`${t}?select=id&limit=1`);console.log("PASS: Read",t);}
 const rubric=[1,2,3].map(i=>({id:`c${i}`,label:`Diagnostic criterion ${i}`}));
 await request("challenges","POST",{id,title:"PNP synthetic diagnostic",industry:"Test",instructions:"Synthetic test only.",expected_output:"Test response",rubric_criteria:rubric,employer_key_hash:createHash("sha256").update(randomUUID()).digest("hex"),status:"published"});
 created=true;console.log("PASS: Challenge write");
 await request("submissions","POST",{id:sid,challenge_id:id,candidate_label:"Diagnostic",response:"Synthetic response."});console.log("PASS: Submission write");
 await request("reviews","POST",{submission_id:sid,criterion_results:Object.fromEntries(rubric.map(r=>[r.id,{result:"meets",comment:"Synthetic"}])),feedback:"Diagnostic"});console.log("PASS: Review write");
 const rows=await request(`reviews?submission_id=eq.${sid}&select=id,feedback`);
 if(rows.length!==1||rows[0].feedback!=="Diagnostic")throw Error("Saved review could not be read");
 console.log("PASS: Saved review persisted");
}catch(e){fail(e.message);}
finally{if(created){try{await request(`challenges?id=eq.${id}`,"DELETE");console.log("PASS: Diagnostic data removed");}catch(e){fail("Cleanup failed; remove only diagnostic challenge "+id+" in Supabase.");}}}
if(!process.exitCode)console.log("Database ready. Test the website workflow next.");
