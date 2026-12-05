import "server-only";
import { cookies } from "next/headers";
import { getEmployerKeyHash, getPublishedChallenge } from "./db";
import { verifyEmployerKey } from "./employerKey";
import { isUuid } from "./validate";
export function cookieName(id) { return `pnp_employer_${id}`; }
export async function getChallengeForEmployer(id, suppliedKey) {
  if (!isUuid(id)) return null;
  const key = suppliedKey ?? (await cookies()).get(cookieName(id))?.value;
  if (typeof key !== "string" || key.length > 128 || !key) return null;
  const hash = await getEmployerKeyHash(id);
  if (!verifyEmployerKey(key, hash)) return null;
  return getPublishedChallenge(id);
}
export async function getChallengeForCandidate(id) {
  return isUuid(id) ? getPublishedChallenge(id) : null;
}
export async function setEmployerSession(id,key) {
  (await cookies()).set(cookieName(id),key,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:86400});
}
