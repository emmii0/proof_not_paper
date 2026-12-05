import {test} from "node:test";
import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
import {validateChallenge,validateReview,validateSubmission,isUuid} from "../lib/validate.js";
import {TEMPLATES,EMPTY_CHALLENGE} from "../lib/templates.js";
import {generateEmployerKey,hashEmployerKey,verifyEmployerKey} from "../lib/employerKey.js";
import * as db from "../lib/mockDb.js";
test("all templates and custom form validation",()=>{
 for(const t of Object.values(TEMPLATES))assert.equal(validateChallenge(t).errors.length,0);
 assert.ok(validateChallenge(EMPTY_CHALLENGE).errors.length>0);
 assert.equal(validateSubmission({response:" "}).errors.length,1);
 assert.equal(validateSubmission({response:"اردو جواب"}).errors.length,0);
});
test("credentials are random and verified by hash",()=>{
 const k=generateEmployerKey();assert.equal(k.length,43);assert.notEqual(k,generateEmployerKey());
 assert.equal(verifyEmployerKey(k,hashEmployerKey(k)),true);
 assert.equal(verifyEmployerKey("wrong",hashEmployerKey(k)),false);
});
test("complete synthetic work flow, duplicate safety, scoped lookup and review",async()=>{
 const key=generateEmployerKey(),v=validateChallenge(TEMPLATES["late-order-reply"]).value;
 const {id}=await db.createChallenge({...v,employer_key_hash:hashEmployerKey(key)});
 const {id:other}=await db.createChallenge({...v,employer_key_hash:hashEmployerKey(generateEmployerKey())});
 assert.ok(isUuid(id));const c=await db.getPublishedChallenge(id);
 assert.equal("employer_key_hash" in c,false);
 assert.equal(verifyEmployerKey(key,await db.getEmployerKeyHash(other)),false);
 const sid=randomUUID(),submission={id:sid,challenge_id:id,candidate_label:"Sample",response:"Sorry for the delay. A full return is available."};
 await db.createSubmission(submission);assert.equal((await db.createSubmission(submission)).duplicate,true);
 await assert.rejects(db.createSubmission({...submission,challenge_id:other}));
 await assert.rejects(db.createSubmission({...submission,response:"Different"}));
 assert.equal(await db.getSubmission(other,sid),null);
 const ids=c.rubric_criteria.map(x=>x.id);
 assert.ok(validateReview({},ids).errors.length);
 const result=validateReview({criterion_results:Object.fromEntries(ids.map(x=>[x,{result:"meets",comment:"Example"}])),feedback:"Clear response"},ids);
 assert.equal(result.errors.length,0);
 await db.upsertReview({submission_id:sid,...result.value});
 assert.equal((await db.getReview(sid)).feedback,"Clear response");
 assert.equal((await db.listSubmissions(id))[0].reviewed,true);
});
