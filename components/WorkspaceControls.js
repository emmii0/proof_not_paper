"use client";
import {useEffect,useState} from "react";
const defaults={size:"normal",contrast:false,spacing:false,focus:false};
export default function WorkspaceControls(){
  const [p,setP]=useState(defaults);
  useEffect(()=>{for(const [k,v] of Object.entries(p)) document.documentElement.dataset[k]=String(v);},[p]);
  const change=(key,value)=>setP(old=>({...old,[key]:value}));
  return <details className="no-print relative text-sm"><summary className="cursor-pointer font-semibold min-h-12 flex items-center gap-2">⚙ Reading preferences</summary>
    <div className="absolute right-0 z-20 w-[min(18rem,85vw)] space-y-3 rounded-lg border border-rule bg-white p-4 shadow-lg">
    <label className="block font-semibold" htmlFor="text-size">Text size</label>
    <select id="text-size" className="w-full border border-rule rounded p-2 bg-white" value={p.size} onChange={e=>change("size",e.target.value)}><option value="normal">Default</option><option value="large">Large</option><option value="xl">Extra large</option></select>
    {[["contrast","High contrast"],["spacing","Comfortable spacing"],["focus","Focus mode"]].map(([k,label])=><label key={k} className="flex min-h-11 items-center gap-3"><input type="checkbox" checked={p[k]} onChange={e=>change(k,e.target.checked)}/>{label}</label>)}
    <button className="underline min-h-11" onClick={()=>setP(defaults)}>Reset preferences</button>
    <p className="text-muted">Preferences are not sent to employers.</p>
    </div></details>;
}
