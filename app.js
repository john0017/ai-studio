// Add new portfolio entries here. Each entry supplies its own case-study details.
const projects = [
  {id:"property-ai", title:"Property Market Intelligence", category:"AI", art:0, description:"An AI-assisted platform for comparing property markets using economic indicators and grounded analysis.", tools:["Python","Pandas","OpenAI API","Streamlit"], challenge:"International property comparisons require consistent data across markets, time periods and economic indicators.", approach:"Built a pipeline to clean and standardise Eurostat and ECB data. Calculated growth and price-to-rent indicators deterministically, then used an LLM to interpret validated results with evidence checks.", outcome:"Supports evidence-based market comparisons and investment committee briefs. AI interpretation is separated from source facts and calculations."},
  {id:"leo", title:"Leo the Librarian", category:"AI", art:1, description:"A Copilot Studio agent for grounded policy answers and workforce capability insights.", tools:["Copilot Studio","Dataverse","Power Automate"], challenge:"Policies and competency information can be difficult to locate across separate documents and data sources.", approach:"Connected policy and career frameworks to a conversational agent, with source references and Dataverse employee and role data. Developed competency-gap analysis and explored automated distribution.", outcome:"Demonstrates reusable patterns for knowledge retrieval, personalised development guidance and business automation. Some capabilities remain in development."},
  {id:"commentary", title:"Commentary & Reporting Hub", category:"Business apps", art:2, description:"A centralised submission and review solution for project commentary and reporting.", tools:["Power Apps","Power Automate","Dataverse","Power BI"], challenge:"Disconnected project data and email-based reviews made reporting progress difficult to track.", approach:"Mapped contributor and reviewer journeys, standardised data ingestion and built role-based submissions, approval queues, revision requests and reporting dashboards.", outcome:"Integrated submission, approval and reporting with visibility of deadlines, outstanding actions and submission history."},
  {id:"screening", title:"Property Screening Platform", category:"Data", art:3, description:"An automated screening and valuation workflow for property investment analysis.", tools:["Python","SQL","Excel","VBA","Flask"], challenge:"Spreadsheet-based screening took approximately two working days to identify suitable opportunities.", approach:"Designed a centralised property-data workflow and automated screening and valuation logic with the analyst team.", outcome:"Reduced the screening cycle to approximately three hours, according to the CV project summary."},
  {id:"ocr", title:"Document Discovery & Extraction", category:"Automation", art:4, description:"An OCR business case for identifying documents and extracting information from manual workflows.", tools:["Tesseract","OCR","Business analysis"], challenge:"An 11-person team carried out labour-intensive document discovery and data extraction.", approach:"Assessed the process, designed an OCR-based approach and presented a business case for delivery.", outcome:"Projected savings of at least three hours per person per day. The proposal was later reported as adopted; the savings were estimates."},
  {id:"transactions", title:"Transaction Data Automation", category:"Data", art:5, description:"Python workflows for high-volume transaction analysis and payment anomaly discovery.", tools:["Python","SQL","Analytics"], challenge:"Recurring financial transaction analysis required manual processing and review.", approach:"Developed data-processing workflows to identify payment anomalies and support recurring reporting and testing.", outcome:"Improved recurring analysis and reporting for finance operations."}
];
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
 el("cards").innerHTML=shown.length?shown.map(p=>`<article class="card"><div class="cover">${artwork(p.art)}<button class="save" data-save="${p.id}" aria-label="Save ${p.title}" aria-pressed="${saved.has(p.id)}">${saved.has(p.id)?"★":"☆"}</button></div><div class="cardbody"><div class="category">${p.category}</div><h3>${p.title}</h3><p>${p.description}</p><div class="chips">${p.tools.map(t=>`<span class="chip">${t}</span>`).join("")}</div><button class="open" data-open="${p.id}">View case study ↗</button></div></article>`).join(""):`<div class="empty">No projects match this view. Try another filter or search.</div>`;
}
el("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(b){selected=b.dataset.filter;render();}});
el("search").addEventListener("input",render);
el("cards").addEventListener("click",e=>{
 const save=e.target.closest("[data-save]");
 if(save){const id=save.dataset.save;saved.has(id)?saved.delete(id):saved.add(id);try{localStorage.setItem("studio-saved",JSON.stringify([...saved]));}catch{} render();return;}
 const open=e.target.closest("[data-open]");
 if(open){const p=projects.find(x=>x.id===open.dataset.open);el("detailbody").innerHTML=`<div class="category">${p.category} · Case study</div><h2>${p.title}</h2><p>${p.description}</p><div class="chips">${p.tools.map(t=>`<span class="chip">${t}</span>`).join("")}</div><h4>The challenge</h4><p>${p.challenge}</p><h4>My approach</h4><p>${p.approach}</p><h4>Outcome</h4><p>${p.outcome}</p>`;el("detail").showModal();}
});
el("close").onclick=()=>el("detail").close();
el("detail").addEventListener("click",e=>{if(e.target===el("detail"))el("detail").close();});
el("tags").innerHTML=["Python","SQL","OpenAI API","Copilot Studio","Power Apps","Power Automate","Power BI","Dataverse","Streamlit","Flask","Excel","Git","BPMN","REST APIs"].map(t=>`<span class="tag">${t}</span>`).join("");
render();
