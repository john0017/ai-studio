// Add new portfolio entries here. Each entry supplies its own case-study details.
const projects = [
  {id:"property-ai", title:"Property Market Intelligence", category:"AI", art:0, description:"An AI-assisted platform for comparing property markets using economic indicators and grounded analysis.", tools:["Python","Pandas","OpenAI API","Streamlit"], challenge:"International property comparisons require consistent data across markets, time periods and economic indicators.", approach:"Built a pipeline to clean and standardise Eurostat and ECB data. Calculated growth and price-to-rent indicators deterministically, then used an LLM to interpret validated results with evidence checks.", outcome:"Supports evidence-based market comparisons and investment committee briefs. AI interpretation is separated from source facts and calculations."},
  {id:"leo", title:"Leo the Librarian", category:"AI", art:1, description:"A Copilot Studio agent for grounded policy answers and workforce capability insights.", tools:["Copilot Studio","Dataverse","Power Automate"], challenge:"Policies and competency information can be difficult to locate across separate documents and data sources.", approach:"Connected policy and career frameworks to a conversational agent, with source references and Dataverse employee and role data. Developed competency-gap analysis and explored automated distribution.", outcome:"Demonstrates reusable patterns for knowledge retrieval, personalised development guidance and business automation. Some capabilities remain in development."},
  {id:"commentary", title:"Commentary & Reporting Hub", category:"Business apps", art:2, description:"A centralised submission and review solution for project commentary and reporting.", tools:["Power Apps","Power Automate","Dataverse","Power BI"], challenge:"Disconnected project data and email-based reviews made reporting progress difficult to track.", approach:"Mapped contributor and reviewer journeys, standardised data ingestion and built role-based submissions, approval queues, revision requests and reporting dashboards.", outcome:"Integrated submission, approval and reporting with visibility of deadlines, outstanding actions and submission history."},
  {id:"screening", title:"Property Screening Platform", category:"Data", art:3, description:"An automated screening and valuation workflow for property investment analysis.", tools:["Python","SQL","Excel","VBA","Flask"], challenge:"Spreadsheet-based screening took approximately two working days to identify suitable opportunities.", approach:"Designed a centralised property-data workflow and automated screening and valuation logic with the analyst team.", outcome:"Reduced the screening cycle to approximately three hours, according to the CV project summary."},
  {id:"ocr", title:"Document Discovery & Extraction", category:"Automation", art:4, description:"An OCR business case for identifying documents and extracting information from manual workflows.", tools:["Tesseract","OCR","Business analysis"], challenge:"An 11-person team carried out labour-intensive document discovery and data extraction.", approach:"Assessed the process, designed an OCR-based approach and presented a business case for delivery.", outcome:"Projected savings of at least three hours per person per day. The proposal was later reported as adopted; the savings were estimates."},
  {id:"transactions", title:"Transaction Data Automation", category:"Data", art:5, description:"Python workflows for high-volume transaction analysis and payment anomaly discovery.", tools:["Python","SQL","Analytics"], challenge:"Recurring financial transaction analysis required manual processing and review.", approach:"Developed data-processing workflows to identify payment anomalies and support recurring reporting and testing.", outcome:"Improved recurring analysis and reporting for finance operations."}
];

const projectVisuals = {
  "property-ai": {
    "flow": [
      "Collect market data",
      "Clean & standardise",
      "Calculate indicators",
      "AI interpretation"
    ],
    "story": [
      "Property analyst",
      "Compare markets consistently",
      "Make evidence-based comparisons"
    ],
    "service": "AI & data intelligence"
  },
  "leo": {
    "flow": [
      "Connect knowledge",
      "Retrieve relevant sources",
      "Generate grounded answer",
      "Provide guidance"
    ],
    "story": [
      "Employee",
      "Find policy or skills guidance",
      "Access relevant, sourced information"
    ],
    "service": "AI agents & knowledge systems"
  },
  "commentary": {
    "flow": [
      "Submit commentary",
      "Review submission",
      "Approve or request revision",
      "Report progress"
    ],
    "story": [
      "Project contributor",
      "Submit and track commentary",
      "See deadlines and review status"
    ],
    "service": "Business apps & workflows"
  },
  "screening": {
    "flow": [
      "Collect property data",
      "Apply screening rules",
      "Calculate valuations",
      "Review opportunities"
    ],
    "story": [
      "Investment analyst",
      "Screen properties efficiently",
      "Shortlist suitable opportunities"
    ],
    "service": "Data platforms & automation"
  },
  "ocr": {
    "flow": [
      "Discover documents",
      "Extract text with OCR",
      "Review extracted information",
      "Assess time savings"
    ],
    "story": [
      "Operations team member",
      "Reduce manual document extraction",
      "Spend less time on repetitive work"
    ],
    "service": "Process discovery & OCR"
  },
  "transactions": {
    "flow": [
      "Retrieve transactions",
      "Process data",
      "Identify anomalies",
      "Produce reporting"
    ],
    "story": [
      "Finance analyst",
      "Review recurring transactions",
      "Identify anomalies more efficiently"
    ],
    "service": "Data processing & reporting"
  }
};

const categories = ["All","AI","Automation","Data","Business apps","Saved"];
let selected = "All";
let saved = new Set();
try { saved = new Set(JSON.parse(localStorage.getItem("studio-saved") || "[]")); } catch {}
const el = id => document.getElementById(id);
function artwork(n) {
 const palettes = [["#dce4ff","#4359b6"],["#e9dcff","#7151ab"],["#d2eeea","#247a72"],["#e6e9fa","#5869a1"],["#f9e3ce","#a8602d"],["#d9e8f4","#346c93"]];
 const [bg,ink] = palettes[n];
 let shapes = "";
 if(n===0 || n===3 || n===5) {
   for(let i=0;i<13;i++){let h=18+((i*17+n*13)%58);shapes += `<rect x="${36+i*23}" y="${108-h}" width="12" height="${h}" rx="3" fill="${ink}" opacity="${.28+i*.045}"/>`;}
   shapes += `<path d="M25 94 Q75 20 120 62 T220 39 T350 31" fill="none" stroke="${ink}" stroke-width="2.5"/>`;
 } else if(n===1) {
   for(let i=0;i<5;i++) shapes += `<ellipse cx="195" cy="64" rx="88" ry="25" transform="rotate(${i*36} 195 64)" fill="none" stroke="${ink}" stroke-width="1.6"/>`;
   shapes += `<circle cx="195" cy="64" r="13" fill="${ink}"/>`;
 } else {
   for(let i=0;i<4;i++){let x=40+i*78;shapes += `<rect x="${x}" y="${29+(i%2)*18}" width="53" height="48" rx="8" fill="${ink}" opacity=".22" stroke="${ink}"/><path d="M${x+12} ${45+(i%2)*18}h29m-29 9h20" stroke="${ink}" stroke-width="2"/>`;if(i<3)shapes+=`<path d="M${x+53} ${53+(i%2)*18}l25 0" stroke="${ink}" stroke-width="2" stroke-dasharray="3 3"/>`;}
 }
 return `<svg viewBox="0 0 390 125" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="390" height="125" fill="${bg}"/><g stroke="${ink}" opacity=".1">${Array.from({length:20},(_,i)=>`<path d="M${i*22} 0v125"/>`).join("")}${Array.from({length:7},(_,i)=>`<path d="M0 ${i*22}h390"/>`).join("")}</g>${shapes}</svg>`;
}
function render() {
 el("filters").innerHTML=categories.map(c=>`<button class="filter ${c===selected?"active":""}" aria-pressed="${c===selected}" data-filter="${c}">${c}</button>`).join("");
 const q=el("search").value.trim().toLowerCase();
 const shown=projects.filter(p=>(selected==="All" || (selected==="Saved"?saved.has(p.id):p.category===selected)) && [p.title,p.description,p.category,...p.tools].join(" ").toLowerCase().includes(q));
 el("count").textContent=`${shown.length} project${shown.length===1?"":"s"}`;
 el("cards").innerHTML=shown.length?shown.map(p=>`<article class="card"><div class="cover">${artwork(p.art)}<button class="save" data-save="${p.id}" aria-label="Save ${p.title}" aria-pressed="${saved.has(p.id)}">${saved.has(p.id)?"★":"☆"}</button></div><div class="cardbody"><div class="category">${p.category}</div><h3>${p.title}</h3><p>${p.description}</p><div class="chips">${p.tools.map(t=>`<span class="chip">${t}</span>`).join("")}</div><button class="lab-launch" data-open="${p.id}">Try Studio Lab ↗</button><button class="open" data-open="${p.id}">View case study ↗</button></div></article>`).join(""):`<div class="empty">No projects match this view. Try another filter or search.</div>`;
}
el("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(b){selected=b.dataset.filter;render();}});
el("search").addEventListener("input",render);
const demos=[
[['Analyst','Data pipeline','Analytics','AI output'],['Select market','Clean data','Calculate metrics','Validate results','Generate brief','Review insights'],'Compare two property markets.','Market indicators processed and comparison brief prepared.',8,.5,4,'Property analyst'],
[['Employee','AI agent','Knowledge','Response'],['Ask Leo','Interpret query','Policy documents','Dataverse','Ground answer','Receive answer'],'Where can I find our annual leave policy?','Relevant policy located. A grounded response with a source reference is ready.',.25,1/60,40,'Employee'],
[['Contributor','Application','Review','Reporting'],['Submit update','Validate entry','Review queue','Check status','Publish update','View progress'],'Submit a project status update.','Commentary processed and reporting status updated in this simulation.',1,.25,20,'Project contributor'],
[['Analyst','Data pipeline','Screening','Results'],['Set criteria','Load records','Filter assets','Value assets','Build shortlist','Review assets'],'Find properties matching investment criteria.','Illustrative property shortlist generated.',16,3,4,'Investment analyst'],
[['Operations','Documents','OCR','Output'],['Request data','Find documents','Scan text','Extract fields','Prepare records','Review results'],'Extract information from a document.','Example document fields extracted. Conceptual business-case simulation.',4,1,20,'Operations employee'],
[['Finance','Data pipeline','Analysis','Reporting'],['Start review','Load records','Check payments','Flag anomalies','Build report','Review report'],'Check transactions for anomalies.','Illustrative transaction report generated with flagged records.',1,1/60,20,'Finance analyst']];
const positions=[[126,18,112,38],[126,98,130,38],[112,178,132,38],[283,178,132,38],[225,258,145,38],[303,18,112,38]], routes=['M182 56V98','M191 136V154H178V178','M191 136V154H349V178','M178 216V236H297V258','M349 216V236H297V258','M370 277H429V37H415'], stages=[[[0],[]],[[1],[0]],[[2,3],[1,2]],[[4],[3,4]],[[5],[5]]];
let current=0,stage=-1,timer=null;const q=s=>el('detailbody').querySelector(s);const fmt=n=>Number(n.toFixed(2)).toLocaleString('en-IE');
function benefits(d,p){
 const [,,,,before,after,freq]=d, annual=(before-after)*freq*12;
 const time=h=>h<1?fmt(h*60)+' min':fmt(h)+' hrs';
 const day=h=>Number((h/8).toFixed(3)).toLocaleString('en-IE');
 function people(h,kind){
  const count=h/8, total=Math.max(1,Math.ceil(before/8));
  return '<svg class="person-chart" viewBox="0 0 '+(total*34)+' 62" aria-hidden="true">'+Array.from({length:total},(_,i)=>{
   const f=Math.max(0,Math.min(1,count-i)), id='person-'+kind+'-'+i;
   const shape='<circle cx="17" cy="10" r="8"/><rect x="4" y="21" width="26" height="23" rx="8"/><rect x="8" y="37" width="8" height="23" rx="4"/><rect x="18" y="37" width="8" height="23" rx="4"/>';
   return '<g transform="translate('+(i*34)+' 0)"><defs><clipPath id="'+id+'">'+shape+'</clipPath></defs><g fill="#cdd4e3">'+shape+'</g><rect x="0" y="'+(62*(1-f))+'" width="34" height="'+(62*f)+'" fill="#5266b6" clip-path="url(#'+id+')"/></g>';
  }).join('')+'</svg>';
 }
 return `<div class="benefit-heading">Business impact <small>Estimated</small></div>
 <div class="benefit-metrics">${[[time(before-after),'Time saved per cycle'],[Math.round((1-after/before)*100)+'%','Effort reduction'],[fmt(annual/8)+' days','Annual capacity released'],[Number((annual/1920).toPrecision(2)).toLocaleString('en-IE')+' FTE','Equivalent annual capacity']].map(([v,l])=>`<div class="metric"><strong>${v}</strong><small>${l}</small></div>`).join('')}</div>
 <div class="benefit-columns"><section class="benefit-section"><h3>Manpower comparison</h3><div class="v3-grid">${[[before,'Before automation','before'],[after,'After automation','after']].map(([h,l,k])=>`<div class="metric manpower"><small>${l}</small>${people(h,k)}<strong>${day(h)} person-days</strong><small>${time(h)} assumed human effort</small></div>`).join('')}</div><h3>Human effort per cycle</h3>${[[before,'Before'],[after,'After']].map(([h,l])=>`<div class="barlabel">${l}<span>${time(h)}</span></div><div class="impactbar"><i style="width:${h/before*100}%"></i></div>`).join('')}</section>
 <section class="benefit-section"><h3>Operational benefits</h3><ul class="benefit-list"><li>Reduced repetitive workload</li><li>${projectVisuals[p.id].story[2]}</li><li>More capacity for higher-value work</li></ul></section></div>
 <p class="assumptions">Illustrative assumptions: ${freq} cycles/month for one worker; 8-hour days; 1,920 hours/FTE/year. Human effort assumed equal to task duration; not measured headcount reductions or cash savings.</p>`
}
function stop(){clearInterval(timer);timer=null;if(q('[data-run]'))q('[data-run]').textContent=stage===4?'↻ Replay':'▶ Run'}
function reset(){stop();stage=-1;q('[data-run]').textContent='▶ Run';q('.v3-svg').querySelectorAll('.node,.edge').forEach(e=>e.classList.remove('active','done'));q('#packet').setAttribute('opacity','0');q('.v3-progress i').style.width='0%';q('.v3-status').textContent='Ready';renderTrace();q('.v3-result').innerHTML='<b>Example request</b><br>'+demos[current][2]}
const traceDetails=[
['Capture the markets and comparison criteria.','Standardise economic series and handle missing values.','Calculate indicators and check evidence consistency.','Draft a brief from validated metrics.','Present the comparison for analyst review.'],
['Capture the employee policy question.','Identify intent and relevant knowledge sources.','Retrieve policy passages; check whether structured records are relevant.','Compose an answer grounded in retrieved evidence.','Return the answer with source references.'],
['Capture contributor commentary and project details.','Check required fields and submission format.','Route to the review queue and inspect approval status.','Prepare the approved update for reporting.','Display progress and outstanding actions.'],
['Capture investment screening criteria.','Retrieve and standardise property records.','Apply filters and calculate indicative valuations.','Assemble matching assets into a shortlist.','Present the shortlist for analyst review.'],
['Capture the requested document fields.','Locate candidate documents for processing.','Recognise text and extract relevant fields.','Structure extracted values for review.','Present sample records for human validation.'],
['Capture the transaction review request.','Load and standardise transaction records.','Check payments and flag unusual records.','Compile findings into a review report.','Present flagged items for human investigation.']];
function renderTrace(){
 const trace=q('.v3-logs'); if(!trace)return;
 trace.innerHTML=stages.map(([ns],i)=>`<div class="trace-row ${i<=stage?'revealed':''} ${i===stage?'current':''}"><span class="trace-indicator">${i<stage?'✓':String(i+1).padStart(2,'0')}</span><div><strong>${ns.map(n=>demos[current][1][n]).join(' + ')}</strong><span class="trace-context">${traceDetails[current][i]}</span></div></div>`).join('')+`<div class="trace-complete ${stage===4||stage===-1?'revealed':''}">${stage===-1?'Ready · Run to follow the workflow.':'✓ Simulation complete'}</div>`;
}
function advance(){if(stage===4){stop();return}stage++;const [ns,es]=stages[stage];q('.v3-svg').querySelectorAll('.node.active').forEach(e=>{e.classList.remove('active');e.classList.add('done')});q('.v3-svg').querySelectorAll('.edge').forEach(e=>e.classList.remove('active'));ns.forEach(n=>q('#n'+n).classList.add('active'));es.forEach(n=>q('#e'+n).classList.add('active'));if(es.length){q('#motion').setAttribute('path',routes[es[0]]);q('#packet').setAttribute('opacity','1');try{q('#motion').beginElement()}catch{}}q('.v3-progress i').style.width=(stage+1)*20+'%';q('.v3-status').textContent=(stage+1)+' / 5';renderTrace();if(stage===4){q('.v3-result').innerHTML='<b>Result</b><br>'+demos[current][3];stop()}}
function load(i){stop();current=i;const p=projects[i],d=demos[i];el('detailbody').innerHTML=`<div class="v3"><div class="v3-nav"><button data-prev ${i===0?'disabled':''} aria-label="Previous project">←</button><small>PROJECT ${String(i+1).padStart(2,'0')} / 06</small><button data-forward ${i===5?'disabled':''} aria-label="Next project">→</button></div><div class="v3-head"><div class="category">${p.category}</div><h2 id="project-title">${p.title}</h2><p>${p.description}</p><div class="chips">${p.tools.map(t=>`<span class="chip">${t}</span>`).join('')}</div></div><div class="v3-tabs">${['Overview','Studio Lab','User story','Benefits'].map((t,j)=>`<button data-view="${j}" aria-pressed="${j===1}">${t}</button>`).join('')}</div><div class="v3-panel" data-page="0" hidden><h3>The challenge</h3><p>${p.challenge}</p><h3>My approach</h3><p>${p.approach}</p><h3>Outcome</h3><p>${p.outcome}</p></div><div class="v3-panel" data-page="1"><div class="v3-canvas"><div class="v3-canvas-head"><b>System architecture</b><small>● INTERACTIVE SIMULATION</small></div><svg class="v3-svg" viewBox="0 0 440 328" preserveAspectRatio="xMidYMid meet" width="440" height="328"><defs><pattern id="workflow-grid" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="#6c80b0" opacity=".22"/></pattern><filter id="workflow-glow" x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#8195c3"/></marker></defs><rect width="440" height="328" fill="url(#workflow-grid)"/>${d[0].map((l,j)=>`<rect x="8" y="${j*80+5}" width="424" height="72" rx="8" fill="${j%2?'#ffffff04':'#ffffff08'}" stroke="#ffffff0d"/><rect x="8" y="${j*80+5}" width="3" height="72" rx="1.5" fill="#7188c4"/><text class="lane-label" x="20" y="${j*80+37}">${l}</text><text x="20" y="${j*80+50}" font-size="8" fill="#687caa">0${j+1}</text>`).join('')}<g marker-end="url(#arrow)">${routes.map((r,j)=>`<path class="edge" id="e${j}" d="${r}"/>`).join('')}</g>${d[1].map((n,j)=>{const [x,y,w,h]=positions[j];return `<g class="node" id="n${j}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/><text class="number" x="${x+w/2}" y="${y+12}">0${j+1}</text><text x="${x+w/2}" y="${y+27}">${n}</text></g>`}).join('')}<circle id="packet" r="4" fill="#c6d6ff" opacity="0" filter="url(#workflow-glow)"><animateMotion id="motion" dur=".8s" begin="indefinite" fill="freeze" path="M0 0L0 0"/></circle></svg><div class="v3-progress"><i></i></div><div class="v3-controls"><button data-run>▶ Run</button><button data-step>Step →</button><button data-reset>↺</button><span class="v3-status">Ready</span></div></div><div class="v3-grid v3-below"><div><header>◉ EXECUTION TRACE</header><div class="v3-logs"></div></div><div><header>USER EXPERIENCE</header><div class="v3-result"></div></div></div></div><div class="v3-panel" data-page="2" hidden><div class="v3-grid">${[['👤','The user',d[7]],['◎','The friction',p.challenge],['⚙','The solution',p.approach],['↗','The value',p.outcome]].map(([a,b,c])=>`<div class="story-item"><span>${a}</span><h3>${b}</h3><p>${c}</p></div>`).join('')}</div></div><div class="v3-panel" data-page="3" hidden>${benefits(d,p)}</div><div class="v3-foot">STUDIO LABS / Illustrative simulation, not connected to production systems.</div></div>`;reset()}
el('cards').addEventListener('click',e=>{const save=e.target.closest('[data-save]');if(save){const id=save.dataset.save;saved.has(id)?saved.delete(id):saved.add(id);try{localStorage.setItem('studio-saved',JSON.stringify([...saved]))}catch{}render();return}const b=e.target.closest('[data-open]');if(b){load(projects.findIndex(p=>p.id===b.dataset.open));el('detail').showModal()}});
el('detailbody').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-prev'))load(current-1);else if(b.hasAttribute('data-forward'))load(current+1);else if(b.hasAttribute('data-view')){stop();el('detailbody').querySelectorAll('[data-page]').forEach(x=>x.hidden=x.dataset.page!==b.dataset.view);el('detailbody').querySelectorAll('[data-view]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}else if(b.hasAttribute('data-run')){if(timer){stop();return}if(stage===4)reset();advance();if(stage<4){b.textContent='Ⅱ Pause';timer=setInterval(advance,1450)}}else if(b.hasAttribute('data-step')){stop();if(stage===4)reset();advance()}else if(b.hasAttribute('data-reset'))reset()});
el('detail').addEventListener('close',stop);el('close').onclick=()=>el('detail').close();el('detail').addEventListener('click',e=>{if(e.target===el('detail'))el('detail').close()});el('tags').innerHTML=['Python','SQL','OpenAI API','Copilot Studio','Power Apps','Power Automate','Power BI','Dataverse','Streamlit','Flask','Excel','Git','BPMN','REST APIs'].map(t=>`<span class="tag">${t}</span>`).join('');render();
