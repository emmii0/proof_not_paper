"use client";
import {useState} from "react";
import {useRouter} from "next/navigation";
import {Button,Field,INPUT_CLASS} from "./ui";
export default function OpenChallenge(){
 const [url,setUrl]=useState("");const [error,setError]=useState("");const router=useRouter();
 return <form className="space-y-3" onSubmit={e=>{e.preventDefault();try{const u=new URL(url,window.location.origin);if(u.origin!==window.location.origin||!/^\/(c|e)\/[0-9a-f-]{36}\/?$/i.test(u.pathname))throw Error();router.push(u.pathname);}catch{setError("Paste a candidate or employer link from this website.");}}}>
 <Field id="challenge-link" label="Have a challenge link?">{p=><input {...p} className={INPUT_CLASS} value={url} onChange={e=>setUrl(e.target.value)} placeholder="Paste your link" required/>}</Field>
 {error&&<p role="alert" className="text-danger">{error}</p>}<Button variant="secondary" type="submit">Open link</Button></form>;
}
