/**
 * Pre-renders the shared header, footer and branch lists into every page as
 * static HTML so search engines see the menu, contact details and links
 * without running JavaScript. Re-run after editing assets/js/config.js or
 * assets/js/components/layout.js:   node tools/prerender.js .
 */
const fs=require("fs"),vm=require("vm"),path=require("path");
const dir=process.argv[2]; process.chdir(dir);
const pages=fs.readdirSync(".").filter(f=>f.endsWith(".html")&&f!=="404.html");
for(const p of pages){
  let html=fs.readFileSync(p,"utf8");
  // turn previously rendered regions back into placeholders so this is re-runnable
  html=html.replace(/<div class="scroll-progress"[\s\S]*?<\/header>(\s*<div class="nav-overlay" id="navOverlay"><\/div>)*/,'<div data-component="header"></div>');
  html=html.replace(/<!--pre-->[\s\S]*?<!--\/pre-->/g,"");
  html=html.replace(/<footer class="footer">[\s\S]*?<div class="toast" id="toast"[^>]*>[\s\S]*?<\/div>/,'<div data-component="footer"></div>');
  const page=(html.match(/<body data-page="([^"]*)"/)||[])[1]||"";
  const els={};
  const mk=sel=>{ if(!html.includes(sel.replace(/^\[|\]$/g,"")))return null; return els[sel]=els[sel]||{sel,outerHTML:null,innerHTML:null,remove(){},hasAttribute:a=>html.includes(sel.replace(/^\[|\]$/g,"")+" "+a)||html.includes(a)}; };
  const document={body:{dataset:{page}},readyState:"complete",addEventListener(){},
    querySelector:s=>mk(s),querySelectorAll:s=>{const e=mk(s);return e?[e]:[]}};
  const ctx={window:{},document,console,Date,encodeURIComponent};ctx.window=ctx;ctx.KM=undefined;
  vm.createContext(ctx);
  for(const f of["assets/js/config.js","assets/js/components/layout.js","assets/js/modules/branches.js"]) vm.runInContext(fs.readFileSync(f,"utf8"),ctx);
  ctx.KM.layout.render();
  // branches: call chips/cards via init guarded? init also calls map3d -> querySelector null fine
  try{ctx.KM.branches.init();}catch(e){}
  const H=els['[data-component="header"]'],F=els['[data-component="footer"]'];
  if(H&&H.outerHTML) html=html.replace('<div data-component="header"></div>',H.outerHTML.trim());
  if(F&&F.outerHTML) html=html.replace('<div data-component="footer"></div>',F.outerHTML.trim());
  for(const k of["data-branch-list","data-branch-chips"]){const e=els["["+k+"]"];
    if(e&&e.innerHTML) html=html.replace(new RegExp("(<[^>]*\\b"+k+"\\b[^>]*>)\\s*</div>"),(m,o)=>o+"<!--pre-->"+e.innerHTML+"<!--/pre--></div>");}
  html=html.replace(/\n\s*<noscript><nav aria-label="Main">.*?<\/nav><\/noscript>/,"");
  fs.writeFileSync(p,html); console.log(p,!!(H&&H.outerHTML),!!(F&&F.outerHTML),Object.keys(els).join(","));
}
