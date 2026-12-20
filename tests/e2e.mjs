import {JSDOM} from 'jsdom';
const B=process.env.BASE_URL||'http://localhost:3000';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function browser(name,url){
  const jar={c:''};const errs=[];
  const html=await (await fetch(B+'/')).text();
  const dom=new JSDOM(html,{url,runScripts:'dangerously',resources:'usable',pretendToBeVisual:true,
    beforeParse(w){
      w.scrollTo=()=>{};
      w.addEventListener('error',e=>errs.push(e.message));
      w.fetch=async(u,o={})=>{const x=new URL(u,B);const r=await fetch(x,{...o,headers:{...(o.headers||{}),cookie:jar.c}});const sc=r.headers.get('set-cookie');if(sc)jar.c=sc.split(';')[0];return r};
      Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async t=>{w.__copied=t}}});
    }});
  const w=dom.window;
  const api={w,errs,q:s=>w.document.querySelector(s),qa:s=>[...w.document.querySelectorAll(s)],
    go:async h=>{w.location.hash=h;await wait(150)},
    poll:async()=>{w.document.dispatchEvent(new w.Event('visibilitychange'));await wait(400)},
    click:async s=>{const e=w.document.querySelector(s);if(!e)throw new Error(name+': missing '+s);e.click();await wait(120)},
    type:async(id,v)=>{const e=w.document.querySelector('#'+id);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}))}};
  await wait(900);return api;
}
let pass=0,fail=0;const t=(n,c,x='')=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+n+(c?'':'  -> '+x))};

const A=await browser('A',B+'/#ref-gsb-vc-club');
t('A sees landing with team hint',A.q('.hero-copy .hint')?.textContent.includes('Gsb Vc Club'),A.q('.hero-copy')?.textContent);
t('landing shows the trade headline + no-login badges',A.q('h1').textContent.includes('Trade it for three')&&A.q('.chips')?.textContent.includes('No log in required'));
await A.click('[data-act=setlevel][data-v=ct]');await A.click('[data-act=setcit][data-v=us]');await A.click('[data-act=mytag][data-v=startups]');
await A.click('[data-act=example]');await A.click('[data-act=passit]');await wait(600);
t('A posted: stamp + bounty panel + share panel',A.q('.stamp.passed')?.textContent==='Passed on'&&!!A.q('.bounty')&&!!A.q('#gmsg'),A.q('h2')?.textContent+' | '+A.q('#toast')?.textContent);
const shareMsg=A.q('#gmsg').value;const listingLink=shareMsg.match(/https?:\/\/\S+#l-\S+/)[0];
t('A got a shareable listing link',/#l-o-/.test(listingLink),shareMsg);
await A.type('nom-friend','Sam');await A.type('nom-note','you love startups');await A.click('[data-act=makenom]');await wait(300);
const nomLink=A.q('#nmsg').value.match(/https?:\/\/\S+#nom-\S+/)[0];
t('A created a nomination link',/#nom-n-/.test(nomLink));
const bankA0=A.q('#bank').textContent;

const Bz=await browser('B',listingLink);
t('B lands on the shared listing',Bz.q('h2')?.textContent.includes('passed this on')&&Bz.q('.ticket .opp h3')?.textContent.startsWith('Operations Intern'),Bz.q('h2')?.textContent);
t('B sees the 3-tap intake and no name field',!!Bz.q('.q')&&!Bz.q('#me-handle'));
await Bz.click('[data-act=setlevel][data-v=ug]');await Bz.click('[data-act=setcit][data-v=us]');await Bz.click('[data-act=saveintake]');await wait(300);
t('B gets their matches after 3 taps',Bz.qa('.grid .opp').length===2&&Bz.q('#bank').textContent.includes('2'),Bz.q('#bank').textContent);
await Bz.go('#nom-'+nomLink.split('#nom-')[1]);
t('B sees "passed this to you" with the note',Bz.q('h2')?.textContent.includes('passed this to you')&&Bz.q('.ticket')?.textContent.includes('you love startups'),Bz.q('h2')?.textContent);
await Bz.click('[data-act=claim]');await wait(400);
t('B claimed it and sees what fits near Stanford',Bz.q('#main')?.textContent.includes('What else fits you near Stanford'));
await Bz.go('#pass');
await Bz.type('raw','Climate Policy Fellow — Riverbend Foundation\nA fellowship for undergraduate students interested in climate and energy policy research. $5,000 stipend. Applications are due April 2. Open to Stanford students. Palo Alto, CA. Apply at https://riverbend.example.org/fellow');
await Bz.click('[data-act=passit]');await wait(600);
t('B posted their own listing (second generation)',!!Bz.q('.stamp.passed'),Bz.q('h2')?.textContent+' | '+Bz.q('#toast')?.textContent);

await A.poll();await A.go('#foryou');await A.poll();
const bounty=A.q('.bounty');
t('A sees impact: B opened the link and claimed',bounty?.querySelector('.impact')?.textContent.includes('1 opened your link')&&bounty.querySelector('.impact').textContent.includes('1 friend claimed'),bounty?.querySelector('.impact')?.textContent);
const bankA1=A.q('#bank').textContent;
t('A\'s unlocks rose by 5 (claim +2, friend posted +3)',parseInt(bankA1)-parseInt(bankA0)===5,bankA0+' -> '+bankA1);
await A.go('#bounties');
const row=A.qa('.tablewrap tbody tr').map(r=>r.textContent.replace(/\s+/g,' ')).find(x=>x.includes('Gsb Vc Club'));
t('Leaderboard shows team Gsb Vc Club',!!row,row);
await A.go('#experiment');await A.poll();
const metrics=A.qa('.metric').map(m=>m.querySelector('b').textContent+' '+m.querySelector('span').textContent.split(',')[0]);
console.log('  stats:',metrics.join(' | '));
t('stats: 2 contributors, 1 nomination, 1 second-gen user',metrics[1].startsWith('2')&&metrics[3].startsWith('1')&&metrics[4].startsWith('1'),metrics.join('|'));
const srcRows=A.qa('.tablewrap').map(x=>x.textContent.replace(/\s+/g,' ')).join(' || ');
t('traffic sources include team link + shared listing',srcRows.includes('link: gsb-vc-club')&&srcRows.includes('shared listing link'),srcRows.slice(0,300));
const data=await (await fetch(B+'/api/data')).json();
t('server stores no interests or citizenship',!JSON.stringify(data).includes('interests')&&!JSON.stringify(data).includes('citizen":"us","interests'));
t('no JS errors in either browser',A.errs.length===0&&Bz.errs.length===0,JSON.stringify([A.errs,Bz.errs]));
console.log(`\n${pass} passed, ${fail} failed`);process.exit(0);
