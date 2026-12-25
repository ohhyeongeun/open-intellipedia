import test from"node:test";import assert from"node:assert";import{esc,safeUrl,validateArticle,searchArticles,revise,moderate,seed}from"../js/core.js";
test("escape/url",()=>{assert.equal(esc("<x>"),"&lt;x&gt;");assert.equal(safeUrl("javascript:alert(1)"),"#")});
test("validate/search",()=>{assert.deepEqual(validateArticle(seed[0]),[]);assert.equal(searchArticles(seed,"OSINT").length,1)});
test("version/moderation",()=>{const r=revise(seed[0],{body:"new"});assert.equal(r.version,2);assert.equal(r.history.length,1);assert.equal(moderate(seed[0],"reject").status,"반려됨")});
