// Optional: run with TypeScript available (npm install --no-save typescript).
const ts=require("typescript"),fs=require("fs"),path=require("path");
let n=0,errors=0;
function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory()){if(!["node_modules",".next",".git",".netlify"].includes(e.name))walk(p);}else if(/\.(js|mjs|cjs)$/.test(e.name)){n++;const sf=ts.createSourceFile(p,fs.readFileSync(p,"utf8"),ts.ScriptTarget.Latest,true,ts.ScriptKind.JSX);for(const d of sf.parseDiagnostics){console.error(p,ts.flattenDiagnosticMessageText(d.messageText," "));errors++;}}}}
walk(".");console.log(`${n} JS files parsed; ${errors} syntax errors`);process.exitCode=errors?1:0;
