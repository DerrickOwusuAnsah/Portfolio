{
const $=i=>document.getElementById(i);
const years=[[2003,'47.0%'],[2015,'60.8%'],[2025,'79.8%']];
years.forEach(([y])=>{new Image().src=`./images/lst-${y}.webp`});
$('h-year').addEventListener('input',e=>{const [y,r]=years[e.target.value];$('h-img').src=`./images/lst-${y}.webp`;$('h-img').alt=`Kumasi surface temperature map, ${y}`;$('h-risk').textContent=r;$('h-y').textContent=y;e.target.setAttribute('aria-valuetext',y)});

const gh='https://github.com/DerrickOwusuAnsah/';
const work=[
{id:'tedmag',c:'Programmes',k:'2017 to 2023',fig:'CAD 15 million',t:'Reforming how Ghana trains its agricultural extension workers',tools:'Logic model, performance framework, central database, annual donor reports',d:[['Programme','TEDMAG, a national agricultural education and extension reform. I worked for the University of Saskatchewan, and Global Affairs Canada funded it.'],['My role','Project Manager and MERL Lead.'],['What I managed','A team of 25 professionals and research consultants, data shared across consortium partners and government institutions, and six annual reports to Global Affairs Canada and the Ministry of Food and Agriculture.'],['Result','95% of planned outputs achieved.']]},
{id:'umap',c:'Programmes',k:'2020 to 2023',fig:'25% fewer delays',t:'Keeping food safety programmes on time and audit-ready',tools:'Workplans, budgets, partner management, programme reviews',d:[['Programme','Food safety and regulatory systems programmes in West Africa, run by the University of Missouri Assistance Program in Ghana and funded by USAID and USDA.'],['My role','Head of Programme.'],['What I managed','Workplans, budgets, partners and donor reporting, with ECOWAS institutions, national regulators and universities. I used programme reviews to adjust plans.'],['Result','Contributed to a 25% reduction in implementation delays, with full audit compliance.']]},
{id:'beat',c:'Programmes',k:'2025 to present',fig:'610 students',t:'Running a study of heat and mental health in five schools',tools:'Ethics approvals, stakeholder coordination, field data collection',d:[['Project','BEAT-HEET, a University of Ghana study of how extreme classroom heat affects students’ mental health.'],['My role','Research Project Manager.'],['What I managed','Ethics clearance, Ghana Education Service approval, parental consent and student assent, working with five education directorates and school leaders.'],['Progress','The first round is complete: about 610 student questionnaires across 15 classrooms in five senior high schools.']]},
{id:'carp',c:'Programmes',k:'2026 to present',fig:'4 partner groups',t:'Coordinating partners across Ghana’s rice sector',tools:'Results measurement, donor reporting, partner coordination',d:[['Programme','The PIATA rice programme at CARP Ghana, the Competitive African Rice Platform.'],['My role','Manager, on a delivery-based contract.'],['What I manage','Coordination of government, private sector, farmer and research organisations, and reporting to AGRA, the Gates Foundation and GIZ.'],['So far','I designed the system that measures the programme’s results.']]},
{id:'delay',c:'Planning',k:'Sample data, interactive',img:'delay',whole:1,t:'What happens when one activity runs late?',tools:'Critical path, Gantt chart, contingency budget, risk register',d:[['Purpose','To show how I manage a project when something slips. The example sets up three youth training centres in 52 weeks with USD 700,000.'],['What you can do','Make any activity late, try two responses, and see the end date, budget and risks change.'],['What it shows','A six-week equipment delay takes the project past its grant deadline. Overlapping the work brings it back at the lowest cost.']],n:'The project and all figures are fictional. This is not client work.',u:'./project-delay-simulator/index.html',b:'Try it yourself'},
{id:'heat',c:'Maps',k:'Research paper, 2026',img:'heat-2',whole:1,t:'High heat-risk land in Kumasi grew from 47% to 80% of the city',tools:'Google Earth Engine, ArcGIS Pro, Landsat, Sentinel-2, Random Forest',d:[['Problem','Kumasi has urbanised quickly, but long-term, detailed evidence of how its surface temperature has changed was limited.'],['My role','Sole author.'],['Method','Dry-season Landsat images for 2003, 2015 and 2025, with land cover mapped by a Random Forest classifier. I compared the 2025 land cover areas with a separate Sentinel-2 classification.'],['Finding','Built-up cover grew by about 90 km² in the 15 km ring around the city, against 1.4 km² inside it, so action within the city boundary alone would miss most of the problem.']],n:'Mean surface temperature rose by 1.1 °C, but much of that may reflect an unusually hot, dry 2025 season. The figure for the outer ring is approximate.'},
{id:'flood',c:'Maps',k:'Research paper, 2026',img:'flood-1',whole:1,t:'About half of Greater Accra’s residents live where flooding is most likely',tools:'GIS, Analytical Hierarchy Process, Google Earth Engine, WhiteboxTools',d:[['Problem','Flooding is the area’s most frequent and damaging hazard, and few studies have mapped susceptibility consistently across all of Greater Accra.'],['My role','Lead author, with two co-authors.'],['Method','Seven factors, including elevation, slope, land cover and rainfall, were weighted and combined into a 30 m susceptibility map, then checked against 43 documented flood records.'],['Finding','About a third of the study area, home to roughly 2.7 million people, falls in the two highest classes. The map can help prioritise places for detailed drainage assessment.']],n:'The map put 63% of documented flood places in the two highest classes. Its overall predictive score was modest (median AUC 0.64), so it guides further checks rather than replacing them.'},
{id:'dhis2',c:'Monitoring',k:'Sample data',img:'dhis2-dashboard',t:'Checking the reports before judging the district',tools:'DHIS2, indicators, data quality checks',d:[['Purpose','To show how missing reports can make a district look like it is failing. The example is a fictional youth skills programme in 12 districts.'],['Method','A monthly DHIS2 form for each training centre, with rules that flag impossible numbers and a dashboard that shows missing reports beside results.'],['What it shows','One district appears to reach only 61% of its enrolment target. After adjusting for the 14 reports it never sent, it is at 100%.']],n:'All districts and figures are fictional. This is not client work.',u:'./dhis2-case-study/index.html'},
{id:'mel',c:'Monitoring',k:'Sample data',img:'mel-dashboard',t:'Finding out if a job is a decent job',tools:'Theory of change, indicator design, survey design, Excel, KoboToolbox',d:[['Purpose','A full MEL system for a fictional youth skills programme, from theory of change to action log.'],['What it shows','56% of surveyed graduates found work, but only 21% found a decent job.']],n:'The programme and all figures are fictional. This is not client work.',u:'./youth-mel-system/index.html'},
{id:'kobo',c:'Monitoring',k:'Fictional project',img:'application-1',t:'Stopping bad data before it is submitted',tools:'KoboToolbox, SurveyCTO, XLSForm',d:[['Purpose','To catch mistakes while the enumerator is still with the participant, instead of cleaning them up later.'],['Method','Phone and Ghana Card numbers must match their formats. Age is calculated from date of birth. Rice consumed, sold and stored must add up to the harvest.'],['What it shows','Clear rules in the form leave less room for error in the data.']],n:'The organisation and project in the application form are fictional.'},
{id:'unity',c:'Dashboards',k:'Sample data',img:'unity-2',t:'Finding where a cooperative’s money goes',tools:'Power BI, Power Query, DAX, data modelling',d:[['Purpose','To turn financial records into a clear picture of profitability, efficiency and risk for managers.'],['What it shows','Running costs took 44% of revenue over six years. Personnel and administration made up more than 70% of those costs, so they are the first place to look for savings.']],n:'Built with free sample data.',u:gh+'Unity-Performance-Dashboard'},
{id:'aurora',c:'Dashboards',k:'Sample data',img:'aurora',t:'Project management dashboard for a foundation',tools:'Power BI, DAX, ETL',d:[['Purpose','To track cost reduction, income generation, process improvement, working capital and cost–benefit in one place.']],n:'Aurora Foundation dashboard, built with sample data.'},
{id:'swift',c:'Dashboards',k:'Sample data',img:'swiftship-1',t:'Global trends in films and TV shows',tools:'Power BI, DAX, ETL',d:[['Purpose','To show production trends by country and release year, with a filter panel that folds away.']],n:'SwiftShip Production Dashboard, built with sample data.',u:gh+'Swift-Production-Dashboard'},
{id:'gantt',c:'Planning',k:'Excel template',img:'gantt-1',t:'Project Gantt tracker',tools:'Excel, conditional formatting',d:[['Purpose','To let project teams track task progress, schedule variance and risk levels in one sheet, with status updated automatically.']],u:'https://1drv.ms/x/c/37da2f1c3578b192/EaT8P3rrsYpIsYR4D9s1ErQBI1sYle2wpda5MxYcO4ojow?e=ibRXfe'},
{id:'strategy',c:'Planning',k:'Excel template',img:'strategy-1',t:'Strategy planning template',tools:'Excel, FILTER, LET',d:[['Purpose','To plan activities, track implementation and monitor performance in one tool, with objectives, timelines and team roles side by side.']],u:'https://1drv.ms/x/c/37da2f1c3578b192/ESj0zVanY_xCn5GioxDQwBIBJWXL3fV_KSick6cMT0ergw?e=jNdsWb'}];

const show=c=>{
 const list=work.filter(w=>c==='All'||w.c===c);
 document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===c));
 $('grid').innerHTML=list.map((w,i)=>`<button type="button" class="item ${c==='All'?(w.id==='delay'?'wide':''):list.length===2?'wide':list.length===4?'':'mid'}" data-open="${w.id}">${w.fig?`<span class="fig">${w.fig}</span>`:`<img ${w.whole?'class="whole"':''} src="./images/${w.img}.webp" alt="">`}<span class="in"><span class="kind">${w.c} · ${w.k}</span><b>${w.t}</b></span></button>`).join('');
};
$('filters').innerHTML=['All','Programmes','Maps','Monitoring','Dashboards','Planning'].map(c=>`<button type="button" data-c="${c}">${c} (${c==='All'?work.length:work.filter(w=>w.c===c).length})</button>`).join('');
$('filters').addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(b.dataset.c)});

// Opening panel: turns every 9 seconds, and stops for good once a visitor uses it.
{
const box=$('show'),sl=[...document.querySelectorAll('.slide')];let n=0,on=!matchMedia('(prefers-reduced-motion:reduce)').matches,hold=false,seen=true;
$('s-dots').innerHTML=sl.map((s,i)=>`<button type="button" aria-label="Show slide ${s.getAttribute('aria-label')}"><i></i></button>`).join('');
const dots=[...$('s-dots').children];
const go=i=>{n=(i+sl.length)%sl.length;sl.forEach((s,k)=>{s.classList.toggle('on',k===n);s.inert=k!==n});dots.forEach((d,k)=>d.setAttribute('aria-current',k===n))};
const play=v=>{on=v;$('s-play').textContent=v?'Pause':'Play';$('slides').setAttribute('aria-live',v?'off':'polite')};
$('s-prev').onclick=()=>{play(false);go(n-1)};$('s-next').onclick=()=>{play(false);go(n+1)};
dots.forEach((d,i)=>d.onclick=()=>{play(false);go(i)});
$('s-play').onclick=()=>play(!on);
$('slides').addEventListener('pointerdown',()=>play(false));$('slides').addEventListener('input',()=>play(false));$('slides').addEventListener('focusin',()=>play(false));
box.addEventListener('mouseenter',()=>hold=true);box.addEventListener('mouseleave',()=>hold=false);
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(box);
let t=0;setInterval(()=>{if(!on||hold||!seen||document.hidden)return;if(++t>=9){t=0;go(n+1)}},1000);
go(0);play(on);
}

$('serv').innerHTML=[
['Manage programmes','Workplans, budgets, teams, partners and donor reports, from start-up to close-out.','Programmes','See programmes I managed'],
['Plan and win funding','Theories of change, logframes, budgets and proposals that funders can follow.','Planning','See planning tools'],
['Monitor and evaluate','Indicators, digital forms, data checks, and baseline to impact evaluations.','Monitoring','See monitoring systems'],
['Map and visualise evidence','Satellite maps and Power BI dashboards that lead to a decision.','Maps','See maps']
].map(([h,p,c,l])=>`<div><h3>${h}</h3><p>${p}</p>${c?`<button type="button" class="text" data-show="${c}">${l}</button>`:`<a class="text" href="#contact" style="display:flex;align-items:center">${l}</a>`}</div>`).join('');

// Career timeline: dates and facts from Derrick's CV. End 0 = still running.
const jobs=[
['Development Planning Officer','Bekwai and Offinso Municipal Assemblies',2012.83,2017,0,'Coordinated quarterly monitoring and annual reviews across health, water, education, agriculture and infrastructure.'],
['Project Manager and MERL Lead','TEDMAG, University of Saskatchewan',2017,2023.42,1,'Managed a CAD 15 million national reform with a team of 25, and achieved 95% of planned outputs.','tedmag'],
['Head of Programme','University of Missouri Assistance Program, Ghana',2020.67,2023.42,1,'Managed workplans, budgets, partners and donor reporting. Contributed to a 25% cut in delays.','umap'],
['MEL Consultant','Ghana Enterprises Agency',2024,2025.08,0,'Designed the monitoring system for the USD 55 million BizBox programme and trained more than 200 officers across 261 districts.'],
['MERL Advisor','Farmer Globale',2024.67,2026.5,0,'Tracked young people from joining the programme to finding work, and trained field teams to close reporting gaps.'],
['MERL Officer, part-time','Africa Climate Collaborative, University of Ghana',2025.08,0,0,'Lead monitoring and learning for the University of Ghana’s part of a Mastercard Foundation programme.'],
['Research Project Manager','BEAT-HEET, University of Ghana',2025.75,0,1,'Manage a study of heat and mental health in five senior high schools.','beat'],
['Strategy and MEAL Consultant','WACREN',2026.5,0,0,'Lead the planning and results framework, organisation-wide indicators and leadership dashboard.'],
['Manager','CARP Ghana',2026.67,0,1,'Coordinate rice sector partners and report to AGRA, the Gates Foundation and GIZ.','carp']];
const t0=2012.5,t1=2027,at=y=>(y-t0)/(t1-t0)*100,mon=y=>['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][Math.round((y%1)*12)%12]+' '+Math.floor(y+.01);
const upto=y=>y?mon(y-1/12):'present';
$('gantt').innerHTML=jobs.map(([r,o,a,b,p],i)=>`<button type="button" data-job="${i}" aria-pressed="false"><span><b>${r}</b>${o}</span><s><i class="${p?'pm':''}" style="left:${at(a)}%;width:${at(b||t1)-at(a)}%"></i></s></button>`).join('');
$('axis').innerHTML='<div>'+[2014,2017,2020,2023,2026].map(y=>`<span style="left:${at(y)}%">${y}</span>`).join('')+'</div>';
const tell=i=>{const [r,o,a,b,p,t,id]=jobs[i];document.querySelectorAll('[data-job]').forEach((x,k)=>x.setAttribute('aria-pressed',k===i));
$('told').innerHTML=`<p class="kind">${mon(a)} to ${upto(b)}</p><h3>${r}, ${o}</h3><p>${t}</p>${id?`<button type="button" class="text" data-open="${id}">Read how I managed it</button>`:''}`};
$('gantt').addEventListener('click',e=>{const b=e.target.closest('[data-job]');if(b)tell(+b.dataset.job)});
tell(1);

const dlg=$('case');
document.addEventListener('click',e=>{
 const s=e.target.closest('[data-show]');if(s){show(s.dataset.show);$('work').scrollIntoView();return}
 const o=e.target.closest('[data-open]');if(!o)return;
 const w=work.find(x=>x.id===o.dataset.open);
 $('c-body').innerHTML=`<p class="kind">${w.c} · ${w.k}</p><h2 id="c-title">${w.t}</h2>${w.img?`<img src="./images/${w.img}.webp" alt="${w.t}">`:''}<dl>${[...w.d,['Tools',w.tools]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${w.n?`<p class="caveat">${w.n}</p>`:''}${w.u?`<a class="btn dark" href="${w.u}" target="_blank" rel="noopener">${w.b||(w.c==='Planning'?'Open the template':'Open the full project')}</a>`:''}`;
 dlg.showModal();dlg.scrollTop=0;
});
$('c-close').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
show('All');

$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('derrickoansah@gmail.com');$('copied').textContent='Copied'}catch{$('copied').textContent='Copying is blocked here. The address is derrickoansah@gmail.com'}});

// Colour buttons, for trying colours before changing settings.js
const picks=[...document.querySelectorAll('[data-set]')],mark=()=>picks.forEach(x=>x.setAttribute('aria-pressed',x.dataset.set===document.documentElement.dataset.c));
picks.forEach(b=>b.addEventListener('click',()=>{document.documentElement.dataset.c=b.dataset.set;mark()}));
mark();
document.querySelector('.pick').hidden=!(SITE.showColourButtons||new URLSearchParams(location.search).has('colours'));
}
