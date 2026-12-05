"use client";
import {useState,useTransition} from "react";
import {useRouter} from "next/navigation";
import {unlockEmployer} from "@/app/actions";
import {Button,Field,INPUT_CLASS,Alert} from "./ui";
export default function EmployerUnlock({challengeId}){
 const [code,setCode]=useState("");const [error,setError]=useState("");const [pending,start]=useTransition();const router=useRouter();
 return <form className="max-w-xl space-y-5" onSubmit={e=>{e.preventDefault();setError("");start(async()=>{try{const r=await unlockEmployer(challengeId,code.trim());if(r.ok){setCode("");router.refresh();}else setError(r.formError);}catch{setError("Unable to connect. Try again.");}});}}>
 <h1 className="text-2xl font-bold">Unlock employer workspace</h1><p>Enter the private access code supplied when the challenge was published. Candidate links never grant access to submitted work.</p>
 <Field id="access-code" label="Private access code">{p=><input {...p} type="password" className={INPUT_CLASS} autoComplete="off" required maxLength={128} value={code} onChange={e=>setCode(e.target.value)}/>}</Field>
 {error&&<Alert tone="error" role="alert">{error}</Alert>}<Button type="submit" disabled={pending}>{pending?"Checking…":"Unlock workspace"}</Button>
 </form>;
}
