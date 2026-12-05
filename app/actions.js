"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createChallenge, createSubmission, getSubmission, upsertReview } from "@/lib/db";
import { generateEmployerKey, hashEmployerKey } from "@/lib/employerKey";
import { getChallengeForCandidate, getChallengeForEmployer, setEmployerSession, cookieName } from "@/lib/access";
import { isUuid, validateChallenge, validateReview, validateSubmission } from "@/lib/validate";
const FAILED = "We could not confirm this operation. Your work is still here. Check your connection and try again.";
function log(op,e){console.error("[pnp]",op,e?.name || "Error");}
export async function publishChallenge(input) {
  const {value,errors}=validateChallenge(input);
  if(errors.length)return {errors};
  const key=generateEmployerKey();
  let id;
  try{
    ({id}=await createChallenge({...value,employer_key_hash:hashEmployerKey(key)}));
    await setEmployerSession(id,key);
    (await cookies()).set(`pnp_key_${id}`,key,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:`/published/${id}`,maxAge:600});
  }catch(e){log("publish",e);return {formError:FAILED};}
  redirect(`/published/${id}`);
}
export async function unlockEmployer(id,key) {
  try {
    if(typeof key!=="string" || !key || key.length>128)return {formError:"Enter the private access code."};
    const c=await getChallengeForEmployer(id,key);
    if(!c)return {formError:"The access code is incorrect."};
    await setEmployerSession(id,key);
    return {ok:true};
  }catch(e){log("unlock",e);return {formError:FAILED};}
}
export async function lockEmployer(id){
  if(!isUuid(id)) redirect("/");
  (await cookies()).delete(cookieName(id));
  redirect(`/e/${id}`);
}
export async function submitResponse(input) {
  const {value,errors}=validateSubmission(input);
  if(errors.length)return {errors};
  if(!isUuid(input?.id))return {formError:FAILED};
  try{
    const challenge=await getChallengeForCandidate(input?.challengeId);
    if(!challenge)return {formError:"This challenge is no longer accepting answers."};
    await createSubmission({id:input.id,challenge_id:challenge.id,...value});
    revalidatePath(`/e/${challenge.id}`);
    return {ok:true};
  }catch(e){log("submit",e);return {formError:FAILED};}
}
export async function saveReview(input) {
  try{
    const c=await getChallengeForEmployer(input?.challengeId);
    const s=c && isUuid(input?.submissionId)?await getSubmission(c.id,input.submissionId):null;
    if(!s)return {formError:"Employer access is required. Unlock the workspace again."};
    const {value,errors}=validateReview(input,c.rubric_criteria.map(r=>r.id));
    if(errors.length)return {errors};
    const row=await upsertReview({submission_id:s.id,...value});
    revalidatePath(`/e/${c.id}`);
    revalidatePath(`/e/${c.id}/s/${s.id}`);
    return {ok:true,reviewed_at:row.reviewed_at};
  }catch(e){log("review",e);return {formError:FAILED};}
}
