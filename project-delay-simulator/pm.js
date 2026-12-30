// Sample project. Durations in weeks, costs in thousands of US dollars. All figures are fictional.
{
const $=i=>document.getElementById(i);
const T=[
['A','Start-up and agreements',4,[],24],
['B','Community consultation',4,['A'],18],
['C','Renovate the three centres',12,['A'],120],
['D','Order and ship equipment',14,['A'],90],
['E','Install and test equipment',3,['C','D'],15],
['F','Recruit and prepare trainers',8,['B'],36],
['G','Enrol 300 students',4,['B'],12],
['H','Deliver training',20,['E','F','G'],130],
['I','Work placements',7,['H'],40],
['J','Final review and close-out',4,['I'],25]];
const PLAN=52,GRANT=56,WEEK=3,TOTAL=700,OVER=3,CUT=4,OVERCOST=6,CRASHCOST=20;
const acts=T.reduce((s,t)=>s+t[4],0),CONT=TOTAL-acts-PLAN*WEEK;

// Critical path method: earliest dates forward, latest dates back.
const plan=(task,late,over,crash)=>{
 const r={};
 for(const [id,,dur,pre] of T){
  const d=dur+(id===task?late:0)-(id==='H'&&crash?CUT:0);
  const s=Math.max(0,...pre.map(p=>r[p].f-(over&&id==='H'&&p==='E'?OVER:0)));
  r[id]={s,d,f:s+d};
 }
 const end=r.J.f;
 for(const [id] of [...T].reverse()){
  const next=T.filter(t=>t[3].includes(id));
  const lf=next.length?Math.min(...next.map(t=>r[t[0]].ls+(over&&t[0]==='H'&&id==='E'?OVER:0))):end;
  r[id].ls=lf-r[id].d;r[id].spare=r[id].ls-r[id].s;
 }
 const staff=end*WEEK,resp=(over?OVERCOST:0)+(crash?CRASHCOST:0);
 return{r,end,staff,resp,extra:(end-PLAN)*WEEK+resp,left:CONT-(end-PLAN)*WEEK-resp};
};
const base=plan('A',0,false,false);
const usd=k=>(k<0?'-':'')+'USD '+Math.abs(k*1000).toLocaleString('en-US');
const wk=n=>`${n} ${n===1?'week':'weeks'}`;
const name=id=>T.find(t=>t[0]===id)[1];
const fits=p=>p.end<=GRANT&&p.left>=0;
const ways=[[0,0,'no response'],[1,0,'overlapping the work'],[0,1,'adding a second training team'],[1,1,'doing both']];

const advise=(task,late,over,crash,now)=>{
 const none=plan(task,late,0,0);
 if(!late)return over||crash?['There is no delay to fix','The response still changes the end date and the cost, but this project does not need it.']:['Everything is on plan','Try a delay to see what changes.'];
 if(none.end===PLAN&&(over||crash))return['You do not need a response here',`This activity had ${wk(base.r[task].spare)} of spare time, which covers the delay. I would keep the response ready in case something else slips.`];
 if(none.end===PLAN)return['No action needed',`This activity had ${wk(base.r[task].spare)} of spare time, so the end date does not move. I would watch it closely${none.r[task].spare?'':', because the spare time is now used up'}.`];
 const good=ways.map(([o,c,n])=>({o,c,n,p:plan(task,late,o,c)})).filter(w=>fits(w.p)).sort((a,b)=>b.p.left-a.p.left);
 if(!good.length)return['Ask the funder for an extension now',`No choice here keeps the project inside both the grant period and the budget. With both responses it ends in week ${plan(task,late,1,1).end}${plan(task,late,1,1).left<0?` and goes ${usd(-plan(task,late,1,1).left)} over budget`:''}. I would send the funder a revised plan straight away.`];
 const best=good[0];
 if(!!best.o===over&&!!best.c===crash)return[best.o||best.c?'This response works':'Accept the delay',`The project ends in week ${now.end}, inside the grant period, at the lowest cost of the options here. ${best.o||best.c?'I would agree it with partners and record the decision.':'I would tell the funder and keep the remaining contingency for later problems.'}`];
 if(fits(now))return['This works, but costs more than it needs to',`The cheapest choice that meets the deadline is ${best.n}. It leaves ${usd(best.p.left)} of contingency.`];
 return[now.end>GRANT?'The project misses the grant deadline':'The contingency has run out',`Try ${best.n}. It ends the project in week ${best.p.end} and leaves ${usd(best.p.left)} of contingency.`];
};

const risks=(task,late,over,crash,p)=>{
 const hit=id=>task===id&&late>0,cap=n=>Math.max(1,Math.min(5,n));
 const buf=GRANT-p.end;
 return[
 ['Equipment arrives late',hit('D')?5:3,4,'Order early, and agree delivery dates and penalties in the contract.','Procurement officer',hit('D')],
 ['Renovation overruns',hit('C')?5:3,p.r.C.spare>0?3:4,'Inspect each site every week and pay by completed stage.','Site engineer',hit('C')],
 ['Too few qualified trainers',hit('F')?5:2,p.r.F.spare>0?3:4,'Advertise early and keep a reserve list.','Training lead',hit('F')],
 ['Work continues after the grant closes',buf<0?5:buf<2?4:buf<4?3:2,5,'Review the end date every month and warn the funder early.','Project manager',buf<0],
 ['Contingency runs out',p.left<0?5:p.left<10?4:p.left<20?3:2,4,'The project manager approves every use of contingency.','Finance officer',p.left<0],
 ['Rushed training lowers quality',cap(1+(over?1:0)+(crash?2:0)),4,'Observe classes and check student results every month.','Training lead',false]
 ].map(([n,l,i,resp,own,now],k)=>({k:k+1,n,l,i,sc:l*i,resp,own,now}));
};
const lvl=s=>s>=15?'hi':s>=8?'md':'lo',word={hi:'High',md:'Medium',lo:'Low'};

const pres=[['Equipment 6 weeks late','D',6],['Renovation 2 weeks late','C',2],['Trainers 5 weeks late','F',5],['Equipment 10 weeks late','D',10]];
$('task').innerHTML=T.map(t=>`<option value="${t[0]}">${t[1]}</option>`).join('');$('task').value='D';
$('pre').innerHTML=pres.map((p,i)=>`<button type="button" data-p="${i}">${p[0]}</button>`).join('');
const SPAN=66,pc=w=>w/SPAN*100;

const draw=()=>{
 const task=$('task').value,late=+$('delay').value,over=$('over').checked,crash=$('crash').checked,p=plan(task,late,over,crash);
 $('d-out').textContent=late;$('delay').setAttribute('aria-valuetext',wk(late));
 document.querySelectorAll('[data-p]').forEach(b=>{const q=pres[b.dataset.p];b.setAttribute('aria-pressed',q[1]===task&&q[2]===late)});
 const gap=GRANT-p.end;
 $('nums').innerHTML=[
  [`Week ${p.end}`,p.end===PLAN?'finish, as planned':`finish, ${wk(Math.abs(p.end-PLAN))} ${p.end>PLAN?'later':'earlier'} than planned`,0],
  [gap<0?`${wk(-gap)} over`:wk(gap),gap<0?'past the grant deadline':'to spare before the grant closes',gap<0],
  [usd(p.left),`contingency left, from ${usd(CONT)}`,p.left<0]].map(([b,s,x])=>`<p class="${x?'bad':''}"><b>${b}</b><span>${s}</span></p>`).join('');
 const [h,t]=advise(task,late,over,crash,p);$('advice').innerHTML=`<h3>${h}</h3><p>${t}</p>`;
 const line=`<u style="left:${pc(GRANT)}%"></u>`;
 $('gantt').innerHTML=T.map(([id,n])=>{const x=p.r[id],o=base.r[id];return`<div class="g ${id===task&&late?'hit':''}"><span>${n}<small>Weeks ${x.s+1} to ${x.f}${x.spare?`, ${wk(x.spare)} spare`:', critical'}</small></span><s><i class="b ${x.spare?'ok':'crit'}" style="left:${pc(x.s)}%;width:${pc(x.d)}%"></i><i class="base" style="left:${pc(o.s)}%;width:${pc(o.d)}%"></i>${line}</s></div>`}).join('')+`<div class="g ax"><span></span><s>${[0,13,26,39,52].map(w=>`<em style="left:${pc(w)}%${w?'':';translate:0'}">${w?'Week '+w:'Start'}</em>`).join('')}<em class="end" style="left:${pc(GRANT)}%;translate:-100% 0">Grant closes, week 56</em></s></div>`;
 const staff0=PLAN*WEEK,rows=[['Buildings and equipment',225,0],['Training and placements',218,p.resp],['Start-up, consultation and review',67,0],['Staff and office',Math.min(staff0,p.staff),Math.max(0,p.staff-staff0)]];
 const spend=acts+p.staff+p.resp;
 $('bsay').textContent=p.extra>0?`Your choices add ${usd(p.extra)}, which comes from the contingency.`:p.extra<0?`Finishing early saves ${usd(-p.extra)} overall.`:'Spending matches the original plan.';
 $('bud').innerHTML=rows.map(([n,a,e])=>`<div class="b1"><span>${n}</span><s><i style="width:${a/2.6}%"></i>${e?`<i style="width:${e/2.6}%"></i>`:''}</s><b>${usd(a+e)}${e?`<br><small>+${usd(e)}</small>`:''}</b></div>`).join('')+`<div class="b1"><span>Contingency left</span><s><i class="cl" style="width:${Math.max(0,p.left)/2.6}%"></i></s><b>${usd(p.left)}</b></div><div class="b1 tot"><span>Forecast spending</span><span>${spend>TOTAL?`Over the budget of ${usd(TOTAL)}`:`Within the budget of ${usd(TOTAL)}`}</span><b>${usd(spend)}</b></div>`;
 const R=risks(task,late,over,crash,p);
 $('mx').innerHTML=[5,4,3,2,1].map(l=>[1,2,3,4,5].map(i=>`<div class="${lvl(l*i)}">${R.filter(r=>r.l===l&&r.i===i).map(r=>`<b>${r.k}</b>`).join('')}</div>`).join('')).join('');
 $('rl').innerHTML=[...R].sort((a,b)=>b.sc-a.sc).map(r=>`<li><i>${r.k}</i><span><b>${r.n}${r.now?(r.k===4||r.k===5?' (expected on this plan)':' (happening now)'):''}</b><small>${r.resp} Owner: ${r.own.toLowerCase()}.</small></span><em class="${lvl(r.sc)}">${word[lvl(r.sc)]} ${r.sc}</em></li>`).join('');
};
for(const i of ['task','delay','over','crash'])$(i).addEventListener('input',draw);
$('pre').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const q=pres[b.dataset.p];$('task').value=q[1];$('delay').value=q[2];$('over').checked=$('crash').checked=false;draw()});
draw();
globalThis.pmPlan=plan;
}
