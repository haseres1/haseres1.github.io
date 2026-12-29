const projects = [
 {name:"PolicyDesk",category:"ai",label:"AI & automation",kind:"Reference implementation",image:"enterprise-ai-assistant.jpg",description:"A role-aware policy assistant that retrieves authorized evidence, cites its source, and abstains when a question cannot be answered safely.",stack:["Python","FastAPI","Retrieval","scikit-learn"],problem:"A business assistant must answer questions from appropriate sources without revealing information a user has no right to access.",solution:"Filter documents by role before retrieval; route structured requests separately, verify evidence, and return an authorized answer or abstain.",flow:["Authenticated identity","Role-scoped sources","Retrieval","Evidence check","Answer or abstain"],evidence:"A 28-prompt synthetic regression fixture checked expected source retrieval and abstentions. This is not a measure of real-world model accuracy.",limit:"December 2026 independent, AI-assisted reference implementation. Uses fictional policy and identity data; no client deployment is claimed."},
 {name:"Retail Lakehouse",category:"data",label:"Data engineering",kind:"Reference implementation",image:"enterprise-data-platform.jpg",description:"An incremental retail processing pipeline that validates late changes, reconciles totals and protects the last good analytical export.",stack:["Python","SQL","PySpark","Azure Data Factory"],problem:"Retail data can arrive late, repeat or conflict. Simply overwriting the current report can publish incorrect revenue and profit.",solution:"Keep the winning version of each order line, quarantine conflicts, reconcile totals, and replace downstream exports only after validation.",flow:["Versioned CSV","Validation","Current orders","Reconciliation","Monthly export"],evidence:"In the documented synthetic run, 2,152 active lines produced $832,576.37 revenue and $113,637.62 profit. These figures are fixture output, not actual company performance.",limit:"December 2026 independent, AI-assisted implementation. Local incremental SQLite pipeline and full-history Spark path; Azure orchestration requires configured workspace."},
 {name:"ApprovalFlow",category:"ai",label:"Business automation",kind:"Reference implementation",image:"business-process-automation.jpg",description:"A purchase approval workflow with threshold-based routing, separation of duties, recorded decisions and retries.",stack:["FastAPI","SQLite","Power Platform","Power Fx"],problem:"An approval must route to the correct decision-maker and remain safe when review requests are repeated, stale or concurrent.",solution:"Check identity and workflow version at each decision. Route higher-value purchases through finance and record both outcomes and reasons.",flow:["Purchase request","Role and site checks","Approval","Audit trail","Delivery queue"],evidence:"The documented synthetic scenario verifies that 100 units at $49.99 require manager approval, while 100 units at $50.00 also require finance review.",limit:"December 2026 independent, AI-assisted implementation. Connector and Power Fx examples require tenant-level import and identity verification."},
 {name:"InvoiceGuard",category:"ai",label:"Intelligent document processing",kind:"Reference implementation",image:"intelligent-document-processing.jpg",description:"An OCR intake and review workflow that recognizes invoice duplicates, routes inconsistencies to reviewers, and stages verified records for export.",stack:["Python","Tesseract OCR","FastAPI","PostgreSQL"],problem:"Different image files may describe the same invoice. A fingerprint alone cannot protect against duplicate accounting records.",solution:"Compare original bytes and business identifiers, preserve evidence, require independent review, then reconcile the staged ledger before export.",flow:["Document intake","Bounded OCR","Duplicate check","Human review","Staging ledger"],evidence:"The synthetic $120 invoice exercise expects unchanged retries to reuse the original result and conflicting duplicates to require review. Optional PostgreSQL integration needs further environment testing.",limit:"December 2026 independent, AI-assisted reference implementation. Supports one fictional invoice template and never initiates payment. Historical source remains private."},
 {name:"Enterprise Integration Platform",category:"integration",label:"Reliable integrations",kind:"Reference implementation",mock:"integration",description:"An outbound purchase order delivery pattern with leased workers, idempotency keys, a retry queue and failure isolation.",stack:["Python","SQLite","HTTP","REST"],problem:"Temporary partner API failures and duplicate retry requests can result in lost or repeated orders.",solution:"Record approved orders in an outbox, reserve pending work, retry the same delivery key, and separate permanent failures for review.",flow:["Approved order","SQLite outbox","Leased workers","Partner API","Delivery journal"],evidence:"The local demonstration describes six fictional orders, five successful deliveries (including a recovered retry) and one permanent failure.",limit:"Independent reference implementation with synthetic records. Durable receiver-side idempotency and production integration require further configuration."},
 {name:"Executive Analytics Dashboard",category:"data",label:"Business intelligence",kind:"Reference implementation",mock:"chart",description:"A browser-based retail margin analysis dashboard that uses filters, weighted metrics and segment export to highlight profit changes.",stack:["JavaScript","CSV","Power Query","DAX"],problem:"Reporting consumers need to identify which regions and product segments drive profitability changes, not simply view total revenue.",solution:"Validate CSV inputs, compute weighted metrics, support region and product filters, and enable filtered exports.",flow:["Monthly CSV","Schema checks","Filters","Weighted metrics","Export"],evidence:"The sample dashboard uses fictional retail records to compare monthly trends and isolate an illustrative loss segment.",limit:"Independent reference implementation. Power Query and DAX sources require Desktop validation; browser dashboard uses no real client data."},
 {name:"RFM Customer Segmentation",category:"data",label:"SQL analytics",kind:"Technical study",mock:"sql",description:"An exploratory customer analytics project using recency, frequency and monetary value to identify purchase behavior.",stack:["SQL","CTEs","Window functions","RFM"],problem:"Revenue totals alone do not show which customers are most active, valuable, or at risk of disengagement.",solution:"Explore a sample sales dataset, derive RFM measures with SQL, and analyze revenue and product co-purchase patterns.",flow:["Sample sales","Clean and explore","Aggregate RFM","Segment","Interpret"],evidence:"Documented SQL exercises include product performance, top months and customer segmentation. The source dataset is a sample, not customer information from an employer.",limit:"Earlier technical study. No underlying data or SQL script is included in the public-facing portfolio."},
 {name:"Business Intelligence Collection",category:"data",label:"Dashboard design",kind:"Project collection",mock:"chart2",description:"A collection of Power BI and Tableau visualizations covering performance, project management, marketing, HR and sales.",stack:["Power BI","Tableau","DAX","Visualization"],problem:"Different business audiences need clear measures and relevant detail without manual report reconciliation.",solution:"Develop domain-specific analytical views with metric definitions, filtering, trends and drill-down where appropriate.",flow:["Data model","Measures","Report design","Analyze","Decision"],evidence:"The collection includes six documented dashboards: streaming trends, project management, web marketing, HR analytics, sales, and simulated consulting.",limit:"Earlier portfolio work. All underlying data and report sharing links are omitted pending review."},
];
const labels={all:"All",ai:"AI & automation",data:"Data & analytics",integration:"Integration"};
const $ = (selector, root=document) => root.querySelector(selector);
const escapeHtml = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
function chart(values){return '<div class="mock-chart" aria-hidden="true">'+values.map(h=>'<i style="--h:'+h+'%"></i>').join('')+'</div><div class="mock-label"><span>Period 1</span><span>Period 12</span></div>'}
function visualization(p){
 const commonHead = (title,detail) => '<div class="mock-head"><span>'+title+'</span><small>'+detail+'</small></div>';
 if(p.mock==="integration") return '<div class="mock">'+commonHead("Delivery journal","PROCESS DESIGN")+'<div class="mini-flow"><div>Outbox</div><div>Worker</div><div>Partner</div></div><div class="mini-line"><span>Successful delivery</span><strong>Delivered</strong></div><div class="mini-line"><span>Retry queue</span><strong>Recovered</strong></div><div class="mini-line"><span>Permanent failure</span><strong>Review</strong></div></div>';
 if(p.mock==="chart"||p.mock==="chart2") return '<div class="mock">'+commonHead(p.mock==="chart"?"Margin analysis":"Analytical overview","ILLUSTRATIVE")+'<div class="mock-stat"><div><strong>Revenue</strong>Trend</div><div><strong>Profit</strong>Segment</div><div><strong>Margin</strong>Weighted</div></div>'+chart([22,38,45,30,72,55,89,64,76,49,82,95])+'</div>';
 if(p.mock==="sql") return '<div class="mock mock-sql">'+commonHead("Customer segmentation","SQL STUDY")+'<code>SELECT customer_id,<br>  MAX(order_date) AS last_purchase,<br>  COUNT(*) AS frequency,<br>  SUM(amount) AS monetary<br>FROM sample_orders<br>GROUP BY customer_id;</code></div>';
 return "";
}
const tags = p => '<div class="tags">'+p.stack.map(s=>'<span>'+escapeHtml(s)+'</span>').join('')+'</div>';
function render(filter="all"){
 const current=projects.map((p,i)=>({p,i})).filter(({p})=>filter==="all"||p.category===filter);
 $("#project-grid").innerHTML=current.map(({p,i})=>'<article class="project"><div class="project-media">'+(p.image?'<img src="'+p.image+'" loading="lazy" width="1360" height="900" alt="'+escapeHtml(p.name)+' demonstration using fictional sample data">':visualization(p))+'<span class="media-label">'+(p.image?'SYNTHETIC DEMO':'ILLUSTRATIVE VIEW')+'</span></div><div class="project-info"><div class="project-top"><span>'+escapeHtml(p.label)+'</span></div><h3>'+escapeHtml(p.name)+'</h3><p>'+escapeHtml(p.description)+'</p>'+tags(p)+'<div class="project-footer"><span class="project-type">'+escapeHtml(p.kind)+'</span><button type="button" class="detail-button" data-project="'+i+'" aria-label="View case study: '+escapeHtml(p.name)+'">Case study</button></div></div></article>').join('');
 $("#project-count").textContent=current.length+" "+(current.length===1?"project":"projects")+" shown";
}
render();
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".filter").forEach(other=>{const active=other===btn;other.classList.toggle("active",active);other.setAttribute("aria-pressed",String(active));});render(btn.dataset.filter);
}));
const dialog=$("#project-dialog");
let previousFocus;
$("#project-grid").addEventListener("click",e=>{
 const button=e.target.closest("[data-project]");
 if(!button)return;
 const p=projects[Number(button.dataset.project)];if(!p)return;
 previousFocus=button;
 $("#dialog-label").textContent=p.label+" · "+p.kind;
 $("#dialog-body").innerHTML='<h2 class="dialog-title" id="dialog-title">'+escapeHtml(p.name)+'</h2><p class="dialog-intro">'+escapeHtml(p.description)+'</p>'+tags(p)+(p.image?'<img class="dialog-image" src="'+p.image+'" alt="'+escapeHtml(p.name)+' synthetic demonstration">':'')+'<div class="dialog-content"><article><h3>Problem</h3><p>'+escapeHtml(p.problem)+'</p></article><article><h3>Approach</h3><p>'+escapeHtml(p.solution)+'</p></article></div><h3>Architecture</h3><div class="flow">'+p.flow.map(s=>'<span>'+escapeHtml(s)+'</span>').join('')+'</div><h3>Evidence &amp; results</h3><p>'+escapeHtml(p.evidence)+'</p><p class="demo-note">'+escapeHtml(p.limit)+'</p>';
 dialog.showModal();
 dialog.scrollTop=0;
 $(".dialog-close").focus();
});
$(".dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener("close",()=>{if(previousFocus?.isConnected)previousFocus.focus();});
const menu=$(".menu-toggle"),links=$("#nav-links");
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));links.classList.toggle("open",open);menu.querySelector("span").textContent=open?"−":"＋";});
links.addEventListener("click",e=>{if(e.target.closest("a")){menu.setAttribute("aria-expanded","false");links.classList.remove("open");menu.querySelector("span").textContent="＋";}});

// Two faces share one stable card footprint; hidden links cannot receive focus.
const profileCard=$("#profile-card"), profileFlip=$("#profile-flip"), profileFront=$("#profile-front"), profileBack=$("#profile-back");
profileFlip.addEventListener("click",()=>{
 const flipped=profileFlip.getAttribute("aria-pressed")!=="true";
 profileCard.classList.toggle("is-flipped",flipped);
 profileFlip.setAttribute("aria-pressed",String(flipped));
 profileFront.inert=flipped;
 profileFront.setAttribute("aria-hidden",String(flipped));
 profileBack.inert=!flipped;
 profileBack.setAttribute("aria-hidden",String(!flipped));
 $("#profile-flip-label").textContent=flipped?"Return to profile":"Flip to contact details";
});
$("#copy-portfolio").addEventListener("click",async()=>{
 const url="https://haseres1.github.io/";
 try{
  await navigator.clipboard.writeText(url);
  $("#portfolio-copy-status").textContent="Link copied.";
 }catch{
  $("#portfolio-copy-status").textContent=url;
  $("#portfolio-copy-status").style.overflowWrap="anywhere";
 }
});
