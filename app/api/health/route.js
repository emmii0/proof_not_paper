import {NextResponse} from "next/server";
import {createClient} from "@supabase/supabase-js";
import {IS_MOCK} from "@/lib/db";
export const dynamic="force-dynamic";
export async function GET(){
 if(IS_MOCK)return NextResponse.json({status:"local-demo",persistent:false},{headers:{"Cache-Control":"no-store"}});
 try{
  const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SECRET_KEY;
  if(!url||!key||key.includes("REPLACE_ME"))throw Error();
  const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
  for(const table of ["challenges","submissions","reviews"]){const {error}=await db.from(table).select("id").limit(1);if(error)throw Error();}
  return NextResponse.json({status:"ready",database:"reachable"},{headers:{"Cache-Control":"no-store"}});
 }catch{return NextResponse.json({status:"unavailable",database:"not verified"},{status:503,headers:{"Cache-Control":"no-store"}});}
}
