const B=process.env.BASE_URL||'http://localhost:3000';
const jar=()=>({c:''});
async function call(j,path,opts={}){
  const r=await fetch(B+path,{...opts,headers:{'content-type':'application/json',...(opts.headers||{}),cookie:j.c}});
  const sc=r.headers.get('set-cookie');if(sc)j.c=sc.split(';')[0];
  let body=null;try{body=await r.json()}catch{}
  return{s:r.status,b:body};
}
const W=(j,col,id,data,op='set')=>call(j,'/api/write',{method:'POST',body:JSON.stringify({col,id,op,data})});
const A=jar(),Bj=jar(),C=jar();
let pass=0,fail=0;const t=(name,cond,extra='')=>{cond?pass++:fail++;console.log((cond?'PASS ':'FAIL ')+name+(cond?'':' -> '+extra))};
const noCookie=await fetch(B+'/api/write',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});
t('write without a cookie is rejected (401)',noCookie.status===401);
const meA=await call(A,'/api/me');const meB=await call(Bj,'/api/me');
t('/api/me issues distinct anonymous ids',meA.b.uid&&meB.b.uid&&meA.b.uid!==meB.b.uid);
t('storage mode is memory without keys, ai off',meA.b.storage==='memory'&&meA.b.ai===false);
const forged=await fetch(B+'/api/write',{method:'POST',headers:{'content-type':'application/json',cookie:'pio=u-aaaaaaaaaaaaaaaaaa.badsig'},body:JSON.stringify({col:'opps',id:'o-abc123xy',data:{title:'x'}})});
t('forged cookie rejected',forged.status===401);
// A posts a listing
const opp={title:'Palo Alto Ops Intern',org:'Example Labs',kind:'internship',levels:['ug'],tags:['startups','bogus'],pay:'paid',where:'palo-alto',closes:'2027-03-14',link:'http://insecure.example.com/x',summary:'s',handle:'a Stanford co-term',extracted:'rules',addedBy:'u-spoofed',createdAt:1};
let r=await W(A,'opps','o-testopp1',opp);
t('A can post a listing',r.s===200&&r.b.doc.addedBy===meA.b.uid,JSON.stringify(r));
t('server ignores spoofed addedBy/createdAt',r.b.doc.addedBy===meA.b.uid&&r.b.doc.createdAt>1000);
t('non-https link is stripped, bad tag dropped',r.b.doc.link===''&&JSON.stringify(r.b.doc.tags)==='["startups"]',JSON.stringify(r.b.doc));
r=await W(Bj,'opps','o-testopp1',{title:'HIJACKED'});
t('B cannot overwrite A\'s listing (409)',r.s===409);
r=await W(A,'opps','bad id!',{title:'x'});t('bad id rejected (400)',r.s===400);
r=await W(A,'opps','o-notitle1',{summary:'no title'});t('listing without title rejected',r.s===400);
r=await W(A,'secrets','x1',{a:1});t('unknown collection rejected',r.s===400);
r=await W(A,'opps','o-bigbigbig',{title:'x'.repeat(30000)});t('oversized payload rejected (413)',r.s===413);
// verification can't be forged for someone else
r=await W(Bj,'verifs','o-testopp1_'+meA.b.uid,{oppId:'o-testopp1',status:'open'});t('B cannot vote as A (400)',r.s===400);
r=await W(Bj,'verifs','o-testopp1_'+meB.b.uid,{oppId:'o-testopp1',status:'open',by:meA.b.uid});
t('B can vote as self; `by` forced to B',r.s===200&&r.b.doc.by===meB.b.uid);
// nominations
r=await W(A,'noms','n-testnom01',{oppId:'o-testopp1',oppTitle:'Palo Alto Ops Intern',friend:'Sam',note:'you would love it',variant:'personal',fromHandle:'A Stanford co-term',from:meB.b.uid,status:'claimed'});
t('A creates a nomination; from/status forced',r.s===200&&r.b.doc.from===meA.b.uid&&r.b.doc.status==='sent',JSON.stringify(r.b));
r=await W(A,'noms','n-testnom01',{status:'claimed'},'update');t('sender cannot claim own invite (403)',r.s===403);
r=await W(Bj,'noms','n-testnom01',{title:'evil',oppTitle:'EVIL'},'update');
t('B claims it; only status fields change',r.s===200&&r.b.doc.status==='claimed'&&r.b.doc.claimedBy===meB.b.uid&&r.b.doc.oppTitle==='Palo Alto Ops Intern',JSON.stringify(r.b));
const meC=await call(C,'/api/me');
r=await W(C,'noms','n-testnom01',{},'update');t('third person cannot re-claim (409)',r.s===409);
// members / teams
r=await W(A,'members',meA.b.uid,{handle:'A Stanford co-term',via:'ref:gsb-vc-club'});t('A joins team via link',r.s===200&&r.b.doc.via==='ref:gsb-vc-club');
r=await W(A,'members',meB.b.uid,{handle:'x'});t('cannot write another person\'s member record (403)',r.s===403);
r=await W(A,'members',meA.b.uid,{handle:'Renamed',via:'ref:hacked'});
t('re-saving keeps original team (via cannot be changed)',r.s===200&&r.b.doc.via==='ref:gsb-vc-club'&&r.b.doc.handle==='Renamed');
r=await W(Bj,'members',meB.b.uid,{handle:'B',via:'nom',viaId:'n-testnom01',viaUser:meA.b.uid});t('B joins via nomination with sender id',r.s===200&&r.b.doc.viaUser===meA.b.uid);
r=await W(Bj,'members',meB.b.uid+'x',{handle:'z'});t('bad member id rejected',r.s===400||r.s===403);
// clicks/opens
r=await W(Bj,'opens','o-testopp1_'+meB.b.uid,{oppId:'o-testopp1'});t('B open recorded',r.s===200&&r.b.doc.by===meB.b.uid);
r=await W(Bj,'clicks','o-testopp1_'+meB.b.uid,{oppId:'o-testopp1'});t('B click recorded',r.s===200);
r=await W(Bj,'visits',meB.b.uid,{via:'share'});t('visit recorded',r.s===200&&r.b.doc.via==='share');
// read model
const d=await call(A,'/api/data');
t('/api/data returns everything',d.b.opps.length===1&&d.b.noms.length===1&&d.b.members.length===2&&d.b.opens.length===1&&d.b.verifs.length===1,JSON.stringify(Object.fromEntries(Object.entries(d.b).map(([k,v])=>[k,v.length]))));
// ai without key
r=await call(A,'/api/ai',{method:'POST',body:JSON.stringify({task:'extract',raw:'x'.repeat(100)})});t('ai route says 503 when no key',r.s===503&&r.b.code==='ai_unavailable');
// rate limit
let last=0;for(let i=0;i<130;i++){const x=await W(C,'flags','o-testopp1_'+meC.b.uid,{oppId:'o-testopp1'});last=x.s}
t('write rate limit kicks in (429)',last===429,String(last));
// admin
r=await call(A,'/api/admin',{method:'POST',body:JSON.stringify({col:'opps',id:'o-testopp1'})});t('admin without key rejected',r.s===401);
r=await call(A,'/api/admin',{method:'POST',headers:{'x-admin-key':'wrong'},body:JSON.stringify({col:'opps',id:'o-testopp1'})});t('admin wrong key rejected',r.s===401);
r=await call(A,'/api/admin',{method:'POST',headers:{'x-admin-key':'testadmin'},body:JSON.stringify({col:'opps',id:'o-testopp1'})});t('admin can remove a listing',r.s===200);
const statsUnauth=await call(A,'/api/admin');t('admin dashboard stats require key',statsUnauth.s===401);
const statsAuth=await call(A,'/api/admin',{headers:{'x-admin-key':'testadmin'}});t('admin dashboard returns aggregate stats',statsAuth.s===200&&typeof statsAuth.b.metrics.uniqueVisitors==='number'&&!Object.prototype.hasOwnProperty.call(statsAuth.b,'interests'),JSON.stringify(statsAuth.b));
const d2=await call(A,'/api/data');t('listing is gone after removal',d2.b.opps.length===0);
const page=await fetch(B+'/');const html=await page.text();t('home page serves the app',page.status===200&&html.includes('/app.js'));
const js=await fetch(B+'/app.js');t('app.js served',js.status===200);
console.log(`\n${pass} passed, ${fail} failed`);
