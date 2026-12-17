const {test}=require("node:test");const assert=require("node:assert/strict");const {summarize}=require("./monitor.js");const c={"aliases":["AUTOMIND","Аутомайнд","automind.kz"],"domains":["automind.kz"],"competitors":[{"name":"Example competitor","aliases":["DemoBrand"]}]};const rows=[{"date":"2026-01-01","engine":"Demo","query_id":"q01","answer":"AUTOMIND и DemoBrand","sources":["https://docs.automind.kz/example"],"recommended":true},{"date":"2026-01-01","engine":"Demo","query_id":"q01","answer":"AutomindXYZ","sources":["https://automind.kz.example.org/"],"recommended":null},{"date":"2026-01-01","engine":"Demo2","query_id":"q01","answer":"Аутомайнд","sources":[],"recommended":false}];const r=summarize(rows,c);
test("brand matching",()=>{assert.equal(r.overall.mentions,2);assert.equal(r.overall.mention_pct,66.67)});
test("domain boundaries",()=>{assert.equal(r.overall.citations,1);assert.equal(r.overall.citation_pct,33.33)});
test("review denominator",()=>{assert.equal(r.overall.recommendation_pct,50);assert.equal(r.overall.review_coverage_pct,66.67)});
test("competitor",()=>assert.equal(r.overall.competitor_mention_pct["Example competitor"],33.33));
test("breakdowns",()=>{assert.equal(r.by_engine.Demo.responses,2);assert.equal(r.by_query.q01.responses,3)});
test("empty",()=>assert.equal(summarize([],c).overall.mention_pct,null));
test("invalid",()=>assert.throws(()=>summarize([{...rows[0],recommended:"yes"}],c)));
