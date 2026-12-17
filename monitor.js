function summarize(rows,config){
 if(!Array.isArray(config.aliases)||!config.aliases.length||!Array.isArray(config.domains)||!config.domains.length||!Array.isArray(config.competitors))throw Error("Invalid config");
 const norm=s=>s.normalize("NFKC").toLowerCase();
 const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 const match=(s,aliases)=>aliases.some(a=>typeof a==="string"&&a.trim()&&new RegExp("(^|[^\\p{L}\\p{N}])"+esc(norm(a))+"($|[^\\p{L}\\p{N}])","u").test(norm(s)));
 const cited=sources=>sources.some(s=>{const m=/^https?:\/\/([a-z0-9.-]+)(?::[0-9]+)?(?:[/?#]|$)/i.exec(s);if(!m)return false;const h=m[1].toLowerCase().replace(/\.$/,"");return config.domains.some(d=>{const v=d.toLowerCase().replace(/\.$/,"");return h===v||h.endsWith("."+v)})});
 const blank=()=>({responses:0,mentions:0,citations:0,reviewed:0,recommendations:0,competitors:Object.fromEntries(config.competitors.map(c=>[c.name,0]))});
 const overall=blank(),byEngine=Object.create(null),byQuery=Object.create(null);
 for(const [i,r] of rows.entries()){
  if(!r||typeof r.answer!=="string"||typeof r.engine!=="string"||!r.engine.trim()||typeof r.query_id!=="string"||!r.query_id.trim()||typeof r.date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||!Array.isArray(r.sources)||r.sources.some(x=>typeof x!=="string")||![true,false,null].includes(r.recommended))throw Error("Invalid record at row "+(i+1));
  const mention=match(r.answer,config.aliases),citation=cited(r.sources),hits=config.competitors.filter(c=>match(r.answer,c.aliases));
  for(const b of [overall,byEngine[r.engine]??=blank(),byQuery[r.query_id]??=blank()]){
   b.responses++;b.mentions+=Number(mention);b.citations+=Number(citation);
   if(r.recommended!==null){b.reviewed++;b.recommendations+=Number(r.recommended)}
   for(const c of hits)b.competitors[c.name]++;
  }
 }
 const rate=(n,d)=>d?Math.round(n/d*10000)/100:null;
 const finish=b=>({...b,mention_pct:rate(b.mentions,b.responses),citation_pct:rate(b.citations,b.responses),recommendation_pct:rate(b.recommendations,b.reviewed),review_coverage_pct:rate(b.reviewed,b.responses),competitor_mention_pct:Object.fromEntries(Object.entries(b.competitors).map(([k,v])=>[k,rate(v,b.responses)]))});
 return {overall:finish(overall),by_engine:Object.fromEntries(Object.entries(byEngine).map(([k,v])=>[k,finish(v)])),by_query:Object.fromEntries(Object.entries(byQuery).map(([k,v])=>[k,finish(v)]))};
}
module.exports={summarize};
if(require.main===module){try{const fs=require("node:fs");const [input,configPath]=process.argv.slice(2);if(!input||!configPath)throw Error("Usage: node monitor.js input.jsonl config.json");const config=JSON.parse(fs.readFileSync(configPath,"utf8"));const rows=fs.readFileSync(input,"utf8").split(/\r?\n/).filter(s=>s.trim()).map(s=>JSON.parse(s));console.log(JSON.stringify(summarize(rows,config),null,2))}catch(e){console.error(e.message);process.exitCode=1}}
