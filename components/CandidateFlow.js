"use client";

import { useRef, useState, useTransition, useEffect } from "react";
import { submitResponse } from "@/app/actions";
import { LIMITS, validateSubmission } from "@/lib/validate";
import ErrorSummary, { byField } from "./ErrorSummary";
import FocusHeading from "./FocusHeading";
import { Alert, Button, ChallengeSlip, Field, INPUT_CLASS } from "./ui";

export default function CandidateFlow({ challenge }) {
  const [step, setStep] = useState("write");
  const submissionId = useRef(null);
  const [reference,setReference]=useState("");
  const [attempted,setAttempted]=useState(false);
  const [label, setLabel] = useState("");
  const [response, setResponse] = useState("");
  const [urdu,setUrdu]=useState(false);
  const [guided,setGuided]=useState(false);
  const [remember,setRemember]=useState(false);
  const [parts,setParts]=useState(["","",""]);
  const draftReady = useRef(false);
  const draftKey=`pnp-draft-${challenge.id}`;
  const tr=(en,ur)=>urdu?ur:en;
  useEffect(()=>{
    let cancelled=false;
    queueMicrotask(()=>{
      if(cancelled)return;
      try{
        const saved=sessionStorage.getItem(draftKey);
        if(saved){
          const d=JSON.parse(saved);
          setResponse(d.response||"");
          setLabel(d.label||"");
          setRemember(true);
          if(d.id){submissionId.current=d.id;setAttempted(true);setStep("review");}
        }
      }catch{}finally{draftReady.current=true;}
    });
    return ()=>{cancelled=true;};
  },[draftKey]);
  useEffect(()=>{if(!draftReady.current)return;try{if(remember&&step!=="done")sessionStorage.setItem(draftKey,JSON.stringify({response,label,id:submissionId.current}));else sessionStorage.removeItem(draftKey);}catch{}},[draftKey,remember,response,label,step]);
  const [errors, setErrors] = useState([]);
  const [formError, setFormError] = useState("");
  const [pending, startTransition] = useTransition();
  // One id per attempt, so a double click or retry cannot create two submissions.
  const err = byField(errors);

  function review(e) {
    e.preventDefault();
    const { errors } = validateSubmission({ candidate_label: label, response });
    setErrors(errors);
    if (!errors.length) setStep("review");
  }

  function submit() {
    if (pending) return;
    setFormError("");
    submissionId.current ??= crypto.randomUUID();
    setAttempted(true);
    if(remember)try{sessionStorage.setItem(draftKey,JSON.stringify({response,label,id:submissionId.current}));}catch{}
    startTransition(async () => {
      try {
        const res = await submitResponse({
          id: submissionId.current,
          challengeId: challenge.id,
          candidate_label: label,
          response,
        });
        if (res?.ok) {setReference(submissionId.current);setStep("done");try{sessionStorage.removeItem(draftKey);}catch{}}
        else if (res?.errors) {
          setErrors(res.errors);
          setAttempted(false);
          submissionId.current=null;
          setStep("write");
        } else setFormError(res?.formError || "We could not confirm delivery. Retry the same answer; a successful retry will not duplicate it.");
      } catch {
        setFormError("We could not confirm delivery. Retry the same answer; a successful retry will not duplicate it.");
      }
    });
  }

  if (step === "done") {
    return (
      <div className="max-w-[44rem] space-y-4" lang={urdu?"ur":"en"} dir={urdu?"rtl":"ltr"}>
        <FocusHeading as="h1" className="text-2xl font-bold">
          {tr("Your answer was sent","آپ کا جواب بھیج دیا گیا ہے")}
        </FocusHeading>
        <Alert tone="success">
          The employer can now read your answer for “{challenge.title}”. You don&apos;t need to do anything else.
        </Alert>
        <p>Reference: {reference}</p><p>{tr("You can close this page.","آپ یہ صفحہ بند کر سکتے ہیں۔")}</p>
      </div>
    );
  }

  if (step === "review") {
    return (
      <div className="max-w-[44rem] space-y-6" lang={urdu?"ur":"en"} dir={urdu?"rtl":"ltr"}>
        <FocusHeading as="h1" className="text-2xl font-bold">
          {tr("Check your answer before you send it","بھیجنے سے پہلے اپنا جواب دیکھیں")}
        </FocusHeading>
        <p>{attempted?tr("Delivery was attempted. Retry this exact answer to avoid duplicates.","جواب بھیجنے کی کوشش ہو چکی ہے۔ دوبارہ وہی جواب بھیجیں۔"):tr("You can still change anything. After sending, you cannot edit it.","آپ ابھی تبدیلی کر سکتے ہیں۔ بھیجنے کے بعد ترمیم نہیں ہو سکے گی۔")}</p>
        <dl className="space-y-4 rounded-xl border border-ink/20 bg-white px-5 py-5">
          <div>
            <dt className="font-semibold">{tr("Reference","حوالہ")}</dt>
            <dd>{label.trim() || tr("Not given","نہیں دیا")}</dd>
          </div>
          <div>
            <dt className="font-semibold">{tr("Your answer","آپ کا جواب")}</dt>
            <dd className="mt-1 whitespace-pre-line" dir="auto">{response.trim()}</dd>
          </div>
        </dl>
        {formError ? (
          <Alert tone="error" role="alert" title="Not sent">
            {formError}
          </Alert>
        ) : null}
        <div className="flex flex-wrap gap-4">
          <Button onClick={submit} aria-disabled={pending}>
            {pending ? tr("Sending…","بھیجا جا رہا ہے…") : tr("Send my answer","جواب بھیجیں")}
          </Button>
          <Button variant="secondary" onClick={() => setStep("write")} disabled={pending || attempted}>
            {tr("Edit my answer","جواب میں تبدیلی کریں")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8" lang={urdu?"ur":"en"} dir={urdu?"rtl":"ltr"}>
      <div className="max-w-[44rem] space-y-3">
        <div className="flex gap-3 flex-wrap"><Button variant="secondary" aria-pressed={!urdu} onClick={()=>setUrdu(false)}>English</Button><Button variant="secondary" aria-pressed={urdu} onClick={()=>setUrdu(true)}>اردو</Button></div>
        <h1 className="text-2xl font-bold" lang={urdu?"ur":"en"} dir={urdu?"rtl":"ltr"}>{tr("Show what you can do","اپنی صلاحیت دکھائیں")}</h1>
        <p className="text-lg">
          {tr("Read the task, then write your answer below. There is no time limit. You can check your answer before you send it.","کام پڑھیں اور نیچے جواب لکھیں۔ وقت کی پابندی نہیں۔ بھیجنے سے پہلے جواب دیکھ سکتے ہیں۔")}
        </p>
      </div>
      <div className="max-w-[44rem]">
        <ChallengeSlip challenge={challenge} urdu={urdu} />
      </div>
      <form onSubmit={review} noValidate className="max-w-[44rem] space-y-8">
        <ErrorSummary errors={errors} />
        <h2 className="text-xl font-bold">{tr("Your answer","آپ کا جواب")}</h2>
        <Field
          id="candidate_label"
          label={tr("Reference (not your name)","حوالہ نمبر")}
          optional
          hint={tr("Use a made-up reference. Do not include personal information.","فرضی حوالہ لکھیں۔ ذاتی معلومات نہ لکھیں۔")}
          error={err.candidate_label}
        >
          {(p) => (
            <input {...p} value={label} onChange={(e) => setLabel(e.target.value)} maxLength={LIMITS.candidate_label} autoComplete="off" className={INPUT_CLASS} />
          )}
        </Field>
        {challenge.industry.startsWith("Customer service")&&<div className="space-y-3"><label className="flex items-center gap-3 min-h-12"><input type="checkbox" checked={guided} onChange={e=>{if(e.target.checked){setParts([response,"",""]);}setGuided(e.target.checked);}}/>{tr("Write in smaller sections","چھوٹے حصوں میں جواب لکھیں")}</label>{guided&&<div className="space-y-3">{["Opening","Main response","Closing"].map((t,i)=><Field key={i} id={`part-${i}`} label={urdu?["آغاز","اصل جواب","اختتام"][i]:t} optional>{p=><textarea {...p} dir="auto" className={INPUT_CLASS} rows={3} value={parts[i]} onChange={e=>{const next=parts.map((v,j)=>i===j?e.target.value:v);const combined=next.filter(Boolean).join("\n\n");if(combined.length<=LIMITS.response){setParts(next);setResponse(combined);}}}/>}</Field>)}</div>}</div>}
        {!guided&&<Field id="response" label={tr("Your answer","آپ کا جواب")} hint={challenge.expected_output} error={err.response}>
          {(p) => (
            <textarea {...p} dir="auto" rows={12} value={response} onChange={(e) => setResponse(e.target.value)} maxLength={LIMITS.response} className={INPUT_CLASS} />
          )}
        </Field>}
        {guided&&err.response&&<p role="alert" className="text-danger">{err.response}</p>}
        <label className="flex items-center gap-3 min-h-12"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)}/>{tr("Keep a draft in this browser tab (avoid on shared devices)","اس ٹیب میں مسودہ محفوظ رکھیں (مشترکہ آلے پر نہیں)")}</label>
        <div className="flex flex-wrap gap-3"><Button variant="quiet" onClick={()=>{setRemember(false);setResponse("");setParts(["","",""]);setLabel("");submissionId.current=null;setAttempted(false);setErrors([]);}}>{tr("Clear draft","مسودہ مٹائیں")}</Button>
        <Button type="submit">{tr("Check my answer","اپنا جواب دیکھیں")}</Button></div>
      </form>
    </div>
  );
}
