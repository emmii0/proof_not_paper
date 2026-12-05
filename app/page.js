import Link from "next/link";
import {Button} from "@/components/ui";
import OpenChallenge from "@/components/OpenChallenge";
import {DEMO,IS_MOCK} from "@/lib/db";
import {TEMPLATES} from "@/lib/templates";
export default function Home(){
 return <div className="space-y-14">
 <section className="grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
 <div className="space-y-6"><p className="eyebrow">Ability over credentials</p><h1 className="hero-title">Talent is more than a piece of paper.</h1>
 <p className="text-lg max-w-[42ch] text-muted">Accessible work samples that help candidates show what they can do and employers review what matters.</p>
 <div className="flex flex-wrap gap-3"><Button href="/create">Create a challenge →</Button><Button href="#open" variant="secondary">Open a challenge</Button></div>
 </div><div className="nonessential rounded-xl border border-ink/20 bg-white p-6 space-y-5 shadow-sm"><p className="eyebrow">Example evidence • Customer service</p><h2 className="text-xl font-bold">A real task. A clear rubric.</h2><p>A customer received an order late. Write a respectful response and offer a next step.</p><ul className="space-y-3 border-t border-ink/15 pt-4">{["Addresses the concern","Communicates respectfully","Offers a useful next step"].map(t=><li key={t} className="flex gap-3"><span aria-hidden="true" className="text-ledger font-bold">✓</span>{t}</li>)}</ul><p className="text-sm text-muted">Evidence reviewed by a human, not an algorithm.</p></div>
 </section>
 <section aria-label="Core commitments" className="rounded-lg bg-ledger p-5 text-white grid gap-3 sm:grid-cols-3"><p className="font-bold">01 / No CV required</p><p className="font-bold">02 / Work at your pace</p><p className="font-bold">03 / Human evaluation</p></section>
 <section className="space-y-5"><p className="eyebrow">From task to evidence</p><h2 className="text-2xl font-bold">Three steps. One purpose.</h2><div className="grid gap-4 md:grid-cols-3">{[["Create","Choose a template or write your own challenge."],["Demonstrate","Read the criteria, complete your work and review before sending."],["Review","Evaluate the actual response against the same transparent criteria."]].map(([t,d],i)=><article key={t} className="border-t-2 border-ledger pt-4 space-y-2"><p className="eyebrow">0{i+1}</p><h3 className="text-xl font-bold">{t}</h3><p>{d}</p></article>)}</div></section>
 <section className="space-y-4"><h2 className="text-2xl font-bold">Start with a real scenario</h2><div className="grid gap-4 md:grid-cols-3">{Object.entries(TEMPLATES).map(([id,t])=><article className="rounded-lg bg-white border border-ink/20 p-5 space-y-4" key={id}><h3 className="font-bold">{t.name}</h3><p>{t.summary}</p><Link href={`/create/${id}`}>Use template →</Link></article>)}</div></section>
 <section id="open" className="grid gap-5 lg:grid-cols-2"><div className="space-y-3"><h2 className="text-2xl font-bold">Your work, your way.</h2><p>Adjust reading preferences without telling anyone why. No diagnosis, time limit, camera or microphone required. Use the Urdu-inclusive customer service template where appropriate.</p></div><div className="rounded-lg bg-white border border-ink/20 p-5"><OpenChallenge/></div></section>
 {IS_MOCK&&<section className="border border-rule rounded-lg p-5 space-y-3"><h2 className="text-xl font-bold">Local sample</h2><p>Only synthetic data. <Link href={`/c/${DEMO.challengeId}`}>Try candidate</Link> or <Link href={`/e/${DEMO.challengeId}`}>open employer workspace</Link>. Demo code: <code>{DEMO.employerKey}</code></p></section>}
 <section className="text-sm text-muted border-t border-ink/15 pt-5"><h2 className="font-bold">Privacy and fairness</h2><p>We store the challenge, response and human review in the configured database. Use a reference rather than personal details. Only the challenge owner with the access code can review submissions. This is a hackathon prototype, not a hiring decision engine.</p></section></div>;
}
