/* ---------- vocab ---------- */
const TAGS=['tech','ai','startups','venture','policy','science','health','climate','media','arts','nonprofit','finance','education','design','law','research'];
const LV={hs:'High school',ug:'Undergrad',ct:'Co-term',gr:'Grad school',ec:'Recent alum'};
const KINDS=['internship','fellowship','scholarship','accelerator','program'];
const PAYS={funded:'Funded',paid:'Paid',unpaid:'Unpaid',varies:'Pay varies'};
const CITL={any:'Open to everyone',us:'US citizens and residents',intl:'International students'};
const WH={campus:'On campus','palo-alto':'Palo Alto & Menlo Park',peninsula:'Peninsula',bay:'Bay Area',remote:'Remote',flex:'Flexible location',national:'Outside the Bay Area'};
const SRC={Stanford:'Stanford',YC:'Y Combinator',VC:'Venture firm','Palo Alto':'Palo Alto employer',Community:'Student-submitted',National:'National'};
const SCOPE_L={near:'Near Stanford',bay:'Whole Bay Area',all:'Everywhere'};
const SCOPE_W={near:['campus','palo-alto','peninsula','remote','flex'],bay:['campus','palo-alto','peninsula','remote','flex','bay'],all:null};
const PROX={campus:2,'palo-alto':2,peninsula:1.5,remote:1,flex:1,bay:.5,national:0};
const GOALS={visitors:100,contributors:40,verified:60,noms:30,second:15,clicks:25};
const CHECKED='2026-12-19';

/* ---------- catalog ---------- */
const mk=o=>({reqs:[],tags:[],levels:['all'],citizen:'any',pay:'varies',where:'flex',closes:'',checked:'',feed:false,stanfordOnly:false,timing:'',summary:'',link:'',src:'Stanford',source:'curated',...o});
const STANFORD=[
 mk({id:'s-cq',title:'Haas Center Cardinal Quarter Fellowship',org:'Haas Center for Public Service',kind:'fellowship',levels:['ug'],tags:['nonprofit','policy','education'],pay:'funded',where:'flex',timing:'Most summer deadlines fall in late January or early February 2027',link:'https://solo.stanford.edu/programs/haas-center-cardinal-quarter-fellowship',summary:'Design a full-time public service summer in the US with a $7,500 base stipend. The Cardinal Quarter hub lists 500+ opportunities across nearly 30 campus partners.',reqs:['Continuing undergraduates','Financial aid and supplemental funding available to students who qualify'],stanfordOnly:true,checked:CHECKED}),
 mk({id:'s-cssg',title:'CS+Social Good Summer Fellowship',org:'Haas Center and CS+Social Good',kind:'fellowship',levels:['ug'],tags:['tech','nonprofit','ai'],pay:'funded',where:'flex',closes:'2027-02-02',link:'https://solo.stanford.edu/programs/cssocial-good-fellowship',summary:'Work with an organization using technology on societal challenges, self-designed or pre-arranged, with a $7,500 base stipend.',reqs:['Self-designed placements open to frosh through juniors; pre-arranged ones also to seniors'],stanfordOnly:true,checked:CHECKED}),
 mk({id:'s-socialE',title:'Social E Fellowship',org:'Haas Center for Public Service',kind:'fellowship',levels:['ug'],tags:['startups','nonprofit'],pay:'funded',where:'flex',timing:'Cardinal Quarter summer deadlines are mostly early February 2027',link:'https://solo.stanford.edu/programs/social-e-fellowship',summary:'Nine weeks full-time in social entrepreneurship with an established social entrepreneur as your mentor. $7,500 base stipend.',stanfordOnly:true,checked:CHECKED}),
 mk({id:'s-edu',title:'Education Partnerships Fellowship',org:'Haas Center Education Partnerships',kind:'fellowship',levels:['ug','ct'],tags:['education','nonprofit'],pay:'funded',where:'peninsula',closes:'2027-02-09',link:'https://solo.stanford.edu/programs/education-partnerships-fellowship',summary:'About 10 weeks of full-time youth work with local partners such as San Mateo County Libraries and Menlo-Atherton High School. $8,000 stipend.',reqs:['Open to frosh through seniors and co-terms'],stanfordOnly:true,checked:CHECKED}),
 mk({id:'s-law',title:'Public Interest Law Fellowships',org:'Haas Center for Public Service',kind:'fellowship',levels:['ug'],tags:['law','nonprofit','policy'],pay:'funded',where:'flex',closes:'2027-02-02',link:'https://solo.stanford.edu/programs/public-interest-law-fellowships',summary:'Nine weeks full-time at a US public interest organization of your choice. Four fellows are designated Liman Fellows.',reqs:['Open to frosh, sophomores and juniors'],stanfordOnly:true,checked:CHECKED}),
 mk({id:'s-longevity',title:'Roland Longevity Fellowships',org:'Haas Center for Public Service',kind:'fellowship',levels:['ug'],tags:['health','nonprofit','research'],pay:'funded',where:'flex',closes:'2027-02-02',link:'https://solo.stanford.edu/programs/roland-longevity-fellowships',summary:'Serve long-lived adults or research aging for nine weeks, with a $7,500 base stipend.',reqs:['Open to frosh, sophomores and juniors'],stanfordOnly:true,checked:CHECKED}),
 mk({id:'s-risingbird',title:'Rising Bird Fellows',org:'Stanford Career Education',kind:'fellowship',levels:['ug'],tags:['startups','venture','nonprofit'],pay:'funded',where:'flex',timing:'Separate windows for Winter, Spring and Summer. Spring decisions come by March 12',link:'https://careered.stanford.edu/jobs-internships/get-funded-unpaid-internships',summary:'Stipends for qualifying unpaid internships: up to $7,500 for summer and $2,815 for winter or spring, plus up to $1,000 more in the highest-cost cities. Prioritizes the highest financial need. Pairs well with unpaid VC fellowships.',stanfordOnly:true,checked:CHECKED}),
 mk({id:'s-doerr',title:'Summer undergraduate research in sustainability (HI-SURF, MUIR, SUPER)',org:'Stanford Doerr School of Sustainability',kind:'program',levels:['ug'],tags:['climate','science','research'],pay:'funded',where:'campus',closes:'2027-02-11',link:'https://sustainability.stanford.edu/admissions-and-education/student-experience/undergraduate-research-opportunities/',summary:'Funded summer research with Stanford faculty in Earth, environment, energy, oceans and engineering.',reqs:['Stanford students only for these three programs'],stanfordOnly:true,checked:CHECKED}),
 mk({id:'s-spi',title:'Sustainability Pathways Internships',org:'Stanford Doerr School of Sustainability',kind:'internship',levels:['ug','ct','gr'],tags:['climate','science','policy'],pay:'paid',where:'flex',timing:'Summer 2027 openings are posted from December 2026',link:'https://spi.stanford.edu/apply',summary:'Paid summer internships with companies, NGOs and agencies. Stanford programs placed 216 students in paid sustainability internships in 2026.',reqs:['Undergrad, co-term, master’s and PhD students'],stanfordOnly:true,checked:CHECKED}),
 mk({id:'s-hai-ra',title:'HAI student research assistant roles',org:'Stanford HAI',kind:'program',levels:['ug','ct','gr'],tags:['ai','research','policy'],pay:'varies',where:'campus',timing:'Rolling',link:'https://hai.stanford.edu/research/research-opportunities',summary:'Research assistant positions across HAI programs, including the AI Index and the Digital Economy Lab.',reqs:['Stanford students only'],stanfordOnly:true,checked:CHECKED}),
 mk({id:'s-hai-ethics',title:'Tech Ethics & Policy Summer Fellowship (undergraduates)',org:'Stanford HAI and McCoy Center for Ethics in Society',kind:'fellowship',levels:['ug'],tags:['ai','policy','law'],pay:'funded',where:'national',timing:'9 to 10 weeks. Past placements have been in Washington, DC',link:'https://hai.stanford.edu/policy/student-opportunities/tech-ethics-policy-fellowships',summary:'Place technical students in government and civil society to work on AI policy. The 2027 graduate track is not running.',stanfordOnly:true,checked:CHECKED}),
 mk({id:'s-ssfp',title:'Stanford Summer Fellows Program',org:'Stanford',kind:'program',levels:['ug'],tags:['research','education'],pay:'funded',where:'campus',timing:'2027 application opens in winter',link:'https://summerfellows.stanford.edu/',summary:'Residential summer cohort doing introductory research with a faculty member. Tuition, housing and dining are covered, plus a stipend.',reqs:['Rising sophomores and first-year transfers'],stanfordOnly:true,checked:CHECKED}),
 mk({id:'s-mayfield',title:'Mayfield Fellows Program',org:'Stanford Technology Ventures Program',kind:'fellowship',levels:['ug','ct'],tags:['startups','tech','venture'],pay:'paid',where:'bay',closes:'2026-10-25',timing:'2027 cohort closed Oct 25, 2026. Watch for the next cycle',link:'https://stvp.stanford.edu/students/fellows-programs/mayfield-fellows-program',summary:'Nine-month program with 12 fellows: coursework, VC mentorship and a paid summer inside a Bay Area startup. Alumni include founders of Instagram and Gusto.',reqs:['Active undergrad or co-term Stanford students'],stanfordOnly:true,checked:CHECKED}),
 mk({id:'s-startx',title:'StartX Accelerator',org:'StartX',kind:'accelerator',levels:['ug','ct','gr','ec'],tags:['startups'],pay:'varies',where:'palo-alto',closes:'2027-02-07',link:'https://startx.com/apply',summary:'No-fee, no-equity accelerator for Stanford founders, based at Hanover and Page Mill in Palo Alto. Summer ’27 applications are open.',reqs:['One founder with a qualifying Stanford affiliation and a significant equity stake','Qualifying: degree-seeking students, alumni with 3+ quarters, faculty, postdocs'],stanfordOnly:true,checked:CHECKED}),
 mk({id:'s-startx-sir',title:'StartX Student Immersive (Student-in-Residence)',org:'StartX',kind:'accelerator',levels:['ug','ct','gr'],tags:['startups'],pay:'varies',where:'palo-alto',timing:'Spring 2027 cohort. Check StartX for the window',link:'https://startx.com/apply',summary:'A three-day intensive plus two months of support built around class schedules, with a chance to pitch for $10K in non-dilutive funding.',reqs:['Current Stanford students or postdocs','Co-founder with a significant equity stake'],stanfordOnly:true,checked:CHECKED}),
 mk({id:'s-khs',title:'Knight-Hennessy Scholars',org:'Stanford University',kind:'scholarship',levels:['ug','gr','ec'],tags:['policy','research','nonprofit','law'],pay:'funded',where:'campus',timing:'Typically October',link:'https://knight-hennessy.stanford.edu',summary:'Fully funded graduate study at Stanford in any field, with a cross-disciplinary leadership program.'}),
 mk({id:'s-handshake',title:'Handshake for Stanford students',org:'Stanford Career Education',kind:'program',tags:[],where:'flex',feed:true,link:'https://careered.stanford.edu/',summary:'The main board where employers post internships and jobs for Stanford students. Search it for Palo Alto, Menlo Park and Stanford.',stanfordOnly:true,checked:CHECKED})
];
const YCS=[
 mk({id:'y-intern',title:'YC Summer 2027 internships',org:'Y Combinator companies',kind:'internship',levels:['ug','ct','gr'],tags:['ai','tech','startups'],pay:'paid',where:'bay',src:'YC',timing:'Summer 2027 roles. Most are open to fall or spring too',link:'https://www.ycombinator.com/internships',summary:'AI-native YC startups hiring technical students to build in person in San Francisco, with intern events at YC’s office. Pay varies by company.',checked:CHECKED}),
 mk({id:'y-palo',title:'YC startups hiring in Palo Alto',org:'Y Combinator',kind:'program',tags:['tech','startups'],where:'palo-alto',src:'YC',feed:true,link:'https://www.ycombinator.com/jobs/location/palo-alto',summary:'YC’s own job board filtered to Palo Alto: engineering, product, ops and more, including Winter and Summer 2027 internships. Founders can reach out once you make a free profile.',checked:CHECKED}),
 mk({id:'y-waas',title:'Work at a Startup',org:'Y Combinator',kind:'program',tags:['startups','tech'],where:'bay',src:'YC',feed:true,link:'https://www.workatastartup.com/jobs',summary:'Roles at over 1,000 vetted, funded YC startups. Filter by location and by internship.',checked:CHECKED}),
 mk({id:'y-astranis',title:'Astranis summer and winter 2027 internships',org:'Astranis (YC W16)',kind:'internship',levels:['ug','ct','gr'],tags:['science','tech'],pay:'paid',where:'bay',src:'YC',timing:'Summer and Winter 2027 roles',link:'https://www.ycombinator.com/jobs/role/science/san-francisco-bay-area',summary:'Satellite company with many intern roles: propulsion and harness manufacturing, FPGA, software-defined radio, backend software, test and technical project management.',checked:CHECKED}),
 mk({id:'y-preload',title:'Summer 2027 intern, any team',org:'Preload (YC F26)',kind:'internship',levels:['ug','ct','gr'],tags:['ai','science','research','tech'],pay:'varies',where:'bay',src:'YC',link:'https://www.ycombinator.com/companies/preload/jobs/VVPxmeH-summer-2027-intern-any-team',summary:'Wearable sensor data for robotics. Interns can join biosignal ML, robotics, sensor engineering, software or mechanical design teams. Early in-person team in San Francisco.',reqs:['Apply with a 1-minute intro video and a 3-minute project video'],checked:CHECKED})
];
const VCS=[
 mk({id:'v-smn',title:'Venture Capital Intern, Summer 2027',org:'SMN Ventures',kind:'internship',levels:['ug','ct','gr'],tags:['venture','startups','finance'],pay:'paid',where:'palo-alto',src:'VC',closes:'2027-03-31',timing:'June 1 to Aug 21, 2027. $19.25–$24.25 an hour',link:'https://smnventures.com/careers/venture-capital-intern',summary:'Paid summer internship at a founder-funded venture studio and investor. Hybrid in New York or Palo Alto, in office Monday to Thursday.',checked:CHECKED}),
 mk({id:'v-pear',title:'Pear Fellows',org:'Pear VC',kind:'fellowship',levels:['ug','ct','gr'],tags:['venture','startups'],pay:'unpaid',where:'palo-alto',src:'VC',closes:'2026-08-09',timing:'2026–27 cohort closed Aug 9, 2026. Watch for the next cycle',link:'https://pear.vc/fellows/',summary:'About a year of apprenticeship with a seed-stage firm in Menlo Park. Fellows act as campus scouts that feed PearX. Mostly credential-based.',reqs:['Undergrad, MBA and PhD students'],checked:CHECKED}),
 mk({id:'v-p7',title:'Venture Capital Graduate Internship, Summer 2027',org:'Prosperity7 Ventures (Aramco)',kind:'internship',levels:['gr','ct'],tags:['venture','finance','tech'],pay:'varies',where:'palo-alto',src:'VC',timing:'Summer 2027, on site in Palo Alto',link:'',summary:'Supports deal execution, market and competitor analysis for a $3bn+ venture fund. Search the title on Aramco Americas careers.',reqs:['Graduate students'],checked:CHECKED}),
 mk({id:'v-rh',title:'Investment Analyst Intern, Robinhood Ventures',org:'Robinhood',kind:'internship',levels:['ug','ct','gr'],tags:['venture','finance'],pay:'paid',where:'palo-alto',src:'VC',timing:'Summer 2027. About $38 an hour, in office 3+ days a week in Menlo Park',link:'https://careers.robinhood.com',summary:'Research markets, evaluate deals and build diligence models on the Robinhood Ventures team.',reqs:['Confirm degree requirements on the posting. A separate MBA role exists'],checked:CHECKED}),
 mk({id:'v-a16z',title:'a16z portfolio internships',org:'Andreessen Horowitz portfolio',kind:'program',tags:['tech','startups','ai'],where:'bay',src:'VC',feed:true,link:'https://jobs.a16z.com/jobs?jobTypes=Intern',summary:'Intern roles across the a16z portfolio. These are at portfolio companies, not the firm.',checked:CHECKED}),
 mk({id:'v-khosla',title:'Khosla Ventures portfolio jobs',org:'Khosla Ventures',kind:'program',tags:['ai','climate','health','startups'],where:'bay',src:'VC',feed:true,link:'https://jobs.khoslaventures.com/jobs',summary:'Open roles across the Khosla portfolio. The firm’s office is on Sand Hill Road.',checked:CHECKED}),
 mk({id:'v-greylock',title:'Greylock portfolio jobs',org:'Greylock',kind:'program',tags:['tech','startups','ai'],where:'bay',src:'VC',feed:true,link:'https://jobs.greylock.com/jobs',summary:'Open roles across the Greylock portfolio. The firm is at 2550 Sand Hill Road.',checked:CHECKED}),
 mk({id:'v-kp',title:'Kleiner Perkins portfolio jobs',org:'Kleiner Perkins',kind:'program',tags:['tech','startups','health'],where:'bay',src:'VC',feed:true,link:'https://jobs.kleinerperkins.com/jobs',summary:'Open roles across the Kleiner Perkins portfolio. Kleiner opened the first venture office on Sand Hill Road in 1972.',checked:CHECKED}),
 mk({id:'v-nea',title:'NEA portfolio jobs',org:'New Enterprise Associates',kind:'program',tags:['tech','health','startups'],where:'bay',src:'VC',feed:true,link:'https://careers.nea.com/jobs',summary:'Open roles across the NEA portfolio. The firm is at 2855 Sand Hill Road.',checked:CHECKED}),
 mk({id:'v-sequoia',title:'Sequoia portfolio jobs',org:'Sequoia Capital',kind:'program',tags:['tech','startups','ai'],where:'bay',src:'VC',feed:true,link:'https://jobs.sequoiacap.com/jobs',summary:'Open roles across the Sequoia portfolio.',checked:CHECKED})
];
const LOCAL=[
 mk({id:'p-xai',title:'Software Engineering Internship or Co-op, Summer 2027',org:'xAI',kind:'internship',levels:['ug','ct','gr'],tags:['ai','tech'],pay:'paid',where:'palo-alto',src:'Palo Alto',link:'https://x.ai/careers',summary:'Listed in Palo Alto for Summer 2027. Spotted on internship trackers, so confirm on the careers page.',checked:CHECKED}),
 mk({id:'p-tesla',title:'Tesla software and data intern roles',org:'Tesla',kind:'internship',levels:['ug','ct','gr'],tags:['tech','ai'],pay:'paid',where:'palo-alto',src:'Palo Alto',link:'https://www.tesla.com/careers',summary:'Palo Alto roles seen on trackers: Linux update systems, Robotaxi experience, vehicle UI and fleet data for self-driving. Confirm on the careers page.',checked:CHECKED}),
 mk({id:'p-rivian',title:'Software Engineer Intern, AI Platform and Autonomy',org:'Rivian',kind:'internship',levels:['ug','ct','gr'],tags:['ai','tech'],pay:'paid',where:'palo-alto',src:'Palo Alto',link:'https://rivian.com/careers',summary:'Palo Alto-based role seen on trackers, plus a Spring 2027 ML compilers co-op. Confirm on the careers page.',checked:CHECKED}),
 mk({id:'p-goaly',title:'Applied AI Engineer Intern',org:'Goaly',kind:'internship',levels:['ug','ct','gr'],tags:['ai','tech'],pay:'varies',where:'palo-alto',src:'Palo Alto',link:'https://github.com/SimplifyJobs/Summer2027-Internships',summary:'Palo Alto startup role for bachelor’s or master’s students, posted Dec 2026. Find it on the Simplify list.',checked:CHECKED}),
 mk({id:'p-pebl',title:'DevSecOps Intern',org:'Pebl',kind:'internship',levels:['ug','ct'],tags:['tech'],pay:'varies',where:'palo-alto',src:'Palo Alto',link:'https://github.com/SimplifyJobs/Summer2027-Internships',summary:'Palo Alto small-firm role open to any undergraduate, seen on a tracker in Dec 2026. Confirm on the company site.',checked:CHECKED}),
 mk({id:'p-geico',title:'Software and AI Intern',org:'GEICO',kind:'internship',levels:['ug','ct','gr'],tags:['tech','ai'],pay:'paid',where:'palo-alto',src:'Palo Alto',link:'https://github.com/vanshb03/Summer2027-Internships',summary:'Summer 2027 role listed in Palo Alto, New York or Bethesda. Find it on the Summer 2027 tracker.',checked:CHECKED})
];
/* name|title|org|kind|levels|citizen|tags|pay|timing|link|summary  (national, shown only under "Everywhere") */
const RAW=[
['yc','Y Combinator batch','Y Combinator','accelerator','all','any','startups,tech','funded','Several batches a year','https://www.ycombinator.com/apply','Investment and a three-month program for early-stage founders. No degree or student status required.'],
['thiel','Thiel Fellowship','Thiel Foundation','fellowship','hs,ug','any','startups,science,tech','funded','Rolling cycles','https://thielfellowship.org','A two-year grant for young people, 22 or under, who build or research something instead of finishing a degree.'],
['rhodes','Rhodes Scholarship','Rhodes Trust','scholarship','ug,ec','any','policy,research,nonprofit','funded','Typically fall','https://www.rhodeshouse.ox.ac.uk','Fully funded postgraduate study at Oxford. Eligibility depends on your country or constituency.'],
['marshall','Marshall Scholarship','Marshall Aid Commemoration Commission','scholarship','ug,ec','us','policy,research,arts','funded','Typically fall','https://www.marshallscholarship.org','Graduate study at any UK university for US citizens.'],
['gates','Gates Cambridge Scholarship','Gates Cambridge Trust','scholarship','ug,gr,ec','any','research,science,nonprofit','funded','Typically fall','https://www.gatescambridge.org','Full-cost postgraduate study at Cambridge. Not open to UK citizens.'],
['fulbright','Fulbright U.S. Student Program','U.S. Department of State','fellowship','ug,gr,ec','us','research,education,policy','funded','Typically October','https://us.fulbrightonline.org','Funded study, research or teaching abroad for US citizens.'],
['truman','Truman Scholarship','Truman Foundation','scholarship','ug','us','policy,nonprofit,law','funded','Typically early in the year','https://www.truman.gov','Graduate funding and a leadership network for juniors committed to public service.'],
['goldwater','Goldwater Scholarship','Goldwater Foundation','scholarship','ug','us','science,research,tech','funded','Typically early in the year','https://goldwaterscholarship.gov','Scholarship for sophomores and juniors in natural sciences, mathematics and engineering.'],
['schwarzman','Schwarzman Scholars','Schwarzman Scholars','scholarship','ug,ec','any','policy,finance,research','funded','Typically fall','https://www.schwarzmanscholars.org','A fully funded master’s in global affairs at Tsinghua University in Beijing.'],
['echo','Echoing Green Fellowship','Echoing Green','fellowship','all','any','nonprofit,startups','funded','Typically fall','https://echoinggreen.org','Seed funding and support for emerging social entrepreneurs.'],
['soros','Soros Fellowship for New Americans','PD Soros Fellowships','fellowship','ug,gr,ec','us','policy,research,arts,law','funded','Typically fall','https://www.pdsoros.org','Graduate funding for immigrants and children of immigrants in the US.'],
['ev','Emergent Ventures','Mercatus Center','fellowship','all','any','startups,research,policy,tech','funded','Rolling','https://www.mercatus.org/emergent-ventures','Fast grants for people with ideas that could improve society. Open to anyone.'],
['drf','Dorm Room Fund','Dorm Room Fund','program','ug,gr','any','venture,startups','varies','Varies by chapter','https://www.dormroomfund.com','A student-run venture fund that invests in student founders and trains student investors.'],
['step','Google STEP','Google','internship','ug','any','tech,ai','paid','Typically fall and winter','https://buildyourfuture.withgoogle.com','A software engineering internship designed for first- and second-year undergraduates.'],
['explore','Microsoft Explore','Microsoft','internship','ug','any','tech','paid','Typically fall','https://careers.microsoft.com','A summer internship for first- and second-year undergraduates exploring software engineering and program management.'],
['nasa','NASA internships','NASA','internship','hs,ug,gr','us','science,tech,research','paid','Terms open each season','https://intern.nasa.gov','Project-based internships across NASA centers for students.'],
['reu','NSF REU sites','National Science Foundation','internship','ug','us','science,research','paid','Varies by site, often winter','https://www.nsf.gov','Paid summer research at universities. Each REU site runs its own application and most require US citizenship or residency.'],
['grfp','NSF Graduate Research Fellowship','National Science Foundation','fellowship','ug,gr,ec','us','science,research','funded','Typically October','https://www.nsfgrfp.org','Three years of funding for graduate study in STEM fields.'],
['hertz','Hertz Fellowship','Hertz Foundation','fellowship','ug,gr','us','science,tech,research','funded','Typically fall','https://www.hertzfoundation.org','Graduate funding for PhD students in applied science, math and engineering.'],
['boren','Boren Awards','Boren Awards','scholarship','ug,gr','us','policy,education','funded','Typically winter','https://www.borenawards.org','Funding to study languages critical to US national security abroad.'],
['cls','Critical Language Scholarship','U.S. Department of State','program','ug,gr','us','education,policy','funded','Typically fall','https://clscholarship.org','Fully funded summer language study abroad.'],
['gilman','Gilman Scholarship','U.S. Department of State','scholarship','ug','us','education','funded','Typically spring and fall','https://www.gilmanscholarship.org','Study abroad funding for undergraduates who receive Pell Grants.'],
['udall','Udall Scholarship','Udall Foundation','scholarship','ug','us','climate,policy,health','funded','Typically early spring','https://www.udall.gov','Scholarship for sophomores and juniors committed to the environment, tribal public policy or Native health care.'],
['mlh','MLH Fellowship','Major League Hacking','program','all','any','tech','varies','Several cohorts a year','https://fellowship.mlh.io','A remote, project-based software fellowship, including open-source tracks.'],
['outreachy','Outreachy','Software Freedom Conservancy','internship','all','any','tech','paid','Two rounds a year','https://www.outreachy.org','Paid remote open-source internships for people underrepresented in tech.'],
['gsoc','Google Summer of Code','Google','program','all','any','tech','paid','Typically spring','https://summerofcode.withgoogle.com','Stipended open-source work for new contributors.'],
['mastercard','Mastercard Foundation Scholars Program','Mastercard Foundation','scholarship','ug,gr','intl','education,nonprofit','funded','Varies by partner university','https://mastercardfdn.org','Scholarships for academically talented students from Africa with leadership potential.'],
['chevening','Chevening Scholarships','UK Foreign, Commonwealth & Development Office','scholarship','ug,gr,ec','intl','policy,research','funded','Typically fall','https://www.chevening.org','A one-year master’s at a UK university for future leaders from eligible countries outside the UK.']
];
const NATIONAL=RAW.map(r=>mk({id:'c-'+r[0],title:r[1],org:r[2],kind:r[3],levels:r[4].split(','),citizen:r[5],tags:r[6].split(','),pay:r[7],timing:r[8],link:r[9],summary:r[10],where:'national',src:'National'}));
const CATALOG=[...STANFORD,...YCS,...VCS,...LOCAL,...NATIONAL];

const EXAMPLE=`Operations Intern (Summer 2027) — Example Labs

Example Labs is a seed-stage robotics startup in Palo Alto, CA, backed by a Sand Hill Road venture firm. We're hiring one operations intern for 12 weeks this summer. The role pays $32 an hour.

Who can apply: current undergraduate or co-term students. Applicants must be authorized to work in the U.S. and able to be on site in Palo Alto four days a week. Experience with spreadsheets or SQL is preferred.

Applications are due March 14. Apply at https://example.com/example-labs-intern`;

/* ---------- state ---------- */
const newDraft=()=>({raw:'',link:'',f:null,f0:'',method:'',reason:'',step:'paste',passedId:'',dup:''});
const newNom=()=>({oppId:'',friend:'',note:'',msg:'',id:'',link:''});
const S={view:'pass',ref:'',nomId:'',arrival:{via:'organic',viaId:''},scope:'near',
  loaded:{},opps:[],verifs:[],noms:[],members:[],clicks:[],flags:[],visits:[],opens:[],teamName:'',listId:'',
  me:{level:'',citizen:'',interests:[],school:''},hasProfile:false,
  draft:newDraft(),nomForm:newNom(),why:{},board:{q:'',kind:'',src:'',fit:false,noFeed:false},linkName:'',
  mode:'connecting',ai:false,aiNote:'',readOnly:false,owner:false,busy:'',justPassed:false,dirty:false,focusMain:true};
let store=null,localAd=null,profileAd=null,profileCol='profile',uid='',visitDone=false,ready=Promise.resolve();
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sid=s=>String(s).replace(/[^A-Za-z0-9_\-.~:@+]/g,'-');
const h32=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const listOf=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const safeUrl=s=>{try{const u=new URL(String(s||'').trim());return u.protocol==='https:'?u.href:''}catch{return ''}};
const ago=t=>{if(!t)return 'never';const d=Math.floor((Date.now()-t)/864e5);return d<1?'today':d===1?'yesterday':d+' days ago'};
const fmt=iso=>{try{return new Date(iso+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})}catch{return iso}};
const endOf=iso=>new Date(iso+'T23:59:59').getTime();
const pastDue=o=>!!o.closes&&endOf(o.closes)<Date.now();
const daysLeft=o=>Math.ceil((endOf(o.closes)-Date.now())/864e5);
const baseUrl=()=>location.href.split('#')[0];
const LVW={ug:'undergrad',ct:'co-term',gr:'grad student',ec:'alum'};
const who=()=>'a Stanford '+(LVW[S.me.level]||'student')+((S.me.school||'').trim()?` (${S.me.school.trim().slice(0,30)})`:'');
const cap=x=>x.charAt(0).toUpperCase()+x.slice(1);
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),3800)}
const lsGet=k=>{try{return localStorage.getItem(k)}catch{return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};

/* ---------- storage adapters ---------- */
function makeLocal(){
  let data={};try{data=JSON.parse(lsGet('pio-local-v1')||'{}')}catch{}
  const subs={};const save=()=>lsSet('pio-local-v1',JSON.stringify(data));
  const list=c=>Object.entries(data[c]||{}).map(([id,v])=>({id,...v}));
  const emit=c=>(subs[c]||[]).forEach(f=>f(list(c)));
  return{
    sub(c,cb){(subs[c]=subs[c]||[]).push(cb);setTimeout(()=>cb(list(c)),0)},
    async set(c,id,v){(data[c]=data[c]||{})[id]=v;save();emit(c)},
    async update(c,id,v){const cur=(data[c]||{})[id];if(!cur)throw{message:'Not found'};data[c][id]={...cur,...v};save();emit(c)},
    async get(c,id){const v=(data[c]||{})[id];return v?{id,...v}:null}
  };
}
const COLS=['opps','verifs','noms','members','clicks','flags','visits','opens'];
function makeApi(){
  const cache={},subs={};let started=false;
  const emit=c=>(subs[c]||[]).forEach(f=>f(cache[c]||[]));
  async function pull(){
    try{
      const r=await fetch('/api/data',{cache:'no-store'});if(!r.ok)throw new Error('load');
      const d=await r.json();COLS.forEach(c=>{cache[c]=d[c]||[];emit(c)});
      if(S.mode!=='shared'){S.mode='shared';renderChrome()}
    }catch{S.mode='error';renderChrome()}
  }
  function apply(c,doc){
    const a=cache[c]||(cache[c]=[]),i=a.findIndex(x=>x.id===doc.id);
    if(i>-1)a[i]={...a[i],...doc};else a.unshift(doc);
    emit(c);
  }
  async function write(c,id,v,op){
    const r=await fetch('/api/write',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({col:c,id,op,data:v})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok)throw{message:j.error||'Request failed',status:r.status};
    if(j.doc)apply(c,j.doc);
    return j;
  }
  return{
    sub(c,cb){
      (subs[c]=subs[c]||[]).push(cb);
      if(!started){started=true;pull();setInterval(pull,20000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)pull()})}
    },
    set:(c,id,v)=>write(c,id,v,'set'),
    update:(c,id,v)=>write(c,id,v,'update'),
    async get(c,id){return(cache[c]||[]).find(x=>x.id===id)||null}
  };
}
async function initRuntime(){
  localAd=makeLocal();
  let me=null;
  try{const r=await fetch('/api/me',{cache:'no-store'});if(r.ok)me=await r.json()}catch{}
  if(me&&me.uid){store=makeApi();S.mode='shared';uid=sid(me.uid);S.ai=!!me.ai}
  else{let anon=lsGet('pio-anon');if(!anon){anon='a-'+Math.random().toString(36).slice(2,10);lsSet('pio-anon',anon)}store=localAd;S.mode='local';uid=sid(anon)}
  profileAd=localAd;profileCol='profile';
  try{let p=await profileAd.get(profileCol,'profile');if(!p){try{p=JSON.parse(lsGet('pio-profile')||'null')}catch{}}if(p&&p.level){S.me={level:p.level||'',citizen:p.citizen||'',interests:p.interests||[],school:p.school||''};S.hasProfile=true}}catch{}
  COLS.forEach(c=>store.sub(c,list=>{S[c]=list;S.loaded[c]=true;onData(c)}));
}
function onData(c){
  if(c==='visits'&&!visitDone&&!S.readOnly){visitDone=true;
    if(!S.visits.some(v=>v.id===uid))store.set('visits',uid,{at:Date.now(),via:S.arrival.via}).catch(()=>{})}
  if(c==='noms'&&S.arrival.via==='nom'&&!S.arrival.viaUser){const n=S.noms.find(x=>x.id===S.arrival.viaId);if(n)S.arrival.viaUser=n.from}
  renderChrome();refresh();
}

/* ---------- data helpers ---------- */
const allOpps=()=>[...CATALOG,...S.opps.map(o=>({...mk({}),...o,source:'community',src:'Community',where:o.where||'flex',levels:o.levels||['all'],tags:o.tags||[],reqs:o.reqs||[]}))];
const oppById=id=>allOpps().find(o=>o.id===id);
const inScope=o=>{const w=SCOPE_W[S.scope];return !w||w.includes(o.where)};
function vstat(id){
  const vs=S.verifs.filter(v=>v.oppId===id);
  let open=vs.filter(v=>v.status==='open').length,closed=vs.filter(v=>v.status==='closed').length,last=Math.max(0,...vs.map(v=>v.at||0));
  const c=S.opps.find(o=>o.id===id);if(c){open+=1;last=Math.max(last,c.createdAt||0)}
  return{open,closed,last,mine:vs.find(v=>v.by===uid)}
}
const isClosed=id=>{const v=vstat(id);return v.closed>=2&&v.closed>v.open};
function eligible(o,p){
  if(!p.level)return false;
  const lv=o.levels;
  const okLevel=lv.includes('all')||(p.level==='ct'?(lv.includes('ug')||lv.includes('gr')||lv.includes('ct')):lv.includes(p.level));
  if(!okLevel)return false;
  if(o.citizen==='us'&&p.citizen!=='us')return false;
  if(o.citizen==='intl'&&p.citizen==='us')return false;
  return true;
}
function matches(){
  const p=S.me;if(!p.level||!p.citizen)return[];
  const mine=new Set(S.opps.filter(o=>o.addedBy===uid).map(o=>o.id));
  const flagged=new Set(S.flags.filter(f=>f.by===uid).map(f=>f.oppId));
  return allOpps().filter(o=>!mine.has(o.id)&&!flagged.has(o.id)&&!isClosed(o.id)&&!pastDue(o)&&inScope(o)&&eligible(o,p))
    .map(o=>({o,score:2*o.tags.filter(t=>p.interests.includes(t)).length+(PROX[o.where]||0)+(o.src==='Stanford'?.5:0)-(o.feed?1.5:0)+(o.levels.includes('all')?0:1)+(o.closes&&daysLeft(o)<=30?.5:0)+(h32(o.id+uid)%100)/1000}))
    .sort((a,b)=>b.score-a.score).map(x=>x.o);
}
function credits(){
  const mine=S.opps.filter(o=>o.addedBy===uid);
  const verifs=Math.min(5,S.verifs.filter(v=>v.by===uid).length);
  const myNoms=S.noms.filter(n=>n.from===uid);
  const claimed=myNoms.filter(n=>n.status==='claimed').length;
  const friends=new Set([...myNoms.filter(n=>n.status==='claimed').map(n=>n.claimedBy),...S.members.filter(m=>m.via==='nom'&&m.viaUser===uid).map(m=>m.id)]);
  const friendContrib=[...friends].filter(f=>f&&S.opps.some(o=>o.addedBy===f)).length;
  const base=mine.length?3+2*(mine.length-1):0;
  return{mine,free:2,base,verifs,claimed,friendContrib,total:2+base+verifs+2*claimed+3*friendContrib};
}
const STOP=new Set(['the','and','for','program','programs','fellowship','scholarship','scholarships','internship','internships','summer','students','student','of','at','in','a','to','open','intern']);
const toks=s=>new Set(String(s).toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>2&&!STOP.has(w)));
function findDup(f){
  const a=toks(f.title+' '+f.org);let lk=null;try{lk=f.link?new URL(f.link):null}catch{}
  for(const o of allOpps()){
    if(lk&&o.link){try{const u=new URL(o.link);const p1=u.pathname.replace(/\/$/,''),p2=lk.pathname.replace(/\/$/,'');if(u.host===lk.host&&p1===p2&&p2.length>1)return o}catch{}}
    const b=toks(o.title+' '+o.org);const inter=[...a].filter(x=>b.has(x)).length;const uni=new Set([...a,...b]).size;
    if(uni&&a.size&&inter/uni>=.6)return o;
  }
  return null;
}

/* ---------- extraction ---------- */
const KW={tech:/software|engineer|coding|developer|computer science|\btech/i,ai:/\bAI\b|machine learning|artificial intelligence|\bML\b/,startups:/startup|founder|entrepreneur/i,venture:/venture|\bVC\b|investing/i,policy:/policy|government|public service|civic/i,science:/science|laborator|\bSTEM\b|biolog|chemistr|physics|robotic/i,health:/health|medic|clinical/i,climate:/climate|environment|sustainab|energy/i,media:/journalis|media|reporting/i,arts:/\barts?\b|music|film|creative/i,nonprofit:/nonprofit|non-profit|social impact|community|social entrepreneur/i,finance:/finance|banking|economics/i,education:/education|teaching|tutor|study abroad|language/i,design:/\bdesign|\bUX\b/i,law:/\blaw\b|legal|attorney/i,research:/research|\blab\b|academic|thesis/i};
const pick=(v,arr,d)=>arr.includes(v)?v:d;
const MONTHS={jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11};
function parseDeadline(str){
  const m=String(str||'').match(/(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})(?:,?\s+(\d{4}))?/i);if(!m)return '';
  const mo=MONTHS[m[1].toLowerCase()],d=+m[2];let y=m[3]?+m[3]:new Date().getFullYear();
  let dt=new Date(Date.UTC(y,mo,d,12));if(!m[3]&&dt.getTime()<Date.now())dt=new Date(Date.UTC(y+1,mo,d,12));
  return dt.toISOString().slice(0,10);
}
function norm(x){x=x||{};
  const lv=(Array.isArray(x.levels)?x.levels:[]).filter(v=>['hs','ug','ct','gr','ec','all'].includes(v));
  const cl=String(x.closes||'').trim();
  return{title:String(x.title||'').trim().slice(0,120),org:String(x.org||'').trim().slice(0,80),kind:pick(x.kind,KINDS,'program'),
    summary:String(x.summary||'').trim().slice(0,240),levels:lv.length?(lv.includes('all')?['all']:[...new Set(lv)]):['all'],
    citizen:pick(x.citizen,['any','us','intl'],'any'),tags:[...new Set((Array.isArray(x.tags)?x.tags:[]).filter(t=>TAGS.includes(t)))].slice(0,5),
    pay:pick(x.pay,Object.keys(PAYS),'varies'),timing:String(x.timing||'').trim().slice(0,80),link:safeUrl(x.link),
    where:pick(x.where,Object.keys(WH),'flex'),stanfordOnly:x.stanfordOnly===true,closes:/^\d{4}-\d{2}-\d{2}$/.test(cl)?cl:'',
    reqs:(Array.isArray(x.reqs)?x.reqs:[]).map(s=>String(s).trim().slice(0,140)).filter(Boolean).slice(0,4)};
}
function ruleExtract(raw){
  const text=raw.trim();const lines=text.split(/\n+/).map(s=>s.trim()).filter(Boolean);
  const title=(lines[0]||'').replace(/^(title|position|role)\s*:\s*/i,'').split(/\s[—–|-]\s/)[0].slice(0,110);
  let org='';const om=text.match(/(?:company|organi[sz]ation|sponsor|host)\s*:\s*(.+)/i)||(lines[0]||'').match(/\s[—–|-]\s(.+)$/)||text.match(/\b(?:The\s)?((?:[A-Z][\w&.'-]*\s){1,4}(?:Institute|Foundation|Fund|Lab|Labs|University|Company|Inc\.?|Center|Trust))/);
  if(om)org=om[1].trim().slice(0,80);
  const dm=text.match(/(?:deadline|apply by|due|close[sd]?|closes)\D{0,12}((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+\d{1,2}(?:,?\s+\d{4})?)/i)||text.match(/\b((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+\d{1,2}(?:,?\s+\d{4})?)/);
  const timing=dm?dm[1]:(/rolling/i.test(text)?'Rolling':'');
  const pay=/unpaid/i.test(text)?'unpaid':/fully funded|tuition|funded/i.test(text)?'funded':/stipend|\$\s?\d|paid|salary|hourly/i.test(text)?'paid':'varies';
  const kind=/scholarship/i.test(text)?'scholarship':/fellow/i.test(text)?'fellowship':/accelerator|incubator|batch/i.test(text)?'accelerator':/intern/i.test(text)?'internship':'program';
  const levels=[];if(/undergrad|sophomore|junior|freshman|bachelor/i.test(text))levels.push('ug');if(/co-?term/i.test(text))levels.push('ct');
  if(/(?<!under)graduate|master|ph\.?d|doctoral/i.test(text))levels.push('gr');if(/recent grad|early[- ]career|new grad|entry[- ]level|alum/i.test(text))levels.push('ec');
  const citizen=/u\.?s\.?\s*(citizen|national)|permanent resident/i.test(text)?'us':'any';
  const tags=TAGS.filter(t=>KW[t]&&KW[t].test(text)).slice(0,4);
  const lm=text.match(/https?:\/\/[^\s)>\]]+/);
  let where='flex';
  if(/stanford (research park|campus)|on campus|on-campus/i.test(text))where='campus';
  else if(/palo alto|menlo park|east palo alto|sand hill/i.test(text))where='palo-alto';
  else if(/mountain view|sunnyvale|redwood city|san mateo|los altos|santa clara|cupertino|san jose|peninsula/i.test(text))where='peninsula';
  else if(/san francisco|\bSF\b|oakland|berkeley|bay area/i.test(text))where='bay';
  else if(/remote/i.test(text))where='remote';
  const sentences=text.slice(lines[0]?lines[0].length:0).split(/(?<=[.!?])\s+/).map(s=>s.replace(/\s+/g,' ').trim()).filter(Boolean);
  const reqs=sentences.filter(s=>/must|required|eligible|open to|who can apply|citizen|preferred|authorized/i.test(s)).slice(0,3).map(s=>s.replace(/^Who can apply:\s*/i,''));
  return{title,org,kind,summary:(sentences[0]||'').slice(0,220),levels,citizen,tags,pay,timing,closes:parseDeadline(timing),link:lm?lm[0].replace(/[.,;]+$/,''):'',where,stanfordOnly:/stanford (students|undergrad)|stanford only/i.test(text),reqs};
}
function copyFor(code){return({rate_limited:'Claude is rate limited right now, so the built-in rules were used.',ai_unavailable:'Claude isn’t set up here, so the built-in rules were used.'})[code]||'Claude couldn’t answer, so the built-in rules were used.'}
async function aiCall(task,payload){
  const r=await fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({task,...payload})});
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw{code:j.code||'upstream_error',status:r.status};
  return j;
}
/* ---------- actions ---------- */
async function persistProfile(){
  await ready.catch(()=>{});
  const pd={level:S.me.level,citizen:S.me.citizen,interests:S.me.interests,school:(S.me.school||'').trim().slice(0,60)};
  lsSet('pio-profile',JSON.stringify(pd));S.hasProfile=true;
  try{await profileAd.set(profileCol,'profile',pd)}catch{}
  if(S.readOnly||!store)return;
  try{
    const mine=S.members.find(m=>m.id===uid),handle=cap(who());
    if(mine){if(mine.handle!==handle)await store.update('members',uid,{handle})}
    else await store.set('members',uid,{handle,via:S.arrival.via,viaId:S.arrival.viaId||'',viaUser:S.arrival.viaUser||'',joinedAt:Date.now()});
  }catch{}
}
function profileOk(){
  if(!S.me.level||!S.me.citizen){toast('Pick your level and citizenship first.');return false}
  return true;
}
async function extractFields(){
  const d=S.draft;let f=null,method='rules';S.aiNote='';
  if(S.ai){
    try{const j=await aiCall('extract',{raw:d.raw});const r=j.json;if(r&&typeof r==='object'){r.reqs=r.requirements;f=norm(r);method='ai'}}
    catch(e){if(e&&e.status===503)S.ai=false;S.aiNote=copyFor(e&&e.code)}
  }
  if(!f||!f.title){f=norm(ruleExtract(d.raw));method='rules'}
  const ul=safeUrl(d.link);if(ul)f.link=ul;
  if(!f.title)f.title='Untitled listing';
  return{f,method};
}
async function doPass(force){
  const d=S.draft;
  if(d.raw.trim().length<30){toast('Paste the listing first. A few lines at least.');return}
  if(!profileOk())return;
  if(S.readOnly){toast('You can browse here, but only contributors can post. Ask the owner for access.');return}
  S.busy='submit';render();
  try{
    await ready.catch(()=>{});
    const key=d.raw+'|'+d.link;
    if(!d.f||d.f0!==key){const r=await extractFields();d.f=r.f;d.method=r.method;d.f0=key}
    if(!force){const dup=findDup(d.f);if(dup){d.dup=dup.id;S.busy='';render();return}}
    await persistProfile();
    const id='o-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    await store.set('opps',id,{...d.f,addedBy:uid,handle:who(),extracted:d.method,edits:0,createdAt:Date.now()});
    d.passedId=id;d.step='done';d.dup='';S.justPassed=true;S.nomForm={...newNom(),oppId:id};S.focusMain=true;
  }catch(e){toast('Couldn’t save that: '+((e&&e.message)||'try again.'))}
  S.busy='';render();
}
async function doVerify(oppId,status){
  if(S.readOnly){toast('Only contributors can verify listings.');return}
  try{await store.set('verifs',sid(oppId+'_'+uid),{oppId,by:uid,status,at:Date.now()});toast(status==='open'?'Thanks. Marked still open.':'Thanks. Marked closed.')}
  catch(e){toast('Couldn’t save that vote.')}
}
async function doMakeNom(){
  const n=S.nomForm,o=oppById(n.oppId);
  if(S.readOnly){toast('Only contributors can send invites.');return}
  try{
    await persistProfile();
    const id='n-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    const variant=h32(uid)%2?'personal':'generic';
    const link=baseUrl()+'#nom-'+id;
    const nm=n.friend.trim(),note=n.note.trim().replace(/[.!]+$/,'');
    const t=o.title+(o.org?' ('+o.org+')':'');
    const msg=variant==='personal'
      ?`${nm?nm+', ':''}${o.title}${o.org?' at '+o.org:''} made me think of you${note?' — '+note:''}. I can’t apply, so it’s yours if you want it: ${link}`
      :`Hey${nm?' '+nm:''} — I found ${t} but can’t use it, so I’m passing it on. Pass It On is where Stanford students trade opportunities they can’t take for ones they can: ${link}`;
    await store.set('noms',id,{oppId:o.id,oppTitle:o.title,oppOrg:o.org||'',oppLink:o.link||'',from:uid,fromHandle:cap(who()),friend:nm.slice(0,40),note:n.note.trim().slice(0,160),variant,status:'sent',createdAt:Date.now()});
    n.id=id;n.link=link;n.msg=msg;render();
  }catch(e){toast('Couldn’t create the invite: '+((e&&e.message)||'try again.'))}
}
async function copy(text){
  try{await navigator.clipboard.writeText(text);return true}catch{
    const ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();
    let ok=false;try{ok=document.execCommand('copy')}catch{}ta.remove();return ok}
}
async function polishNom(){
  const n=S.nomForm;if(!S.ai)return;S.busy='polish';render();
  try{const j=await aiCall('polish',{msg:n.msg});const t=(j.text||'').trim();
    if(t)n.msg=t.includes(n.link)?t:t+' '+n.link}
  catch(e){toast(copyFor(e&&e.code))}
  S.busy='';render();
}
async function doWhy(ids){
  if(!S.ai)return;S.busy='why';render();
  const p=S.me;const items=ids.slice(0,8).map(id=>{const o=oppById(id);return{id:o.id,title:o.title,org:o.org,kind:o.kind,where:WH[o.where],tags:o.tags,levels:o.levels,citizen:o.citizen,summary:o.summary}});
  try{const j=await aiCall('why',{student:{level:p.level,citizen:p.citizen,interests:p.interests},items});
    (Array.isArray(j.json)?j.json:[]).forEach(x=>{if(x&&x.id&&x.why)S.why[x.id]=String(x.why).slice(0,200)})}
  catch(e){toast(copyFor(e&&e.code))}
  S.busy='';render();
}
async function doClaim(){
  const nom=S.noms.find(n=>n.id===S.nomId);if(!nom)return;
  if(nom.from===uid){toast('That’s your own invite. Send it to your friend.');return}
  if(!profileOk())return;
  if(S.readOnly){toast('Only contributors can claim. Ask the owner for access.');return}
  S.busy='claim';render();
  try{await persistProfile();
    if(nom.status!=='claimed')await store.update('noms',nom.id,{status:'claimed',claimedBy:uid,claimedAt:Date.now()});
    toast('Claimed. Here’s what else fits you.')}
  catch(e){toast('Couldn’t claim that: '+((e&&e.message)||'try again.'))}
  S.busy='';render();
}

/* ---------- views ---------- */
const chip=(t,c='')=>`<span class="chip ${c}">${esc(t)}</span>`;
function oppChips(o){
  const near=['campus','palo-alto','peninsula'].includes(o.where);
  return [chip(SRC[o.src]||o.src,'src'),chip(WH[o.where]||'',near?'loc':''),o.feed?chip('Live job board','live'):'',o.stanfordOnly?chip('Stanford students only'):'',chip(o.kind),PAYS[o.pay]?chip(PAYS[o.pay]):'',
    chip(o.levels.includes('all')?'Any level':o.levels.map(l=>LV[l]).join(', ')),o.citizen==='any'?'':chip(CITL[o.citizen]),...(o.tags||[]).slice(0,3).map(t=>chip(t))].join('');
}
function statusLine(o){
  const v=vstat(o.id),out=[];
  if(o.closes){out.push(pastDue(o)?`<span class="st bad">Deadline passed ${fmt(o.closes)}.</span>`:`<span class="st warn">Closes ${fmt(o.closes)}${daysLeft(o)<=60?` (${daysLeft(o)} day${daysLeft(o)===1?'':'s'} left)`:''}.</span>`)}
  else if(o.timing)out.push(`<span class="st">${esc(o.timing)}.</span>`);
  if(isClosed(o.id))out.push('<span class="st bad">Students report this one is closed.</span>');
  else if(o.source==='community'&&o.handle)out.push(`<span class="st ok">Passed on by ${esc(o.handle)}. ${v.open>1?v.open+' students say it’s open. ':''}Last checked ${ago(v.last)}.</span>`);
  else if(v.open)out.push(`<span class="st ok">${v.open} student${v.open>1?'s':''} confirmed it’s open. Last checked ${ago(v.last)}.</span>`);
  else if(o.checked)out.push(`<span class="st">Details gathered ${fmt(o.checked)}. Confirm on the official page before you apply.</span>`);
  else out.push('<span class="st">Curated list. Confirm dates on the official page.</span>');
  return out.join('');
}
function reasonFor(o){
  const p=S.me,sh=(o.tags||[]).filter(t=>p.interests.includes(t));
  const loc=['campus','palo-alto','peninsula'].includes(o.where)?`${WH[o.where]}, close to campus. `:o.where==='flex'?'You choose the host, so you can stay near campus. ':'';
  return loc+(sh.length?`Matches your interest in ${listOf(sh)}. `:'')+(o.levels.includes('all')?'No level restriction.':`Open to ${o.levels.map(l=>LV[l].toLowerCase()).join(' and ')} students.`);
}
function oppCard(o,opt={}){
  const link=safeUrl(o.link);
  return `<article class="opp">
    <h3>${esc(o.title)}</h3><p class="org">${esc(o.org||'Organization not listed')}</p>
    <div class="chips">${oppChips(o)}</div>
    ${opt.why?`<p class="why">${esc(opt.why)}</p>`:''}
    ${o.summary?`<p>${esc(o.summary)}</p>`:''}
    ${(o.reqs||[]).length?`<ul>${o.reqs.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>`:''}
    ${statusLine(o)}
    <div class="row">
      ${link?`<a class="btn primary small" href="${esc(link)}" target="_blank" rel="noopener noreferrer" data-act="open" data-id="${esc(o.id)}">${o.feed?'Open the board':'Open listing'}</a>`:''}
      ${opt.fit?`<button class="btn small" data-act="flag" data-id="${esc(o.id)}">Not a fit</button>`:''}
      <button class="btn ghost small" data-act="sharelisting" data-id="${esc(o.id)}">Share</button>
      ${opt.verify?`<button class="btn ghost small" data-act="verify" data-id="${esc(o.id)}" data-s="open">Still open</button><button class="btn ghost small" data-act="verify" data-id="${esc(o.id)}" data-s="closed">Closed</button>`:''}
    </div></article>`;
}
function fld(label,id,path,val,extra=''){return `<label for="${id}">${label}</label><input id="${id}" data-f="${path}" value="${esc(val)}" ${extra}>`}
function sel(label,id,path,val,opts){return `<label for="${id}">${label}</label><select id="${id}" data-f="${path}">${opts.map(([v,t])=>`<option value="${esc(v)}"${v===val?' selected':''}>${esc(t)}</option>`).join('')}</select>`}
function chipBtns(act,items,sel,labelFn=x=>x){return `<div class="chips">${items.map(i=>`<button type="button" class="chip" data-act="${act}" data-v="${esc(i)}" aria-pressed="${sel.includes(i)}">${esc(labelFn(i))}</button>`).join('')}</div>`}
function scopeSel(id){return `<select id="${id}" data-f="scope" aria-label="Where to look" style="width:auto">${Object.entries(SCOPE_L).map(([v,t])=>`<option value="${v}"${S.scope===v?' selected':''}>${t}</option>`).join('')}</select>`}
const one=(act,pairs,cur)=>`<div class="chips" role="group">${pairs.map(([v,t])=>`<button type="button" class="chip" data-act="${act}" data-v="${v}" aria-pressed="${cur===v}">${esc(t)}</button>`).join('')}</div>`;
function intake(){
  const m=S.me;
  return `<p class="q">Where are you at Stanford?</p>${one('setlevel',[['ug','Undergrad'],['ct','Co-term'],['gr','Master’s or PhD'],['ec','Recent alum']],m.level)}
  <p class="q">Citizenship, for eligibility</p>${one('setcit',[['us','US citizen or permanent resident'],['intl','International or other']],m.citizen)}
  <p class="q">What are you into? <small>Optional. Pick a few.</small></p>${chipBtns('mytag',TAGS,m.interests)}
  ${fld('Class year or major <small>optional</small>','me-school','me.school',m.school,'maxlength="60" autocomplete="off" placeholder="’28, Symbolic Systems"')}
  <p class="hint">No name or account. Your answers stay private to you.</p>`;
}
function viewForYou(){
  const nearAll=allOpps().filter(o=>SCOPE_W.near.includes(o.where)&&!pastDue(o));
  const onCampus=nearAll.filter(o=>['campus','palo-alto'].includes(o.where)).length;
  const soon=nearAll.filter(o=>o.closes&&daysLeft(o)<=60).length;
  if(S.hasProfile){
    const left=matches().length-credits().total;
    return `<section><h2>For you</h2><p class="muted">Matched to your level and citizenship. Soon-to-close and close-to-campus ones rank first.</p>
      <div style="margin-top:1rem">${matchesBlock()}</div>
      ${bountyPanel()}<p class="hint"><a href="#mine">Edit my answers</a></p></section>`;
  }
  const closing=allOpps().filter(o=>o.closes&&!pastDue(o)&&SCOPE_W.near.includes(o.where)).sort((a,b)=>a.closes<b.closes?-1:1).slice(0,3);
  return `<section class="hero">
    <div class="hero-copy">
      <h1>Find what you can actually take, near Stanford.</h1>
      <p class="lede">Three taps. No account, no name.</p>
      <p>See your first two matches from Stanford, Palo Alto, YC and Sand Hill Road. Got one you can’t take? <a href="#pass">Pass it on</a> and unlock the rest.</p>
      
    </div>
    <div class="letter"><div class="stamp passed" aria-hidden="true">Open</div>
      ${intake()}
      <div class="row"><button class="btn primary" data-act="saveintake">Show me what I can take</button></div>
    </div>
  </section>
  <section><h2>Closing soon near Stanford</h2>
    <div class="cols">${closing.map(o=>oppCard(o)).join('')}</div>
    <div class="row"><a class="btn" href="#board">Browse everything</a></div></section>`;
}
function viewPass(){
  const d=S.draft;
  if(d.step==='done')return viewDone();
  const dup=d.dup?oppById(d.dup):null;
  return `<section class="hero">
    <div class="hero-copy">
      <h1>Can’t take it? Trade it for three you can.</h1>
      <p class="lede">Your rejection is a fellow Stanford student’s referral.</p>
      <div class="chips" aria-label="What you get"><span class="chip loc">No log in required</span><span class="chip loc">No account</span><span class="chip loc">No name</span><span class="chip loc">Free</span></div>
      <p>Paste an internship, fellowship or startup role you can’t use. ${S.ai?'Claude reads':'The app reads'} the details, posts it for other Stanford students, and unlocks matches that fit you. Just browsing? <a href="#foryou">See what’s open for you</a>.</p>
      ${S.ref?`<p class="hint">You’re joining team <b>${esc(pretty(S.ref))}</b>. Pass one on to put them on the leaderboard.</p>`:''}
    </div>
    <div class="letter">
      <div class="stamp" aria-hidden="true">Rejected</div>
      <label for="raw">The listing you can’t use</label>
      <textarea id="raw" data-f="draft.raw" rows="9" placeholder="Paste the whole posting. Messy is fine.">${esc(d.raw)}</textarea>
      ${fld('Link to the listing <small>optional</small>','lnk','draft.link',d.link,'type="url" inputmode="url" placeholder="https://"')}
      ${S.hasProfile?'':`<h3 style="margin-top:1.3rem">Quick, about you</h3>${intake()}`}
      ${dup?`<div class="banner" role="alert"><b>This looks like “${esc(dup.title)}”, already on the board.</b> Confirm that one instead and still earn the unlock, or add yours if it’s different.<div class="row"><button class="btn primary small" data-act="dupverify" data-id="${esc(dup.id)}">Confirm the existing one</button><button class="btn small" data-act="dupforce">Add mine anyway</button></div></div>`:''}
      ${S.readOnly?'<div class="banner">You can view this page but not post to it. Ask the owner for contributor access.</div>':''}
      <div class="row"><button class="btn primary" data-act="passit" ${S.busy?'disabled':''}>${S.busy==='submit'?'Reading the listing…':'Pass it on'}</button><button class="btn ghost" data-act="example">Try an example</button></div>
      ${S.aiNote?`<p class="hint">${esc(S.aiNote)}</p>`:''}
    </div>
  </section>`;
}
function matchesBlock(){
  const all=matches(),cr=credits(),shown=all.slice(0,cr.total),locked=all.length-shown.length;
  if(!S.me.level)return '';
  const head=`<div class="row" style="justify-content:space-between;margin-top:0"><div class="row" style="margin:0"><label for="scope-m" style="margin:0">Looking in</label>${scopeSel('scope-m')}</div>${S.ai&&shown.length?`<button class="btn small" data-act="why" ${S.busy?'disabled':''}>${S.busy==='why'?'Asking Claude…':'Ask Claude why these fit'}</button>`:''}</div>`;
  if(!all.length)return head+`<p class="muted" style="margin-top:.8rem">Nothing open fits your level and citizenship ${S.scope==='near'?'near Stanford':'in this area'} right now. Try a wider area, or pass something on.</p>`;
  return head+`<p class="muted" style="margin:.8rem 0 0">${shown.length} unlocked, ${all.length} fit you.</p>
    <div class="grid" style="margin-top:.6rem">${shown.map(o=>oppCard(o,{why:S.why[o.id]||reasonFor(o),fit:true})).join('')}
    ${locked>0?`${all.slice(shown.length,shown.length+3).map(o=>`<div class="locked"><b>Locked.</b> A ${o.pay!=='varies'?PAYS[o.pay].toLowerCase()+' ':''}${esc(o.kind)} ${o.where==='flex'?'with a host you choose':o.where==='remote'?'that is remote':'in '+esc(WH[o.where])}${o.closes?`, closes in ${daysLeft(o)} days`:''} fits you.</div>`).join('')}<div class="locked"><b>${locked} fit${locked===1?'s':''} you and ${locked===1?'is':'are'} locked.</b> <a href="#pass">Pass one on</a> (+3), or <a href="#bounties">earn them other ways</a>.</div>`:''}
    ${!shown.length?`<div class="locked">Pass one on or confirm a listing to unlock your matches. <a href="#bounties">See the bounties</a>.</div>`:''}</div>`;
}
const shareLink=id=>baseUrl()+'#l-'+id;
function shareMsg(o){
  const dl=o.closes&&!pastDue(o)?` Closes ${fmt(o.closes)} (${daysLeft(o)} day${daysLeft(o)===1?'':'s'}).`:'';
  return `Anyone eligible for ${o.title}${o.org?' ('+o.org+')':''}?${dl} Found on Pass It On, made for Stanford students: ${shareLink(o.id)}`;
}
function trackOpen(){
  const id=S.listId;if(!id||!store||S.readOnly||S._lo===id)return;S._lo=id;
  store.set('opens',sid(id+'_'+uid),{oppId:id,by:uid,at:Date.now()}).catch(()=>{});
}
function impact(){
  const ids=new Set(S.opps.filter(o=>o.addedBy===uid).map(o=>o.id));
  return{opens:S.opens.filter(x=>ids.has(x.oppId)&&x.by!==uid).length,
    clicks:S.clicks.filter(c=>ids.has(c.oppId)&&c.by!==uid).length,
    claims:S.noms.filter(n=>n.from===uid&&n.status==='claimed').length,
    joined:S.members.filter(m=>m.via==='share'&&ids.has(m.viaId)).length};
}
const pretty=slug=>String(slug||'').replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
function teams(){
  const by={},slugOf=id=>{const m=S.members.find(x=>x.id===id);return m&&String(m.via||'').startsWith('ref:')?m.via.slice(4):''};
  S.members.forEach(m=>{const t=slugOf(m.id);if(t){(by[t]=by[t]||{slug:t,n:0,posts:0,claims:0}).n++}});
  S.opps.forEach(o=>{const t=slugOf(o.addedBy);if(t&&by[t])by[t].posts++});
  S.noms.forEach(n=>{if(n.status==='claimed'){const t=slugOf(n.from);if(t&&by[t])by[t].claims++}});
  return Object.values(by).map(t=>({...t,score:t.posts*3+t.claims*2+t.n})).sort((a,b)=>b.score-a.score||b.n-a.n);
}
function myTeam(){const m=S.members.find(x=>x.id===uid);return m&&String(m.via||'').startsWith('ref:')?m.via.slice(4):''}
function leaderboard(){
  const ts=teams(),mine=myTeam();
  const rank=mine?ts.findIndex(t=>t.slug===mine)+1:0;
  return `<h2 style="margin-top:2rem">Team leaderboard</h2>
    <p class="muted">Every club, dorm or friend group can run a team. 3 points per listing passed on, 2 per friend who claims a nomination, 1 per member.${mine?` You’re on <b>${esc(pretty(mine))}</b>${rank?`, ranked #${rank}`:''}.`:''}</p>
    ${ts.length?`<div class="tablewrap"><table><thead><tr><th>#</th><th>Team</th><th>Members</th><th>Listings</th><th>Points</th></tr></thead><tbody>${ts.slice(0,10).map((t,i)=>`<tr${t.slug===mine?' style="font-weight:700"':''}><td>${i+1}</td><td>${esc(pretty(t.slug))}</td><td>${t.n}</td><td>${t.posts}</td><td>${t.score}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">No teams yet. Start one on the <a href="#mine">Mine</a> tab and send your club the link.</p>'}`;
}
function sharePanel(id){
  const o=oppById(id);if(!o)return '';
  return `<div class="ticket"><h3>Post it in a group chat</h3><p class="muted" style="margin:.3rem 0 0">No names needed. Drop it in GroupMe, a dorm list or a club Slack.</p>
    <label for="gmsg">Message</label><textarea id="gmsg" rows="3" readonly>${esc(shareMsg(o))}</textarea>
    <div class="row"><button class="btn primary" data-act="sharelisting" data-id="${esc(o.id)}">Copy message</button>${typeof navigator.share==='function'?`<button class="btn" data-act="sharenative" data-id="${esc(o.id)}">Share…</button>`:''}</div></div>`;
}
function viewListing(){
  if(!S.loaded.opps&&S.listId.startsWith('o-'))return '<h2>Opening the listing…</h2>';
  const o=oppById(S.listId);
  if(!o)return `<section class="narrow"><h2>We can’t find that listing</h2><p class="muted">It may have been removed, or shared from a copy of this page that doesn’t share its data with yours.</p><a class="btn primary" href="#pass">Go to the board</a></section>`;
  const title=o.source==='community'&&o.handle?cap(o.handle)+' passed this on.':'Someone shared this with you.';
  return `<section class="narrow"><div class="ticket" style="margin-top:1.2rem"><h2>${esc(title)}</h2><div style="margin-top:1rem">${oppCard(o)}</div></div>
    ${S.hasProfile?`<h2 style="margin-top:2rem">What else fits you</h2>${matchesBlock()}${bountyPanel()}`
    :`<h3 style="margin-top:1.6rem">See what else fits you</h3><p class="muted">Three taps. No account, no name.</p><div class="panel" style="margin-top:.6rem">${intake()}</div><div class="row"><button class="btn primary" data-act="saveintake">Show me what I can take</button></div>`}
    <div class="ticket"><h3>Got one you can’t take?</h3><p>Pass it on and unlock more for yourself.</p><div class="row"><button class="btn primary" data-act="gopass">Pass one on</button></div></div></section>`;
}
function bountyPanel(){
  const cr=credits(),all=matches().length,unl=Math.min(cr.total,all),locked=Math.max(0,all-unl);
  const pct=all?Math.round(unl/all*100):100,pts=cr.mine.length?2:3,need=Math.ceil(locked/pts),vleft=5-cr.verifs;
  return `<div class="bounty"><h3>Your bounty</h3>
    <p class="big"><b>${unl}</b> of ${all} matches unlocked</p>
    <div class="bar" role="progressbar" aria-valuenow="${unl}" aria-valuemin="0" aria-valuemax="${all}" aria-label="Matches unlocked"><i style="width:${pct}%"></i></div>
    ${(()=>{const i=impact();return i.opens+i.clicks+i.claims>0?`<p class="impact"><b>Your passes so far:</b> ${i.opens} opened your link, ${i.clicks} clicked through to apply, ${i.claims} friend${i.claims===1?'':'s'} claimed.</p>`:''})()}
    <p class="muted">${locked>0?`Pass on ${need} more listing${need===1?'':'s'} and everything that fits you is unlocked.`:'You’ve unlocked everything that fits you. Keep passing things on so the next student finds more.'}</p>
    <ul>
      <li><span>Pass another one on</span><span><b>+${pts}</b><button class="btn primary small" data-act="gopass">Pass one on</button></span></li>
      <li><span>Confirm a listing is still open${vleft>0?` (${vleft} left)`:''}</span><span><b>+1</b>${vleft>0?'<a class="btn small" href="#bounties">Confirm</a>':''}</span></li>
      <li><span>A friend claims your nomination</span><span><b>+2</b><a class="btn small" href="#mine">Nominate</a></span></li>
      <li><span>That friend passes one on</span><span><b>+3</b></span></li>
    </ul></div>`;
}
function viewDone(){
  const d=S.draft,o=oppById(d.passedId)||d.f;
  return `<section><div class="panel" style="margin-top:1.2rem"><div class="stamp passed ${S.justPassed?'pop':''}" aria-hidden="true">Passed on</div>
    <h2>${esc(o.title)} is on the board.</h2>
    <p class="muted">Thanks. Here’s what else you can take.</p></div>
    <div style="margin-top:1.2rem">${matchesBlock()}</div>
    ${bountyPanel()}
    ${sharePanel(d.passedId)}
    <h2 style="margin-top:2rem">Know a Stanford student who’d be perfect for yours?</h2>
    <p class="muted">Nominating a friend is the fastest way to unlock more. You earn 2 more when they claim it.</p>
    ${nomPanel(d.passedId)}
    <div class="row"><button class="btn" data-act="again">Pass another one on</button><a class="btn ghost" href="#mine">See my passes</a></div></section>`;
}
function nomPanel(oppId){
  const n=S.nomForm;if(n.oppId!==oppId)return '';const o=oppById(oppId)||{title:''};
  if(n.id)return `<div class="ticket"><h3>Send this to ${esc(n.friend||'your friend')}</h3>
    <label for="nmsg">Message</label><textarea id="nmsg" data-f="nomForm.msg" rows="5">${esc(n.msg)}</textarea>
    <div class="row"><button class="btn primary" data-act="copynom">Copy message</button>
      ${typeof navigator.share==='function'?'<button class="btn" data-act="sharenom">Share…</button>':''}
      ${S.ai?`<button class="btn" data-act="polish" ${S.busy?'disabled':''}>${S.busy==='polish'?'Rewriting…':'Rewrite with Claude'}</button>`:''}
      <button class="btn ghost" data-act="nomagain">Nominate someone else</button></div>
    <p class="hint">The link opens a page with ${esc(o.title)} and a one-tap way to claim it. You’ll see on the Mine tab when ${esc(n.friend||'they')} claim it.</p></div>`;
  return `<div class="ticket"><h3>Who’s perfect for ${esc(o.title)}?</h3>
    ${fld('Their first name <small>optional</small>','nom-friend','nomForm.friend',n.friend,'maxlength="40" autocomplete="off"')}
    ${fld('Why them? <small>One line. They’ll see it.</small>','nom-note','nomForm.note',n.note,'maxlength="160" autocomplete="off" placeholder="You’ve been looking for exactly this"')}
    <div class="row"><button class="btn primary" data-act="makenom">Create the invite</button></div></div>`;
}
function viewBoard(){
  const b=S.board;
  return `<section><h2>Board</h2><p class="muted">Opportunities a Stanford student can reach: Stanford programs, Palo Alto and Menlo Park employers, YC startups and Sand Hill Road firms. Deadlines change, so confirm on the official page.</p>
    <div class="fgrid" style="margin-top:.4rem"><div>${fld('Search','b-q','board.q',b.q,'type="search" placeholder="Title, organization or topic" autocomplete="off"')}</div>
    <div><label for="b-scope">Where</label>${scopeSel('b-scope').replace('style="width:auto"','')}</div>
    <div>${sel('Type','b-kind','board.kind',b.kind,[['','All types'],...KINDS.map(k=>[k,k[0].toUpperCase()+k.slice(1)])])}</div>
    <div>${sel('Source','b-src','board.src',b.src,[['','All sources'],...Object.entries(SRC)])}</div></div>
    <div class="row" style="margin-top:.4rem;gap:1.2rem">
    
    <label style="display:flex;gap:.5rem;align-items:center;font-weight:500;margin:0"><input type="checkbox" data-f="board.noFeed" ${b.noFeed?'checked':''} style="width:auto;min-height:0"> Hide live job boards</label></div>
    <div id="boardList" style="margin-top:1rem">${boardList()}</div></section>`;
}
function boardList(){
  const b=S.board,q=b.q.trim().toLowerCase();
  const rows=allOpps().filter(o=>inScope(o)&&(!b.kind||o.kind===b.kind)&&(!b.src||o.src===b.src)&&(!b.noFeed||!o.feed)&&(!q||(o.title+' '+o.org+' '+(o.tags||[]).join(' ')+' '+(o.summary||'')).toLowerCase().includes(q))&&(!b.fit||eligible(o,S.me)))
    .sort((a,c)=>(pastDue(a)-pastDue(c))||(a.feed-c.feed)||((a.closes||'9999')<(c.closes||'9999')?-1:1));
  return `<p class="muted" style="margin:0 0 .8rem" aria-live="polite">${rows.length} listing${rows.length===1?'':'s'}. Soonest deadlines first.</p><div class="cols">${rows.length?rows.map(o=>oppCard(o,{verify:true})).join(''):'<p class="muted">No listings match. Try a wider area or a different word.</p>'}</div>`;
}
function viewBounties(){
  const cr=credits(),stale=allOpps().filter(o=>o.addedBy!==uid&&!isClosed(o.id)&&!pastDue(o)&&inScope(o)&&!o.feed).sort((a,b)=>vstat(a.id).last-vstat(b.id).last).slice(0,8);
  return `<section><h2>Bounties</h2><p class="muted">You get paid in access. Every action below unlocks more of the matches built for you.</p>
    <div class="panel" style="margin:1rem 0"><h3>Your unlocks: ${cr.total}</h3>
      <div class="ledger" style="margin-top:.6rem"><span>Free for every student</span><b>+${cr.free}</b>
      <span>Listings you passed on (${cr.mine.length})</span><b>+${cr.base}</b>
      <span>Listings you confirmed (${cr.verifs} of 5)</span><b>+${cr.verifs}</b>
      <span>Friends who claimed yours (${cr.claimed})</span><b>+${2*cr.claimed}</b>
      <span>Friends who then passed one on (${cr.friendContrib})</span><b>+${3*cr.friendContrib}</b></div></div>
    <div class="cols"><div class="opp"><h3>Pass one on</h3><p>+3 for the first, +2 for each after.</p><a class="btn small" href="#pass">Pass one on</a></div>
      <div class="opp"><h3>Confirm a listing</h3><p>+1 each, up to 5. Still open, or closed?</p></div>
      <div class="opp"><h3>Nominate a friend</h3><p>+2 when they claim it, +3 more when they pass one on.</p><a class="btn small" href="#mine">Go to Mine</a></div></div>
    ${leaderboard()}
    <h2 style="margin-top:2rem">Confirm a listing</h2><p class="muted">Oldest checks first, near Stanford only.</p>
    <div class="panel">${stale.map(o=>{const v=vstat(o.id);return `<div class="vote"><div><b>${esc(o.title)}</b><br><span class="muted">${esc(o.org||'')}. Last checked by a student ${ago(v.last)}.${v.mine?` You voted ${v.mine.status==='open'?'still open':'closed'}.`:''}</span></div>
      <div class="row" style="margin:0"><a class="btn small" href="${esc(safeUrl(o.link)||'#bounties')}" target="_blank" rel="noopener noreferrer" data-act="open" data-id="${esc(o.id)}">Check it</a>
      <button class="btn small" data-act="verify" data-id="${esc(o.id)}" data-s="open" aria-pressed="${v.mine?.status==='open'}">Still open</button>
      <button class="btn small" data-act="verify" data-id="${esc(o.id)}" data-s="closed" aria-pressed="${v.mine?.status==='closed'}">Closed</button></div></div>`}).join('')}</div></section>`;
}
function viewMine(){
  const cr=credits(),myNoms=S.noms.filter(n=>n.from===uid).sort((a,b)=>b.createdAt-a.createdAt);
  return `<section class="narrow"><h2>Mine</h2>
    <h3>Your answers</h3><div class="panel" style="margin:.6rem 0 0">${intake()}<div class="row"><button class="btn primary" data-act="saveprofile">Save answers</button></div></div>
    <h3 style="margin-top:1.8rem">What you’ve passed on</h3>
    ${cr.mine.length?cr.mine.map(o=>`<div class="opp" style="margin-top:.7rem"><h3>${esc(o.title)}</h3><p class="org">${esc(o.org||'')}</p>
      <p class="muted">${S.opens.filter(x=>x.oppId===o.id&&x.by!==uid).length} opened your link, ${S.clicks.filter(c=>c.oppId===o.id&&c.by!==uid).length} clicked through to apply, ${vstat(o.id).open-1} confirmed it, ${S.noms.filter(n=>n.oppId===o.id&&n.from===uid).length} nominations.</p>
      <div class="row" style="margin-top:.4rem"><button class="btn small" data-act="startnom" data-id="${esc(o.id)}">Nominate a friend</button><button class="btn small" data-act="sharelisting" data-id="${esc(o.id)}">Copy group message</button></div>${nomPanel(o.id)}</div>`).join(''):'<p class="muted">Nothing yet. <a href="#pass">Pass one on</a> to start.</p>'}
    <h3 style="margin-top:1.8rem">Start a team</h3>
    <p class="muted">Give your club, dorm or friend group its own link. Everyone who joins through it counts toward your team on the <a href="#bounties">leaderboard</a>.${myTeam()?` You’re on <b>${esc(pretty(myTeam()))}</b>.`:''}</p>
    ${fld('Team name','team','teamName',S.teamName,'maxlength="24" placeholder="gsb-vc-club" autocomplete="off"')}
    <div class="row"><code id="teamOut" style="word-break:break-all">${esc(baseUrl()+'#ref-'+((S.teamName||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,24)||'name'))}</code><button class="btn small" data-act="copyteam">Copy</button></div>
    <h3 style="margin-top:1.8rem">Your nominations</h3>
    ${myNoms.length?`<div class="tablewrap" style="margin-top:.6rem"><table><thead><tr><th>Friend</th><th>For</th><th>Status</th></tr></thead><tbody>${myNoms.map(n=>`<tr><td>${esc(n.friend)}</td><td>${esc(n.oppTitle)}</td><td>${n.status==='claimed'?'Claimed':'Sent'}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">None yet.</p>'}
  </section>`;
}
function viewNom(){
  if(!S.loaded.noms)return '<h2>Opening your invite…</h2>';
  const nom=S.noms.find(n=>n.id===S.nomId);
  if(!nom)return `<section class="narrow"><h2>We can’t find that invite</h2><p class="muted">It may have been sent from a copy of this page that doesn’t share its data with yours.</p><a class="btn primary" href="#pass">Go to the board</a></section>`;
  const o=oppById(nom.oppId)||mk({title:nom.oppTitle,org:nom.oppOrg,link:nom.oppLink});
  const mineClaimed=nom.claimedBy===uid;
  return `<section class="narrow"><div class="ticket" style="margin-top:1.2rem">
    <h2>${esc(nom.fromHandle)} passed this to you.</h2>
    ${nom.note?`<p><b>“${esc(nom.note)}”</b></p>`:''}
    <div style="margin-top:1rem">${oppCard(o)}</div></div>
    ${nom.from===uid?'<p class="hint">This is your own invite. Send the link to your friend.</p>':
     mineClaimed?'':`
      <h3 style="margin-top:1.6rem">Claim it and see what else fits you</h3>
      ${nom.status==='claimed'&&!mineClaimed?'<p class="hint">Someone already claimed this one, but you can still see what fits you.</p>':''}
      <div class="panel" style="margin-top:.6rem">${intake()}</div>
      ${S.readOnly?'<div class="banner">You can view this page but not claim. Ask the owner for contributor access.</div>':''}
      <div class="row"><button class="btn primary" data-act="claim" ${S.busy?'disabled':''}>${S.busy==='claim'?'Claiming…':'Claim it'}</button></div>`}
    ${mineClaimed?`<h2 style="margin-top:2rem">What else fits you near Stanford</h2>${matchesBlock()}
      <h3 style="margin-top:1.6rem">Have one you can’t use?</h3><p class="muted">Passing it on unlocks more matches for you.</p><a class="btn primary" href="#pass">Pass one on</a>`:''}
  </section>`;
}
function viewStats(){
  const cr=allOpps(),visitors=S.visits.length,contrib=new Set(S.opps.map(o=>o.addedBy)).size,
    verified=cr.filter(o=>vstat(o.id).open>0).length,sent=S.noms.length,claimed=S.noms.filter(n=>n.status==='claimed').length,
    second=new Set([...S.members.filter(m=>m.via==='nom'||m.via==='share').map(m=>m.id),...S.noms.filter(n=>n.status==='claimed').map(n=>n.claimedBy)]).size,clicks=S.clicks.length;
  const M=[['Unique visitors',visitors,GOALS.visitors],['Contributors',contrib,GOALS.contributors],['Verified opportunities',verified,GOALS.verified],['Friend nominations',sent,GOALS.noms],['Second-generation users',second,GOALS.second],['Application link clicks',clicks,GOALS.clicks]];
  const by=(arr,key)=>arr.reduce((m,x)=>{const k=x[key]||'organic';m[k]=(m[k]||0)+1;return m},{});
  const vv=by(S.visits,'via'),mm=by(S.members,'via'),srcs=[...new Set([...Object.keys(vv),...Object.keys(mm)])];
  const ab=['generic','personal'].map(v=>{const t=S.noms.filter(n=>n.variant===v);const c=t.filter(n=>n.status==='claimed').length;return[v,t.length,c]});
  const ex=S.opps.reduce((m,o)=>{m[o.extracted||'rules']=(m[o.extracted||'rules']||0)+1;return m},{});
  const avgEd=S.opps.length?(S.opps.reduce((s,o)=>s+(o.edits||0),0)/S.opps.length).toFixed(1):'0';
  const slug=(S.linkName||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,24);
  return `<section><h2>Experiment</h2><p class="muted">Live numbers against the 48-hour stretch goals. Goals, not promises. Paid acquisition so far: $0.</p>
    <div class="cols" style="margin-top:1rem">${M.map(([t,v,g])=>`<div class="metric"><b>${v}</b><span>${t}, goal ${g}</span><div class="bar" role="progressbar" aria-valuenow="${Math.min(v,g)}" aria-valuemin="0" aria-valuemax="${g}" aria-label="${t}"><i style="width:${Math.min(100,v/g*100)}%"></i></div></div>`).join('')}</div>
    <h3 style="margin-top:2rem">Nomination conversion</h3><p class="muted">${sent?`${claimed} of ${sent} nominations claimed (${Math.round(claimed/sent*100)}%).`:'No nominations yet.'} Each sender is assigned one of two messages.</p>
    <div class="tablewrap"><table><thead><tr><th>Message</th><th>Sent</th><th>Claimed</th><th>Rate</th></tr></thead><tbody>${ab.map(([v,s,c])=>`<tr><td>${v==='generic'?'A: generic invite':'B: personal favor'}</td><td>${s}</td><td>${c}</td><td>${s?Math.round(c/s*100)+'%':'—'}</td></tr>`).join('')}</tbody></table></div>
    <h3 style="margin-top:2rem">Where people came from</h3>
    <div class="tablewrap" style="margin-top:.6rem"><table><thead><tr><th>Source</th><th>Visitors</th><th>Joined</th><th>Rate</th></tr></thead><tbody>${srcs.length?srcs.map(s=>`<tr><td>${esc(s==='nom'?'friend nomination':s==='share'?'shared listing link':s==='organic'?'organic':s.replace('ref:','link: '))}</td><td>${vv[s]||0}</td><td>${mm[s]||0}</td><td>${vv[s]?Math.round((mm[s]||0)/vv[s]*100)+'%':'—'}</td></tr>`).join(''):'<tr><td colspan="4">No visits recorded yet.</td></tr>'}</tbody></table></div>
    <h3 style="margin-top:2rem">AI workflow</h3>
    <p class="muted">${S.opps.length} student listings: ${ex.ai||0} read by Claude, ${ex.rules||0} by built-in rules. ${S.flags.length} “not a fit” flags on matches.</p>
    ${S.owner?`<h3 style="margin-top:2rem">Channel links</h3><p class="muted">Give each group its own link to compare channels, for example one per dorm or student org.</p>
      ${fld('Channel name','chan','linkName',S.linkName,'maxlength="24" placeholder="gsb-vc-club" autocomplete="off"')}
      <div class="row"><code id="linkOut" style="word-break:break-all">${esc(baseUrl()+'#ref-'+(slug||'name'))}</code><button class="btn small" data-act="copylink">Copy</button></div>`:''}
  </section>`;
}

/* ---------- render ---------- */
function renderChrome(){
  document.querySelectorAll('nav a').forEach(a=>{const on=a.dataset.nav===S.view;on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  const cr=credits();$('#bank').innerHTML=S.hasProfile?`<b>${cr.total}</b> unlocked`:'';
  $('#foot').innerHTML=`<p>${S.mode==='shared'?'Listings, invites and confirmations are shared with every student who visits.':S.mode==='local'?'Demo mode: nothing is shared, and everything stays on this device.':S.mode==='error'?'Couldn’t reach the shared board. You’re seeing what loaded.':'Connecting to the shared board…'} There are no accounts. One anonymous cookie lets us tell your posts apart from everyone else’s. Listings you pass on are credited by level, for example “a Stanford co-term”, plus a class year if you add one. Your interests and citizenship stay on your device.</p>
    <p>Pass It On is a student project. It isn’t affiliated with or endorsed by Stanford University. Listings were gathered on Dec 19, 2026 from Stanford, Y Combinator and venture firm pages and public internship trackers. Deadlines change, so confirm on the official page. ${S.ai?'Claude reads listings and explains matches.':'Listings are read by built-in rules.'}</p>`;
}
function render(){
  const v=S.view;
  $('#main').innerHTML=v==='foryou'?viewForYou():v==='pass'?viewPass():v==='board'?viewBoard():v==='bounties'?viewBounties():v==='mine'?viewMine():v==='experiment'?viewStats():v==='nom'?viewNom():v==='listing'?viewListing():'';
  renderChrome();S.justPassed=false;if(v==='listing')trackOpen();
  if(S.focusMain){S.focusMain=false;const h=$('#main').querySelector('h1,h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
}
const typing=()=>{const a=document.activeElement;return a&&$('#main').contains(a)&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)};
function refresh(){if(typing()){S.dirty=true;return}render()}
document.addEventListener('focusout',()=>{if(S.dirty)setTimeout(()=>{if(!typing()){S.dirty=false;render()}},60)});

/* ---------- events ---------- */
const toggle=(arr,v,max=99)=>{const i=arr.indexOf(v);if(i>-1)arr.splice(i,1);else if(arr.length<max)arr.push(v)};
const ACT={
  example(){S.draft.raw=EXAMPLE;S.draft.link='';render()},
  again(){S.draft=newDraft();S.nomForm=newNom();S.focusMain=true;render()},
  gopass(){S.draft=newDraft();S.nomForm=newNom();if(S.view==='pass'){S.focusMain=true;render()}else location.hash='#pass'},
  mytag(t){toggle(S.me.interests,t.dataset.v,8);render()},
  passit(){doPass(false)},
  dupforce(){doPass(true)},
  setlevel(t){S.me.level=t.dataset.v;render()},
  setcit(t){S.me.citizen=t.dataset.v;render()},
  async saveintake(){if(!profileOk())return;await persistProfile();S.focusMain=true;render();window.scrollTo(0,0)},
  async dupverify(t){await doVerify(t.dataset.id,'open');S.draft=newDraft();S.focusMain=true;render()},
  verify(t){doVerify(t.dataset.id,t.dataset.s)},
  flag:async t=>{try{await store.set('flags',sid(t.dataset.id+'_'+uid),{oppId:t.dataset.id,by:uid,at:Date.now()});toast('Got it. We’ll show you something else.')}catch{toast('Couldn’t save that.')}},
  open(t){if(S.readOnly)return;store.set('clicks',sid(t.dataset.id+'_'+uid),{oppId:t.dataset.id,by:uid,at:Date.now()}).catch(()=>{})},
  why(){doWhy(matches().slice(0,credits().total).map(o=>o.id))},
  async sharelisting(t){const o=oppById(t.dataset.id);if(!o)return;toast(await copy(shareMsg(o))?'Copied. Paste it into your group chat.':'Couldn’t copy. Try again.')},
  async sharenative(t){const o=oppById(t.dataset.id);if(!o)return;try{await navigator.share({text:shareMsg(o)})}catch{}},
  async copyteam(){const slug=(S.teamName||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,24);if(!slug){toast('Name your team first.');return}toast(await copy(baseUrl()+'#ref-'+slug)?'Team link copied.':'Couldn’t copy the link.')},
  startnom(t){S.nomForm={...newNom(),oppId:t.dataset.id};render()},
  makenom:doMakeNom,
  nomagain(){S.nomForm={...newNom(),oppId:S.nomForm.oppId};render()},
  async copynom(){toast(await copy(S.nomForm.msg)?'Copied. Paste it into a text or DM.':'Couldn’t copy. Select the text and copy it.')},
  async sharenom(){try{await navigator.share({text:S.nomForm.msg})}catch{}},
  polish:polishNom,
  claim:doClaim,
  async saveprofile(){if(!profileOk())return;await persistProfile();toast('Saved.');render()},
  async copylink(){const slug=(S.linkName||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,24);if(!slug){toast('Name the channel first.');return}toast(await copy(baseUrl()+'#ref-'+slug)?'Link copied.':'Couldn’t copy the link.')}
};
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;const fn=ACT[t.dataset.act];if(fn)fn(t,e)});
function setPath(path,val){const p=path.split('.');let o=S;for(let i=0;i<p.length-1;i++)o=o[p[i]];o[p[p.length-1]]=val}
function onField(e){
  const t=e.target,f=t.dataset&&t.dataset.f;if(!f)return;
  setPath(f,t.type==='checkbox'?t.checked:t.value);
  if(f.startsWith('board.')||f==='scope'){
    if(S.view==='board'){const l=$('#boardList');if(l)l.innerHTML=boardList()}
    else if(f==='scope'&&e.type==='change')render();
  }
  if(f==='teamName'){const s=(S.teamName||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,24);const o=$('#teamOut');if(o)o.textContent=baseUrl()+'#ref-'+(s||'name')}
  if(f==='linkName'){const s=(S.linkName||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,24);const o=$('#linkOut');if(o)o.textContent=baseUrl()+'#ref-'+(s||'name')}
}
document.addEventListener('input',onField);document.addEventListener('change',onField);

/* ---------- routing ---------- */
function parseHash(){
  const h=location.hash.replace(/^#/,'');
  if(h.startsWith('nom-')){S.view='nom';S.nomId=h.slice(4).replace(/[^A-Za-z0-9_-]/g,'')}
  else if(h.startsWith('l-')){S.view='listing';S.listId=h.slice(2).replace(/[^A-Za-z0-9_-]/g,'')}
  else if(h.startsWith('ref-')){S.view='pass';const r=h.slice(4).replace(/[^A-Za-z0-9-]/g,'').slice(0,24);if(r)S.ref=r}
  else S.view=['foryou','pass','board','bounties','mine','experiment'].includes(h)?h:'pass';
}
function firstArrival(){
  const h=location.hash.replace(/^#/,'');
  if(h.startsWith('nom-'))S.arrival={via:'nom',viaId:h.slice(4).replace(/[^A-Za-z0-9_-]/g,''),viaUser:''};
  else if(h.startsWith('l-'))S.arrival={via:'share',viaId:h.slice(2).replace(/[^A-Za-z0-9_-]/g,'')};
  else if(h.startsWith('ref-')){const r=h.slice(4).replace(/[^A-Za-z0-9-]/g,'').slice(0,24);S.arrival={via:r?'ref:'+r:'organic',viaId:''}}
}
window.addEventListener('hashchange',()=>{parseHash();S.focusMain=true;render()});
firstArrival();parseHash();render();renderChrome();
ready=initRuntime().then(()=>{renderChrome();render()});ready.catch(()=>{S.mode='error';renderChrome()});

