const fs=require('node:fs'), assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
assert.equal(scripts.length,1);
for(const s of scripts)new Function(s[1]);
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
assert.equal(new Set(ids).size,ids.length);
const s=scripts[0][1],start=s.indexOf('function matrixRun('),end=s.indexOf('function central335(');
assert.ok(start>=0&&end>start);
const names=s.match(/const names[^\n]+/)[0];
const audits=['auditV27','auditV29','riskAuditV28','audit30','audit32','audit31','audit328','audit329','audit330','audit333','audit334','audit335'];
const results=new Function(names+'\n'+s.slice(start,end)+'\nreturn ['+audits.map(n=>n+'()').join(',')+'];')();
for(let i=0;i<audits.length;i++){assert.equal(results[i],true,audits[i]);console.log('PASS',audits[i]);}
console.log('PASS syntax and unique IDs');
