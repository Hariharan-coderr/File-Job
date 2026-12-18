const $=id=>document.getElementById(id);
const S={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const SAMPLE="Priya Raman – Frontend developer\nBuilt dashboards in React, JavaScript and TypeScript, reduced load time 40%. Used React hooks, HTML, CSS and Git daily. Worked in an agile team with strong communication. Deployed with Docker on AWS. Wrote Python scripts and SQL reports.";
const D={web:["i-web","#38240d"],data:["i-data","#c05800"],mkt:["i-mkt","#9a4d12"],des:["i-des","#713600"],cld:["i-cld","#a8742f"],bak:["i-bak","#5a3a1a"]};
const JOBS=[["React Developer","Spotmies","Hyderabad","Hybrid","₹3.8–5.8 LPA","web",["react","javascript","typescript","html","css","git"]],["Data Analyst","Northwind Labs","Chennai","Remote","₹4–6 LPA","data",["sql","excel","data analysis","tableau","python","statistics"]],["Marketing Manager","Hegnus","Bengaluru","Hybrid","₹3–5 LPA","mkt",["seo","content","campaigns","analytics","branding","copywriting"]],["Graphic Designer","Reaidy.io","Visakhapatnam","Hybrid","₹3–5 LPA","des",["figma","photoshop","illustrator","branding","ux","ui design"]],["Cloud Engineer","Stratus Works","Madurai","On-site","₹5–8 LPA","cld",["aws","docker","linux","kubernetes","devops","git"]],["Python Developer","Lumen Tech","Coimbatore","Remote","₹4–7 LPA","bak",["python","sql","django","flask","git","testing"]]];
const esc=s=>s.replace(/[.*+?^${}()|[\]\\\/]/g,"\\$&");
const AL=[[/\breact\.?js\b/g,"react"],[/\bnode\.?js\b/g,"node"],[/\bvue\.?js\b/g,"vue"],[/\bjs\b/g,"javascript"],[/\bts\b/g,"typescript"],[/\b(ms|microsoft|advanced) excel\b/g,"excel"],[/power[\s-]?bi\b/g,"power bi"],[/\bml\b/g,"machine learning"],[/\bci[\s\/-]?cd\b/g,"ci/cd"],[/\bui\s*\/\s*ux\b|\bux\s*\/\s*ui\b/g,"ui design ux"],[/problem[\s-]solving/g,"problem solving"],[/\bteam[\s-]?work\b/g,"teamwork"],[/search engine optimi[sz]ation/g,"seo"],[/amazon web services/g,"aws"],[/\bk8s\b/g,"kubernetes"],[/\bgit ?hub\b|\bgitlab\b/g,"git"],[/google cloud/g,"gcp"],[/\bpostgres(ql)?\b|\bmysql\b/g,"sql"]];
let _t,_n;const norm=t=>{if(t===_t)return _n;_t=t;let x=t.toLowerCase();for(const[r,v]of AL)x=x.replace(r,v);return _n=x};
const count=(t,s)=>{const m=norm(t).match(new RegExp("(^|[^a-z0-9+#])"+esc(s)+"(?![a-z0-9+#])","g"));return m?m.length:0};
const lvl=n=>n>=3?100:n==2?80:n==1?55:0;
const info=(j,t)=>{const lv=j[6].map(s=>lvl(count(t,s)));return{lv,p:Math.round(lv.filter(x=>x>0).length/6*100)}};
const label=p=>p>=70?"Strong match":p>=40?"Give it a try":"Low match";
const ring=p=>`<div class="ring" style="--p:${p}"><b>${p}%</b></div>`;
const dom=d=>`<div class="dom" style="background:${D[d][1]}"><svg><use href="#${D[d][0]}"/></svg></div>`;
function hex(labels,lv){
 const cx=160,cy=135,R=88,A=i=>-Math.PI/2+i*Math.PI/3,P=(i,f)=>[(cx+R*f*Math.cos(A(i))).toFixed(1),(cy+R*f*Math.sin(A(i))).toFixed(1)],pts=f=>labels.map((_,i)=>P(i,f)).join(" ");
 const mine=lv.map((v,i)=>P(i,Math.max(v,6)/100)).join(" ");
 return `<svg class="hx" viewBox="0 0 320 270" role="img" aria-label="Hexagon skill chart">`+
 [.33,.66,1].map((f,k)=>`<polygon class="gr" pathLength="1" style="--k:${k}" points="${pts(f)}"/>`).join("")+
 labels.map((_,i)=>`<line class="gr" pathLength="1" style="--k:${i%3}" x1="${cx}" y1="${cy}" x2="${P(i,1)[0]}" y2="${P(i,1)[1]}"/>`).join("")+
 `<polygon class="rq" points="${pts(1)}"/><line class="sw" x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-R}" stroke="#c05800" stroke-width="2" stroke-linecap="round"/><polygon class="sh" points="${mine}" fill="url(#hg)" stroke="#c05800" stroke-width="2.5" stroke-linejoin="round"/>`+
 labels.map((s,i)=>{const[x,y]=P(i,1.22),c=Math.cos(A(i)),[dx,dy]=P(i,Math.max(lv[i],6)/100),col=lv[i]?"#c05800":"#c23b2e";
  return (lv[i]?`<circle class="pl" style="--k:${i}" cx="${dx}" cy="${dy}" r="4" fill="${col}"/>`:"")+`<circle class="dt" style="--k:${i}" cx="${dx}" cy="${dy}" r="4.5" fill="${col}" stroke="#fff" stroke-width="1.5"><title>${s}: ${lv[i]?lv[i]+"%":"missing"}</title></circle><text class="lb" style="--k:${i}" x="${x}" y="${(+y+4).toFixed(1)}" text-anchor="${c>.3?"start":c<-.3?"end":"middle"}">${s}</text>`}).join("")+`</svg>`;
}
let uid=0;
function role(j,t,applied){
 const{lv,p}=info(j,t||""),none=!t,id="d"+(uid++),sk=j[6],ch=(f,c)=>sk.map((s,i)=>f(lv[i])?`<span class="chip ${c}">${s}</span>`:"").join("")||"<span style='font-size:13px;color:var(--mute)'>None</span>";
 const done=applied.includes(j[0]+j[1]);
 return `<article class="job" data-k="${safe(j[0]+"|"+j[1])}">${dom(j[5])}<div><h3>${safe(j[0])}</h3><p>${safe(j[1])} · ${safe(j[2])} · ${safe(j[3])} · ${safe(j[4])}</p>
 <div class="row">${none?'<a class="lk" href="#analyzer">Upload resume to see strengths</a>':`<button class="lk vw" data-d="${id}" aria-expanded="false" type="button">View strengths &amp; gaps</button>`}${j[7]?`<a class="lk go" data-t="${safe(j[0])}" data-c="${safe(j[1])}" href="${safe(j[7])}" target="_blank" rel="noopener noreferrer">Apply on ${safe(j[8])} ↗</a>`:""}<button class="lk ap${done?" done":""}" data-t="${safe(j[0])}" data-c="${safe(j[1])}" type="button">${done?"Applied ✓":"Mark as applied"}</button></div></div>
 <div class="sc">${none?'<div class="ring" style="--p:0"><b>–</b></div>Upload resume':ring(p)+label(p)}</div>
 <div class="det" id="${id}" hidden>${hex(sk,lv)}<div><h4>Strong skills</h4><div class="chips">${ch(v=>v>=80,"m")}</div><h4>Building (mentioned once)</h4><div class="chips">${ch(v=>v==55,"b")}</div><h4>Missing from your resume</h4><div class="chips">${ch(v=>v==0,"x")}</div><span class="hand">add the red ones!</span></div></div></article>`;
}
const ranked=t=>pool().map(j=>({j,p:info(j,t).p})).sort((a,b)=>b.p-a.p);
const appl=()=>S.get("applied",[]).map(a=>a.t+a.c);

function jobs(){
 const t=S.get("cv",""),q=$("q").value.toLowerCase(),md=$("mode").value,a=appl();if(!$("lr").value)$("lr").value=ROLE[domOf(SK.filter(s=>count(t||SAMPLE,s)))];boards();
 $("jobNote").textContent=t?"Ranked by how well each role fits your uploaded resume.":"Upload your resume and every role gets a match score and a strengths chart.";
 const rows=(t?ranked(t):pool().map(j=>({j,p:0}))).filter(({j})=>(!md||j[3]===md)&&(!$("fld").value||$("fld").value.split(",").includes(j[5]))&&!S.get("hid",[]).includes(j[0]+"|"+j[1])&&(!q||(j.slice(0,3).join(" ")+" "+j[6].join(" ")).toLowerCase().includes(q)));
 $("joblist").innerHTML=rows.length?rows.map(({j})=>role(j,t,a)).join(""):`<div class="card empty">No roles match that search. Clear the filters to see all roles.</div>`;markLiked();
}
document.addEventListener("click",e=>{
 const v=e.target.closest(".vw");if(v){const d=$(v.dataset.d),o=d.hidden;d.hidden=!o;v.setAttribute("aria-expanded",o);return}
 const g=e.target.closest(".go");if(g){const a=S.get("applied",[]);if(!a.some(x=>x.t===g.dataset.t&&x.c===g.dataset.c)){a.push({t:g.dataset.t,c:g.dataset.c,d:new Date().toISOString()});S.set("applied",a);document.querySelectorAll(".ap").forEach(x=>{if(x.dataset.t===g.dataset.t&&x.dataset.c===g.dataset.c){x.classList.add("done");x.textContent="Applied ✓"}})}return}
 const b=e.target.closest(".ap");if(!b)return;let a=S.get("applied",[]);const k=x=>x.t===b.dataset.t&&x.c===b.dataset.c,on=!a.some(k);
 a=on?[...a,{t:b.dataset.t,c:b.dataset.c,d:new Date().toISOString()}]:a.filter(x=>!k(x));S.set("applied",a);
 document.querySelectorAll(".ap").forEach(x=>{if(x.dataset.t===b.dataset.t&&x.dataset.c===b.dataset.c){x.classList.toggle("done",on);x.textContent=on?"Applied ✓":"Mark as applied"}});
});
$("q").oninput=()=>{jobs();reveal()};$("mode").onchange=()=>{jobs();reveal()};
$("sample").onclick=()=>{$("cv").value=SAMPLE};

async function readFile(f){
 const m=$("msg");m.textContent="";
 try{
  if(/\.pdf$/i.test(f.name)||f.type==="application/pdf"){
   if(!window.pdfjsLib)throw new Error("pdf");
   pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
   const pdf=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;let out="";
   for(let i=1;i<=pdf.numPages;i++){const c=await(await pdf.getPage(i)).getTextContent();out+=c.items.map(x=>x.str).join(" ")+"\n"}
   if(out.trim().length<30)throw new Error("empty");$("cv").value=out
  }else if(/\.docx$/i.test(f.name)){if(!window.mammoth)throw new Error("docx");$("cv").value=(await mammoth.extractRawText({arrayBuffer:await f.arrayBuffer()})).value}else if(/\.doc$/i.test(f.name)){throw new Error("doc")}else $("cv").value=await f.text();
  $("drop").querySelector("b").textContent=f.name+" loaded";run();
 }catch(err){m.textContent="Could not read that file. Paste your resume text below instead."}
}
$("file").onchange=e=>e.target.files[0]&&readFile(e.target.files[0]);
const dr=$("drop");["dragover","dragenter"].forEach(n=>dr.addEventListener(n,e=>{e.preventDefault();dr.classList.add("over")}));
["dragleave","drop"].forEach(n=>dr.addEventListener(n,e=>{e.preventDefault();dr.classList.remove("over")}));
dr.addEventListener("drop",e=>e.dataTransfer.files[0]&&readFile(e.dataTransfer.files[0]));

function run(){
 const t=$("cv").value.trim(),m=$("msg");
 if(t.length<30){m.textContent="Upload a resume or paste at least a few lines, or tap “Use a sample”.";return}
 m.textContent="";S.set("cv",t);uid=0;
 const r=ranked(t),top=r.slice(0,3),a=appl(),found=SK.filter(x=>count(t,x));S.set("best",{p:r[0].p,t:r[0].j[0]});
 $("res").innerHTML=`<h2>Your best-fit roles</h2><p>${r[0].p<34?"No strong match yet. Add more of the skills these roles ask for, or paste the text of your resume if a file could not be read.":"Open “View strengths &amp; gaps” on any role to see your hexagon."}</p><div class="chips"><b style="font-size:13px;align-self:center">Skills we found:</b>${found.map(x=>`<span class="chip m">${safe(x)}</span>`).join("")||"<span>none</span>"}</div><div class="list">${top.map(({j})=>role(j,t,a)).join("")}</div><div class="actions"><a class="btn alt sm" href="#jobs">See all real jobs</a><a class="btn sm" href="#jobs">Search live jobs in my browser</a></div>${aiBox()}`;
 reveal();document.querySelector("#res .vw").click();$("res").scrollIntoView({behavior:"smooth",block:"nearest"});
}
$("go").onclick=run;

function dash(){
 const b=S.get("best",null),a=S.get("applied",[]);
 const u=U();$("wTitle").textContent=(b?"Welcome back":"Welcome")+(u&&u.name?", "+u.name.split(" ")[0]:"")+".";
 $("wText").textContent=b?`Your best match is ${b.t} at ${b.p}%. Close the gaps and apply.`:"Upload your first resume to see your best-fit roles and track applications here.";
 $("sScore").textContent=b?b.p+"%":"–";$("sApplied").textContent=a.length;
 const now=new Date(),ms=[...Array(6)].map((_,i)=>{const d=new Date(now.getFullYear(),now.getMonth()-5+i,1);return{k:d.getFullYear()*12+d.getMonth(),n:d.toLocaleString("en",{month:"short"}),c:0}});
 a.forEach(x=>{const d=new Date(x.d),m=ms.find(y=>y.k===d.getFullYear()*12+d.getMonth());if(m)m.c++});
 const mx=Math.max(3,...ms.map(m=>m.c));
 $("chart").innerHTML=ms.map((m,i)=>{const h=m.c/mx*110,x=i*100+22;return `<rect x="${x}" y="${130-h}" width="56" height="${Math.max(h,3)}" rx="8" fill="${m.c?"#c05800":"#f3ebc0"}"/><text x="${x+28}" y="152" text-anchor="middle" font-size="13" fill="#7a6a50">${m.n}</text>${m.c?`<text x="${x+28}" y="${122-h}" text-anchor="middle" font-size="14" font-weight="700" fill="#38240d">${m.c}</text>`:""}`}).join("");
 $("appList").innerHTML=a.length?a.map((x,i)=>[x,i]).reverse().map(([x,i])=>`<li><span><b>${safe(x.t)}</b> · ${safe(x.c)}</span><span><select class="st" data-i="${i}" aria-label="Status">${["Applied","Interview","Offer","Not selected"].map(o=>`<option${(x.s||"Applied")===o?" selected":""}>${o}</option>`).join("")}</select></span></li>`).join(""):`<li style="color:var(--mute)">No applications yet. Open Find jobs and apply to a role.</li>`;
}
function route(){
 const h=(location.hash||"#home").slice(1),p=$("p-"+h)?h:"home";
 document.querySelectorAll(".page").forEach(e=>e.hidden=e.id!=="p-"+p);
 document.querySelectorAll("header nav a").forEach(a=>{const on=a.dataset.r===p;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 if(p==="dashboard")dash();if(p==="jobs")jobs();if(p==="login")loginUI();if(p==="profile")profileUI();if(p==="resume")resumeUI();
 if(p==="analyzer"&&!$("cv").value)$("cv").value=S.get("cv","");
 window.scrollTo(0,0);reveal();document.title=({home:"Find the roles your skills fit",analyzer:"Upload your resume",resume:"Resume builder",jobs:"Find real jobs",dashboard:"My dashboard",profile:"My profile",login:"Log in",about:"About",privacy:"Privacy",terms:"Terms"}[p]||"FindJob")+" | FindJob";$("main").focus({preventScroll:true});
}
document.documentElement.classList.add("js");
const h1=$("h1");h1.setAttribute("aria-label",h1.textContent);h1.innerHTML=h1.textContent.split(" ").map((w,i)=>`<span class="wd" aria-hidden="true" style="--i:${i};--x:${i%2?90:-90}px">${w}</span>`).join(" ");
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
function reveal(){document.querySelectorAll(".sec-h,.feat>div,.steps>div,.final .wrap,.job,.pt,.drop,.field,.stat,.welcome,.chart,.apps,details,.filters,.lcard,.rform,.rprev,.live,.addj,.sgrid>div,.pcard").forEach(el=>{if(el.dataset.rv)return;el.dataset.rv=1;el.classList.add("rv");const n=[...el.parentNode.children].indexOf(el);el.style.setProperty("--rx",(n%2?1:-1)*110+"px");el.style.setProperty("--d",(n%3)*.08+"s");io.observe(el)})}
const DEMO=[[0,[100,100,80,100,100,55]],[1,[100,80,0,55,100,80]],[4,[80,100,55,100,0,100]]];let hi=0;
function heroHex(){const[d,lv]=DEMO[hi++%DEMO.length],j=JOBS[d];$("heroHex").innerHTML=hex(j[6],lv);$("capT").textContent=j[0];$("capP").textContent="Sample · "+Math.round(lv.filter(x=>x).length/6*100)+"% match"}
const U=()=>S.get("user",null),safe=t=>{const d=document.createElement("div");d.textContent=t;return d.innerHTML.replace(/"/g,"&quot;")};
const LOGIN=$("lform").innerHTML;
function authUI(){const u=U(),b=$("authBtn"),p=S.get("profile",{});
 if(!u){b.textContent="Log in";b.href="#login";return}
 b.href="#profile";b.innerHTML=(p.photo&&p.photo.startsWith("data:image/jpeg")?`<img class="av" src="${p.photo}" alt="">`:"")+"Hi, "+safe(u.name?u.name.split(" ")[0]:"there")}
function loginUI(){const u=U(),f=$("lform");
 if(u){f.innerHTML=`<h1>Hi, ${safe(u.name?u.name.split(" ")[0]:"there")}</h1><p style="color:var(--mute)">You are signed in with ${safe(u.via)}. Your matches and applications are saved on this device.</p><div class="actions"><a class="btn" href="#profile">My profile</a><a class="btn alt" href="#dashboard">Dashboard</a><button class="btn alt" id="out" type="button">Log out</button></div>`;$("out").onclick=()=>{S.set("user",null);authUI();loginUI()}}
 else f.innerHTML=LOGIN;
 $("loginHex").innerHTML=hex(JOBS[0][6],[100,100,80,100,100,55]);
}
function signIn(name,via,email){S.set("user",{name,via});const p=S.get("profile",{});if(name&&!p.name)p.name=name;if(email&&!p.email)p.email=email;S.set("profile",p);authUI();location.hash=(p.name&&p.email)?"#dashboard":"#profile"}
$("lform").addEventListener("click",e=>{const b=e.target.closest(".soc");if(!b)return;b.classList.add("busy");b.insertAdjacentHTML("beforeend",'<i class="sp"></i>');
 setTimeout(()=>{b.querySelector(".sp").outerHTML='<span class="ck">✓</span>';setTimeout(()=>signIn("",b.dataset.p),650)},1100)});
$("lform").addEventListener("submit",e=>{e.preventDefault();const em=$("em").value.trim();signIn(em.split("@")[0]||"Member","email",em)});
const DS={web:["react","javascript","typescript","html","css","angular","vue","node"],data:["sql","excel","tableau","power bi","statistics","machine learning","data analysis"],mkt:["seo","content","campaigns","analytics","branding","copywriting"],des:["figma","photoshop","illustrator","ux","ui design"],cld:["aws","azure","gcp","docker","kubernetes","linux","devops","ci/cd"],bak:["python","java","spring","django","flask","php","testing"]};
const domOf=a=>Object.entries(DS).map(([k,v])=>[k,a.filter(x=>v.includes(x)).length]).sort((x,y)=>y[1]-x[1])[0][0];
const ROLE={web:"React Developer",data:"Data Analyst",mkt:"Digital Marketing Manager",des:"Graphic Designer",cld:"Cloud Engineer",bak:"Python Developer"};
const SK=[...new Set(Object.values(DS).flat().concat(["communication","teamwork","agile","git","leadership","mongodb","redux","api","c++","c#","kotlin"]))];
const REAL=[
["Senior Developer (React.js)","HCLTech","Madurai","Not stated","Salary not listed","web",["react","javascript","html","css","git","testing"],"https://careers.hcltech.com/job/Senior-Developer/145648-en_US/","HCLTech Careers"],
["Technical Specialist – Spring Boot, React.js, Java","HCLTech","Madurai","Not stated","Salary not listed","bak",["react","java","spring","javascript","sql","git"],"https://careers.hcltech.com/job/Technical-Specialist-Spring-Boot,-React_js,-Java/139623-en_US/","HCLTech Careers"],
["Senior Full Stack Java Developer – React.js","HCLTech","Madurai","Not stated","Salary not listed","bak",["java","spring","angular","react","sql","git"],"https://careers.hcltech.com/job/Senior-Full-Stack-Java-Developer-React_js/113471-en_US/","HCLTech Careers"],
["Senior FullStack Engineer, React.js + Python (5+ yrs)","Naveera Technology","Madurai","On-site","Salary not listed","web",["react","python","javascript","sql","git","testing"],"https://join.com/companies/naveeratechcom/16939077-senior-fullstack-engineer-reactjs-python","Join.com"],
["React.js Web Developer (2–3 yrs)","Employer on SimplyHired","Madurai","Not stated","Salary not listed","web",["react","javascript","html","css","git","api"],"https://www.simplyhired.co.in/job/7DphdKtvdRTb4Zd-Y5S4ycu2EK_i-NV6y866mYEWCJXUhPp2frgqEw","SimplyHired"],
["Junior React Developer (0–2 yrs)","Lumel","Chennai","On-site","₹5–7 LPA","web",["react","javascript","html","css","git","communication"],"https://in.indeed.com/q-react-js-jobs.html","Indeed"],
["Data/Information Mgt Analyst (Tableau)","Citi","Chennai","On-site","Salary not listed","data",["sql","tableau","excel","python","data analysis","communication"],"https://jobs.citi.com/job/chennai/data-information-mgt-analyst-tableau-chennai/287/81173476176","Citi Careers"],
["Officer – Data/Information Mgt Analyst 2","Citi","Chennai","Hybrid","Salary not listed","data",["sql","tableau","excel","python","data analysis","communication"],"https://jobs.citi.com/job/chennai/officer-data-information-mgt-analyst-2/287/74264061552","Citi Careers"],
["Senior Data Analyst (Tableau, SQL, Excel)","Randstad India","Chennai","Not stated","Salary not listed","data",["sql","excel","tableau","data analysis","statistics","communication"],"https://randstad.in/jobs/senior-data-analyst_saidapet-chennai_98305","Randstad"],
["Data Analyst (Fresher)","Employer on TN Private Jobs","Chennai","Not stated","Salary not listed","data",["excel","sql","python","tableau","power bi","data analysis"],"https://tnprivatejobs.tn.gov.in/candidate/Home/ca_jobfair_single/24121905542521039","TN Private Jobs"],
["Data Analyst (1–2 yrs)","Akido","Chennai","Not stated","Salary not listed","data",["sql","excel","python","data analysis","tableau","communication"],"https://job-boards.greenhouse.io/akidointernal/jobs/4591129006","Greenhouse"],
["UI/UX Designer, Figma","Objectways","Chennai","On-site","Salary not listed","des",["figma","ui design","ux","photoshop","illustrator","communication"],"https://www.foundit.in/job/ui-ux-designer-figma-objectways-chennai-52649890","foundit"],
["UI/UX Designer (0–1 yr)","Optisol Business Solutions","Chennai","Not stated","Salary not listed","des",["figma","ux","ui design","photoshop","illustrator","teamwork"],"https://www.foundit.in/job/ui-ux-intern-optisol-business-solutions-chennai-45177888","foundit"],
["UI/UX Designer (0–3 yrs)","Lumel","Chennai","Not stated","₹5–10 LPA","des",["ui design","ux","photoshop","illustrator","html","css"],"https://in.indeed.com/Opening-Web-Designer-jobs-in-Chennai,-Tamil-Nadu","Indeed"],
["Graphic Designer / UI & UX Designer (0–1 yr)","Startup at IIT Madras Research Park","Chennai","Not stated","Salary not listed","des",["figma","photoshop","html","css","ui design","branding"],"https://ixdf.org/jobs/graphic-designer-ui-ux-designer-chennai","IxDF Jobs"]];
const pool=()=>[...S.get("myjobs",[]),...REAL];
const slug=x=>x.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
function boards(){const r=$("lr").value.trim(),l=$("ll").value.trim();if(!r){$("boards").innerHTML="";return}
 const q=encodeURIComponent(r),c=encodeURIComponent(l);
 $("boards").innerHTML=[["LinkedIn",`https://www.linkedin.com/jobs/search/?keywords=${q}&location=${c}`],["Indeed India",`https://in.indeed.com/jobs?q=${q}&l=${c}`],["Naukri",`https://www.naukri.com/${slug(r)}-jobs${l?"-in-"+slug(l):""}`],["Google Jobs",`https://www.google.com/search?q=${encodeURIComponent(r+" jobs"+(l?" in "+l:""))}&ibp=htl;jobs`],["Jooble",`https://in.jooble.org/jobs-${slug(r)}${l?"/"+c:""}`]].map(([n,u])=>`<a class="btn alt sm" href="${safe(u)}" target="_blank" rel="noopener noreferrer">${n} ↗</a>`).join("")}
$("lr").oninput=boards;$("ll").oninput=boards;
$("addj").onclick=()=>{const t=$("jt").value.trim(),d=$("jd").value.trim(),l=$("jl").value.trim(),m=$("jmsg");
 if(!t||d.length<40){m.textContent="Add a job title and paste the job description.";return}
 const found=SK.filter(x=>count(d,x)).sort((a,b)=>count(d,b)-count(d,a)).slice(0,6);
 if(found.length<3){m.textContent="Fewer than 3 known skills found. Paste the full description.";return}
 const pad=["communication","teamwork","problem solving","git","agile","testing"].filter(x=>!found.includes(x));while(found.length<6)found.push(pad.shift());
 const co=$("jc").value.trim()||"Added by you";if(pool().some(x=>x[0].toLowerCase()===t.toLowerCase()&&x[1].toLowerCase()===co.toLowerCase())){m.textContent="That job is already in your list.";return}
 let href="";try{const u=new URL(l);if(u.protocol==="https:")href=u.href}catch(e){}
 S.set("myjobs",[[t,$("jc").value.trim()||"Added by you","—","—","—",domOf(found),found,href,"your link"],...S.get("myjobs",[])]);
 ["jt","jc","jl","jd"].forEach(i=>$(i).value="");m.textContent="";jobs();reveal()};
$("clrj").onclick=()=>{S.set("myjobs",[]);jobs();reveal()};
let AI=null;
const aiBox=()=>`<div class="card ai" ${AI?"":"hidden"}><h3>Let AI pick your best job</h3><p style="color:var(--mute);margin:6px 0 14px">Reads your resume and the jobs listed here, then explains the best fit.</p><button class="btn sm aiBtn" type="button">Pick my best job</button><div class="aiOut" aria-live="polite"></div></div>`;
$("aiHost").innerHTML=aiBox();
if(window.claude&&claude.use)claude.use("sample").then(x=>{if(x){AI=x;document.querySelectorAll(".ai").forEach(e=>e.hidden=false)}}).catch(()=>{});
document.addEventListener("click",async e=>{const b=e.target.closest(".aiBtn");if(!b||!AI)return;const out=b.parentNode.querySelector(".aiOut"),t=S.get("cv","");
 if(t.length<30){out.textContent="Upload your resume first.";return}
 const P=ranked(t).slice(0,15).map(x=>x.j);b.disabled=true;out.textContent="Reading your resume…";
 try{const r=await AI.json(`You are a careful career advisor. Resume:\n${t.slice(0,4000)}\n\nJobs:\n${P.map((j,i)=>`${i}. ${j[0]} at ${j[1]} (${j[2]}), skills: ${j[6].join(", ")}`).join("\n")}\n\nPick the single best job for this person. Reply as JSON only: {"best":number,"why":string,"strengths":string[],"gaps":string[],"tip":string}. Be specific and honest. Do not invent experience.`,{modelTier:"quick"});
  const j=P[r.best];if(!j)throw 0;const c=(a,k)=>(a||[]).slice(0,6).map(x=>`<span class="chip ${k}">${safe(String(x))}</span>`).join("");
  out.innerHTML=`<p class="verdict">${safe(j[0])} · ${safe(j[1])}</p><p>${safe(String(r.why||""))}</p><h4>Strengths</h4><div class="chips">${c(r.strengths,"m")}</div><h4>Gaps</h4><div class="chips">${c(r.gaps,"x")}</div><p><b>Tip:</b> ${safe(String(r.tip||""))}</p>`}
 catch(err){out.textContent="AI is unavailable right now. The ranking below still works."}
 b.disabled=false});
$("appList").addEventListener("change",e=>{const x=e.target.closest(".st");if(!x)return;const a=S.get("applied",[]),i=+x.dataset.i;if(a[i]){a[i].s=x.value;S.set("applied",a);if(x.value==="Offer")cheer()}});
/* job check */
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches,sleep=ms=>new Promise(r=>setTimeout(r,ms));let busy=false;
function say(t,ms=2600){const e=$("toast");e.textContent=t;e.classList.add("on");clearTimeout(say.t);say.t=setTimeout(()=>e.classList.remove("on"),ms)}
const cheer=()=>say("Good luck with your application!",2400);
const TH='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 11v9H4a1 1 0 01-1-1v-7a1 1 0 011-1h3zM7 11l4-8a2 2 0 012 2v4h5.500a2 2 0 012 2.300l-1.200 7a2 2 0 01-2 1.700H7"/></svg>';
async function hunt(){if(!S.get("cv","")){say("Upload your resume first");return}const cards=[...document.querySelectorAll("#joblist .job")].slice(0,3);if(busy)return;if(!cards.length){say("No jobs to check yet");return}
 busy=true;let best=null;
 for(const c of cards){c.scrollIntoView({behavior:"smooth",block:"center"});await sleep(800);
  const L=document.createElement("div");L.className="lens";c.appendChild(L);c.classList.add("spot");
  const p=parseInt(c.querySelector(".ring b").textContent)||0,t=c.querySelector("h3").textContent;say(`${t}: ${p}% match`,2100);if(!best||p>best.p)best={p,t,c};await sleep(2200);L.remove();c.classList.remove("spot")}
 best.c.scrollIntoView({behavior:"smooth",block:"center"});best.c.classList.add("spot");setTimeout(()=>best.c.classList.remove("spot"),4000);say(`Best fit: ${best.t} (${best.p}%)`,4200);busy=false}
const asked=new Set();
async function askTop(){if(busy||$("p-jobs").hidden||!S.get("cv",""))return;const c=[...document.querySelectorAll("#joblist .job")].find(x=>!asked.has(x.dataset.k));if(!c)return;
 busy=true;asked.add(c.dataset.k);c.scrollIntoView({behavior:"smooth",block:"center"});await sleep(750);
 const L=document.createElement("div");L.className="lens";c.appendChild(L);c.classList.add("spot");
 const q=document.createElement("div");q.className="ask";q.innerHTML=`<span>Is this set for you?</span><button class="thumb up" type="button" aria-label="Thumbs up: this job is OK for me">${TH}OK</button><button class="thumb dn" type="button" aria-label="Thumbs down: this job is not OK for me">${TH}Not OK</button>`;c.appendChild(q);
 const ans=await new Promise(res=>{q.onclick=e=>{const b=e.target.closest(".thumb");if(b)res(b.classList.contains("up"))};setTimeout(()=>res(null),20000)});
 L.remove();q.remove();c.classList.remove("spot");const k=c.dataset.k;
 if(ans===true){S.set("liked",[...new Set([...S.get("liked",[]),k])]);c.classList.add("liked");say("Saved. Press Apply when you are ready.",3000)}
 else if(ans===false){S.set("hid",[...new Set([...S.get("hid",[]),k])]);c.remove();say("Okay, showing the next one",2000)}
 busy=false;if(ans===false)setTimeout(askTop,700)}
const markLiked=()=>{const L=S.get("liked",[]);document.querySelectorAll("#joblist .job").forEach(c=>c.classList.toggle("liked",L.includes(c.dataset.k)))};
let dq;$("q").addEventListener("input",()=>{clearTimeout(dq);if($("q").value.trim().length>1)dq=setTimeout(askTop,1100);else asked.clear()});
$("fld").onchange=()=>{jobs();reveal()};
$("unhide").onclick=()=>{S.set("hid",[]);asked.clear();jobs();reveal()};
$("helper").onclick=hunt;
document.addEventListener("click",e=>{if(e.target.closest(".go"))cheer();const b=e.target.closest(".ap");if(b)setTimeout(()=>{if(b.classList.contains("done"))cheer()},0)});
/* polish */
addEventListener("scroll",()=>{const h=document.documentElement;$("prog").style.transform=`scaleX(${Math.min(1,scrollY/Math.max(1,h.scrollHeight-innerHeight))})`},{passive:true});
document.addEventListener("pointermove",e=>{const T=e.target;if(!T.closest)return;
 const c=T.closest(".card,.job");if(c){const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}
 if(RM)return;
 const t=T.closest(".feat>div,.stat");if(t){const r=t.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;t.style.rotate=`${-ny} ${nx} 0 ${Math.hypot(nx,ny)*12}deg`}
 const m=T.closest(".hero .btn,.final .btn,#authBtn");if(m){const r=m.getBoundingClientRect();m.style.translate=`${(e.clientX-r.left-r.width/2)*.2}px ${(e.clientY-r.top-r.height/2)*.3}px`}
 if(!$("p-home").hidden)$("heroHex").style.transform=`perspective(900px) rotateY(${(e.clientX/innerWidth-.5)*14}deg) rotateX(${-(e.clientY/innerHeight-.5)*12}deg)`},{passive:true});
document.addEventListener("pointerout",e=>{const t=e.target.closest&&e.target.closest(".feat>div,.stat,.hero .btn,.final .btn,#authBtn");if(t&&!t.contains(e.relatedTarget)){t.style.rotate="";t.style.translate=""}});
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,n=+el.dataset.n,sf=el.dataset.s||"",t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1500);el.textContent=Math.round(n*(1-Math.pow(1-k,3)))+sf;if(k<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
document.querySelectorAll(".sgrid b").forEach(b=>cio.observe(b));
/* profile */
const initials=n=>(n||"?").trim().split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase()||"?";
function paintPhoto(d){const e=$("pfPhoto");if(d&&d.startsWith("data:image/jpeg"))e.innerHTML=`<img src="${d}" alt="Your profile photo">`;else e.textContent=initials(S.get("profile",{}).name||(U()||{}).name)}
function profileUI(){const u=U(),p=S.get("profile",{});$("profGate").hidden=!!u;$("profForm").hidden=!u;if(!u)return;
 ["name","email","phone","city","headline","skills","link"].forEach(k=>$("pf-"+k).value=p[k]||"");$("pfSub").textContent="Signed in with "+u.via+". Your details stay on this device.";$("pfMsg").textContent="";paintPhoto(p.photo)}
$("pfSave").onclick=()=>{const g=k=>$("pf-"+k).value.trim(),m=$("pfMsg");m.style.color="";
 const o={name:g("name"),email:g("email"),phone:g("phone"),city:g("city"),headline:g("headline"),skills:g("skills"),link:g("link")};
 if(!o.name){m.textContent="Add your name.";return}
 if(o.email&&!$("pf-email").checkValidity()){m.textContent="That email does not look right.";return}
 if(o.phone&&!/^[+\d][\d\s()-]{6,18}$/.test(o.phone)){m.textContent="Enter a valid phone number.";return}
 if(o.link){try{if(new URL(o.link).protocol!=="https:")throw 0}catch(e){m.textContent="The link must start with https://";return}}
 S.set("profile",{...S.get("profile",{}),...o});S.set("user",{...U(),name:o.name});authUI();paintPhoto(S.get("profile",{}).photo);m.style.color="var(--ok)";m.textContent="Saved."};
$("pfUp").onclick=()=>$("pfFile").click();
$("pfFile").onchange=e=>{const f=e.target.files[0],m=$("pfMsg");m.style.color="";if(!f)return;
 if(!/^image\/(png|jpeg|webp)$/.test(f.type)||f.size>8e6){m.textContent="Choose a PNG, JPG or WebP image under 8 MB.";return}
 const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement("canvas"),n=256,k=Math.min(im.width,im.height);c.width=c.height=n;c.getContext("2d").drawImage(im,(im.width-k)/2,(im.height-k)/2,k,k,0,0,n,n);
  const p=S.get("profile",{});p.photo=c.toDataURL("image/jpeg",.85);S.set("profile",p);paintPhoto(p.photo);authUI();m.style.color="var(--ok)";m.textContent="Photo updated."};im.onerror=()=>{m.textContent="Could not read that image."};im.src=r.result};
 r.onerror=()=>{m.textContent="Could not read that file."};r.readAsDataURL(f);e.target.value=""};
$("pfRm").onclick=()=>{const p=S.get("profile",{});delete p.photo;S.set("profile",p);paintPhoto();authUI()};
$("pfRes").onclick=()=>{const p=S.get("profile",{});$("rn").value=p.name||"";$("rr").value=p.headline||"";$("re").value=p.email||"";$("rp").value=[p.phone,p.city].filter(Boolean).join(", ");$("rs").value=p.skills||"";$("rl").value=p.link||"";location.hash="#resume"};
/* data control + html resume */
let wt;$("wipe").onclick=()=>{const b=$("wipe");if(!b.dataset.arm){b.dataset.arm=1;b.textContent="Click again to delete everything";wt=setTimeout(()=>{delete b.dataset.arm;b.textContent="Delete my data on this device"},4000);return}
 clearTimeout(wt);["cv","last","runs","best","applied","myjobs","liked","hid","user","profile","rdraft","tpl"].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});delete b.dataset.arm;b.textContent="Delete my data on this device";
 $("cv").value="";$("res").innerHTML="";authUI();say("Your data on this device was deleted.",3000)};
/* custom selects and search clear */
function fancy(sel){const w=document.createElement("div");w.className="sel";sel.parentNode.insertBefore(w,sel);w.appendChild(sel);sel.hidden=true;
 const b=document.createElement("button");b.type="button";b.className="selb";b.setAttribute("aria-haspopup","listbox");b.setAttribute("aria-expanded","false");
 const l=document.createElement("ul");l.className="sell";l.setAttribute("role","listbox");l.hidden=true;w.append(b,l);
 const paint=()=>{const o=sel.options[sel.selectedIndex];b.innerHTML=`<span>${safe(o.textContent)}</span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;w.classList.toggle("on",!!sel.value);
  l.innerHTML=[...sel.options].map((o,i)=>`<li role="option" tabindex="-1" data-i="${i}" aria-selected="${i===sel.selectedIndex}">${safe(o.textContent)}</li>`).join("")};
 const close=()=>{l.hidden=true;b.setAttribute("aria-expanded","false")};
 const pick=i=>{sel.selectedIndex=i;sel.dispatchEvent(new Event("change"));paint();close();b.focus()};
 b.onclick=()=>{if(l.hidden){l.hidden=false;b.setAttribute("aria-expanded","true");(l.querySelector('[aria-selected="true"]')||l.firstChild).focus()}else close()};
 l.onclick=e=>{const li=e.target.closest("li");if(li)pick(+li.dataset.i)};
 l.onkeydown=e=>{const li=document.activeElement,k=e.key;if(k==="ArrowDown"){e.preventDefault();(li.nextElementSibling||l.firstChild).focus()}else if(k==="ArrowUp"){e.preventDefault();(li.previousElementSibling||l.lastChild).focus()}else if(k==="Enter"||k===" "){e.preventDefault();pick(+li.dataset.i)}else if(k==="Escape"||k==="Tab"){close();b.focus()}};
 document.addEventListener("click",e=>{if(!w.contains(e.target))close()});paint()}
document.querySelectorAll(".filters select").forEach(fancy);
{const qi=$("q"),cl=document.querySelector(".clr");qi.addEventListener("input",()=>{cl.hidden=!qi.value});cl.onclick=()=>{qi.value="";qi.dispatchEvent(new Event("input"));cl.hidden=true;qi.focus()}}
/* ===== resume builder ===== */
const RCSS=`.rs{background:#fff;color:#222;font:13px/1.5 var(--ff);width:794px;min-height:1123px;padding:44px 48px;box-sizing:border-box}.rs *{box-sizing:border-box}
.rs h1{margin:0;font-size:34px;line-height:1.1;color:var(--ink);font-weight:700}.rs h2{margin:4px 0 0;font-size:16px;font-weight:500;color:var(--ac)}.rs .ct{margin:8px 0 0;color:#555;font-size:12.5px}
.rs section{margin-top:18px}.rs h3{margin:0 0 7px;font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--ac);border-bottom:1.5px solid var(--ac);padding-bottom:4px;font-weight:700}
.rs p{margin:0}.rs ul{margin:0;padding-left:18px}.rs li{margin:3px 0}.rs .sk{display:flex;flex-wrap:wrap;gap:6px}.rs .sk span{border:1px solid var(--ac);border-radius:999px;padding:1px 10px;font-size:12px}
.l-center header{text-align:center}.l-center h3{text-align:center;border-bottom:0;border-top:1px solid var(--ac);padding:6px 0 0}
.l-band{padding:0}.l-band header{background:var(--sb);padding:36px 48px}.l-band header h1,.l-band .ct{color:#fff}.l-band header h2{color:#fff;opacity:.85}.l-band section{margin:18px 48px 0}.l-band section:last-child{margin-bottom:40px}
.l-compact{font-size:11.5px;padding:30px 36px;line-height:1.4}.l-compact h1{font-size:28px}.l-compact section{margin-top:12px}
.l-time section ul{border-left:2px solid var(--ac);padding-left:18px;list-style:none;margin-left:4px}.l-time li{position:relative}.l-time li::before{content:"";position:absolute;left:-24px;top:7px;width:8px;height:8px;border-radius:50%;background:var(--ac)}
.l-left,.l-right,.l-photo{display:grid;padding:0}.l-left{grid-template-columns:232px 1fr}.l-right{grid-template-columns:1fr 232px}.l-photo{grid-template-columns:244px 1fr}
.rs aside{background:var(--sb);color:var(--sbt);padding:40px 24px}.l-right aside{order:2}.rs .mn{padding:44px 40px}.rs aside h3{color:var(--sbt);border-color:currentColor}
.rs aside .sk{display:grid;gap:3px}.rs aside .sk span{border:0;border-radius:0;padding:0}.rs aside li,.rs aside p{font-size:12px}.rs .cl{display:grid;gap:5px;font-size:12px;word-break:break-word}
.rs .ph{width:132px;height:132px;object-fit:cover;border-radius:50%;display:block;margin:0 auto 22px;border:3px solid #fff}.rs .ini{display:grid;place-items:center;background:var(--ac);color:#fff;font:700 44px var(--ff)}`;
const rs0=document.createElement("style");rs0.textContent=RCSS;document.head.appendChild(rs0);
const TPL=[["classic","Classic","one","serif","#713600","#38240d","","",1],["fresher","Clean Fresher","one","sans","#c05800","#38240d","","",1],["executive","Executive","center","serif","#1f2a44","#1f2a44","","",1],["minimal","Minimal","one","sans","#333333","#111111","","",1],
["sidebar","Modern Sidebar","left","sans","#713600","#38240d","#f6ecdd","#38240d",0],["caramel","Caramel Band","band","sans","#c05800","#38240d","#c05800","",0],["darkhead","Dark Header","band","sans","#c05800","#38240d","#38240d","",0],["rail","Right Rail","right","sans","#0f766e","#1c2b2a","#e7f4f2","#1c2b2a",0],
["timeline","Timeline","time","sans","#c05800","#38240d","","",1],["compact","Compact One-Page","compact","sans","#444444","#111111","","",1],["elegant","Elegant Center","center","serif","#7a4a1c","#38240d","","",1],["creative","Creative Photo","photo","sans","#e9a15a","#38240d","#38240d","#fdfbd4",0],
["pro","Navy Pro","band","sans","#1e3a8a","#111827","#1e3a8a","",0],["peach","Peach Soft","left","sans","#c05800","#38240d","#fbe3c4","#38240d",0],["forest","Forest","one","serif","#14532d","#14301f","","",1],["twotone","Two-Tone","left","serif","#e9a15a","#38240d","#38240d","#fdfbd4",0],
["academic","Academic","one","serif","#111111","#111111","","",1],["rose","Rose Modern","right","sans","#9f1239","#2a1a1f","#fdecef","#2a1a1f",0]];
const VERBS=new Set("built developed designed created led managed improved reduced increased delivered implemented analyzed analysed launched optimized automated collaborated wrote tested deployed organized organised presented coordinated trained mentored researched maintained configured migrated streamlined achieved won secured resolved supported used contributed".split(" "));
const WEAK=[[/^(i )?(worked|work) (on|in|with)\s+/i,"Contributed to "],[/^(i )?(was )?(responsible for|in charge of)\s+/i,"Handled "],[/^(i )?(helped|help) (with|to|in)\s+/i,"Supported "],[/^(i )?(did|made|do|make)\s+/i,"Delivered "]];
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1),lst=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" and "+a[a.length-1];
function polish(l){l=l.replace(/^[-•*\d.)\s]+/,"").trim().replace(/[.;]+$/,"");if(!l)return"";for(const[r,v]of WEAK)if(r.test(l)){l=l.replace(r,v);break}return cap(l)}
function autoSummary(d){const top=d.skills.slice(0,3),n=d.exp.length,lv=n>=3?"Experienced":n>=1?"Hands-on":"Motivated";
 return `${lv} ${d.role||"professional"}${top.length?" skilled in "+lst(top):""}. ${n?"Known for turning ideas into working results and learning new tools quickly.":"Quick learner who has built projects and is ready to contribute from day one."}${d.role?" Looking for a "+d.role+" role where I can grow and add value.":""}`}
const NICE={js:"JavaScript",javascript:"JavaScript",typescript:"TypeScript",react:"React",html:"HTML",css:"CSS",sql:"SQL",git:"Git",github:"GitHub",python:"Python",java:"Java",node:"Node.js","node.js":"Node.js",aws:"AWS",gcp:"GCP",seo:"SEO",ux:"UX",ui:"UI","ui design":"UI Design","power bi":"Power BI",excel:"Excel",tableau:"Tableau",figma:"Figma",docker:"Docker",kubernetes:"Kubernetes",django:"Django",flask:"Flask","machine learning":"Machine Learning","data analysis":"Data Analysis",communication:"Communication",teamwork:"Teamwork",agile:"Agile","ci/cd":"CI/CD",linux:"Linux",mongodb:"MongoDB",photoshop:"Photoshop",illustrator:"Illustrator",statistics:"Statistics",testing:"Testing",azure:"Azure",angular:"Angular",vue:"Vue",php:"PHP"};
const nice=x=>NICE[x.toLowerCase()]||(x===x.toLowerCase()?cap(x):x),tcase=x=>x===x.toLowerCase()?x.replace(/\b\w/g,c=>c.toUpperCase()):x;
const gather=()=>{const g=i=>$(i).value.trim(),L=v=>v.split("\n").map(x=>x.trim()).filter(Boolean),p=S.get("profile",{});
 return{name:tcase(g("rn")),role:g("rr"),email:g("re"),phone:g("rp"),link:g("rl"),skills:g("rs").split(",").map(x=>x.trim()).filter(Boolean).map(nice),summary:g("rsum"),exp:L($("rx").value).map(polish).filter(Boolean),edu:L($("rd").value),extra:L($("rc").value),photo:$("rph").checked&&/^data:image\/jpeg/.test(p.photo||"")?p.photo:""}};
function strength(d){const t=[],c=(ok,pts,msg)=>{if(!ok)t.push(msg);return ok?pts:0};let p=0;
 p+=c(d.name,10,"Add your name");p+=c(d.email,10,"Add an email");p+=c(d.phone,5,"Add a phone number and city");p+=c(d.link,5,"Add a portfolio or LinkedIn link");
 p+=c((d.summary||(d.skills.length?autoSummary(d):"")).length>40,10,"Add skills so a summary can be written");p+=c(d.skills.length>=6,15,"List at least 6 skills");p+=c(d.exp.length>=2,15,"Add 2 or more experience or project lines");
 p+=c(d.exp.some(x=>/\d/.test(x)),10,"Add a number to a line (users, %, time saved)");p+=c(d.edu.length>=1,10,"Add your education");
 p+=c(d.exp.length>0&&d.exp.every(x=>VERBS.has(x.split(/\s+/)[0].toLowerCase())),5,"Start each line with an action verb such as Built or Led");p+=c(d.extra.length,5,"Add certifications or achievements");return{p,t}}
function renderResume(d,t){const[id,nm,lay,ff,ac,ink,sb,sbt]=t,sum=safe(d.summary||autoSummary(d)),F=ff==="serif"?"Georgia,'Times New Roman',serif":"Calibri,'Segoe UI',Arial,sans-serif";
 const sec=(h,b)=>b?`<section><h3>${h}</h3>${b}</section>`:"",ul=a=>a.length?`<ul>${a.map(x=>`<li>${safe(x)}</li>`).join("")}</ul>`:"";
 const sk=d.skills.length?`<p class="sk">${d.skills.map(x=>`<span>${safe(x)}</span>`).join("")}</p>`:"",ct=[d.email,d.phone,d.link].filter(Boolean).map(safe),nh=`<h1>${safe(d.name||"Your Name")}</h1><h2>${safe(d.role||"Your target role")}</h2>`;
 const st=`--ac:${ac};--ink:${ink};--sb:${sb||"#fff"};--sbt:${sbt||"#222"};--ff:${F}`;let body;
 if(["left","right","photo"].includes(lay)){const ph=lay==="photo"?(d.photo?`<img class="ph" src="${d.photo}" alt="">`:`<div class="ph ini">${safe(initials(d.name))}</div>`):"";
  body=`<aside>${ph}<section><h3>Contact</h3><div class="cl">${ct.map(x=>`<span>${x}</span>`).join("")}</div></section>${sec("Skills",sk)}${sec("Education",ul(d.edu))}</aside><div class="mn"><header>${nh}</header>${sec("Summary",`<p>${sum}</p>`)}${sec("Experience &amp; Projects",ul(d.exp))}${sec("Achievements",ul(d.extra))}</div>`}
 else body=`<header>${nh}<p class="ct">${ct.join(" · ")}</p></header>${sec("Summary",`<p>${sum}</p>`)}${sec("Skills",sk)}${sec("Experience &amp; Projects",ul(d.exp))}${sec("Education",ul(d.edu))}${sec("Achievements",ul(d.extra))}`;
 return `<div class="rs l-${lay}" style="${st}">${body}</div>`}
const curT=()=>TPL.find(x=>x[0]===S.get("tpl","classic"))||TPL[0];
function toText(d){return [d.name.toUpperCase(),[d.role,d.email,d.phone,d.link].filter(Boolean).join(" | "),"","SUMMARY",d.summary||autoSummary(d),"","SKILLS",d.skills.join(", "),"","EXPERIENCE & PROJECTS",...d.exp.map(x=>"- "+x),"","EDUCATION",...d.edu.map(x=>"- "+x),...(d.extra.length?["","ACHIEVEMENTS",...d.extra.map(x=>"- "+x)]:[])].join("\n")}
function fit(){const r=$("rview").firstChild;if(!r)return;const sc=Math.min(1,($("pw").clientWidth||794)/794);r.style.transformOrigin="top left";r.style.transform=`scale(${sc})`;$("rview").style.width=794*sc+"px";$("rview").style.height=r.offsetHeight*sc+"px"}
function fitThumbs(){document.querySelectorAll(".tth").forEach(e=>{const r=e.firstChild;if(!r)return;r.style.transformOrigin="top left";r.style.transform=`scale(${(e.clientWidth||150)/794})`})}
function drawResume(){const d=gather(),t=curT();$("rview").innerHTML=renderResume(d,t);fit();
 $("tg").innerHTML=TPL.map((x,i)=>`<button class="tc${x[0]===t[0]?" on":""}" data-t="${x[0]}" style="--i:${i}" type="button" aria-label="Use the ${x[1]} template"><span class="tth">${renderResume(d,x)}</span><b>${x[1]}</b><small>${x[8]?"ATS-friendly":"Designed"}</small></button>`).join("");fitThumbs();
 const s=strength(d);$("sring").style.setProperty("--p",s.p);$("sring").firstElementChild.textContent=s.p+"%";$("sline").textContent=s.p>=85?"Excellent. Ready to send.":s.p>=60?"Good. A few quick fixes will make it stronger.":"Needs more detail. Follow the tips below.";
 $("stips").innerHTML=s.t.slice(0,6).map(x=>`<li>${safe(x)}</li>`).join("")||"<li>Nothing to fix. Nice work.</li>"}
const RF=["rn","rr","re","rp","rl","rs","rsum","rx","rd","rc"];let rtm;
const saveDraft=()=>S.set("rdraft",Object.fromEntries(RF.map(i=>[i,$(i).value])));
[...RF,"rph"].forEach(i=>$(i).addEventListener("input",()=>{saveDraft();clearTimeout(rtm);rtm=setTimeout(drawResume,220)}));
$("rph").addEventListener("change",drawResume);
function fillProfile(){const p=S.get("profile",{});$("rn").value=p.name||"";$("rr").value=p.headline||"";$("re").value=p.email||"";$("rp").value=[p.phone,p.city].filter(Boolean).join(", ");$("rl").value=p.link||"";$("rs").value=p.skills||""}
function resumeUI(){const p=S.get("profile",{});
 if(!$("rn").value&&!$("rs").value){const dr=S.get("rdraft",null);if(dr)Object.entries(dr).forEach(([k,v])=>{const e=$(k);if(e)e.value=v});else if(p.name)fillProfile()}
 $("rphw").hidden=!/^data:image\/jpeg/.test(p.photo||"");$("tg").classList.add("enter");setTimeout(()=>$("tg").classList.remove("enter"),1700);drawResume()}
addEventListener("resize",()=>{if(!$("p-resume").hidden){fit();fitThumbs()}});
$("tg").onclick=e=>{const b=e.target.closest(".tc");if(!b)return;S.set("tpl",b.dataset.t);drawResume();const v=$("rview");v.classList.remove("pin");void v.offsetWidth;v.classList.add("pin");say("Template: "+curT()[1],1800);if(!RM)$("pw").scrollIntoView({behavior:"smooth",block:"nearest"})};
$("rfill").onclick=()=>{const m=$("rmsg");m.style.color="";if(!S.get("profile",{}).name){m.textContent="Log in and fill in your profile first.";return}m.textContent="";fillProfile();saveDraft();drawResume()};
async function typeInto(el,t){if(RM){el.value=t;return}el.value="";for(let i=0;i<t.length;i+=3){el.value=t.slice(0,i+3);await sleep(12)}el.value=t}
$("rsm").onclick=async()=>{const d=gather(),m=$("rmsg");m.style.color="";
 if(!d.name||!d.role){m.textContent="Add your name and target role first.";return}
 if(!d.skills.length){m.textContent="Add a few skills so a strong summary can be written.";return}
 m.textContent="";$("rx").value=d.exp.join("\n");if(!d.summary)await typeInto($("rsum"),autoSummary(d));saveDraft();drawResume();m.style.color="var(--ok)";m.textContent=d.summary?"Wording polished. Your summary was kept.":"Summary written and wording polished."};
$("rai").onclick=async()=>{const d=gather(),m=$("rmsg"),b=$("rai");m.style.color="";
 if(!d.name||!d.role||!d.skills.length){m.textContent="Add your name, target role and skills first.";return}
 if(!AI){m.textContent="AI writing works only when this site is opened inside claude.ai. Smart write works everywhere.";return}
 b.disabled=true;b.textContent="Writing…";
 try{const r=await AI.json(`Improve the wording of this resume. Use ONLY the facts given. Do not invent employers, degrees, dates or numbers.\nReturn JSON only: {"summary":string (2 sentences),"experience":string[] (same count as given, each starting with a strong action verb, no trailing period)}.\n\nRole: ${d.role}\nSkills: ${d.skills.join(", ")}\nExperience:\n${d.exp.join("\n")}`,{modelTier:"default"});
  if(typeof r.summary==="string")$("rsum").value=r.summary.slice(0,500);if(Array.isArray(r.experience)&&r.experience.length)$("rx").value=r.experience.map(x=>String(x).slice(0,300)).join("\n");
  saveDraft();drawResume();m.style.color="var(--ok)";m.textContent="AI wording applied. Check every line is true."}
 catch(e){m.textContent="AI could not finish. Smart write still works."}
 b.disabled=false;b.textContent="Write with AI"};
const docHtml=()=>`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${safe(gather().name||"Resume")} - Resume</title><style>${RCSS}body{margin:0;background:#e9e5dc;display:flex;justify-content:center;padding:24px}.rs{box-shadow:0 10px 40px #0003}@page{size:A4;margin:0}@media print{body{background:#fff;padding:0;display:block}.rs{box-shadow:none}}</style><body>${renderResume(gather(),curT())}</body></html>`;
async function dl(name,data){const m=$("rmsg");m.style.color="";m.textContent="";try{const x=await claude.use("downloads");if(!x)throw 0;await x.save({filename:name,data})}catch(e){if(e&&e.code==="declined")return;m.textContent="Downloads do not work in this view. Open the site from its own web address and try again."}}
$("rhtml").onclick=()=>{if(!gather().name){$("rmsg").textContent="Add your name first.";return}dl("resume.html",docHtml())};
$("rtxt").onclick=()=>{if(!gather().name){$("rmsg").textContent="Add your name first.";return}dl("resume.txt",toText(gather()))};
$("rpdf").onclick=()=>{let pa=$("printarea");if(!pa){pa=document.createElement("div");pa.id="printarea";document.body.appendChild(pa)}pa.innerHTML=renderResume(gather(),curT());window.print()};
$("rjobs").onclick=()=>{const d=gather();if(!d.name||!d.skills.length){$("rmsg").textContent="Add your name and skills first.";return}$("cv").value=toText(d);location.hash="#analyzer";setTimeout(run,350)};
try{if(RM||sessionStorage.getItem("fjs"))$("splash").remove();else{sessionStorage.setItem("fjs","1");setTimeout(()=>{const e=$("splash");if(e)e.remove()},2400)}}catch(e){setTimeout(()=>{const x=$("splash");if(x)x.remove()},2400)}
authUI();heroHex();setInterval(()=>{if(!$("p-home").hidden)heroHex()},6500);addEventListener("hashchange",route);route();
