const missionDialog=document.querySelector("#missionDialog");
const agentDialog=document.querySelector("#agentDialog");
const agents={
 PRINCE:{url:"https://ndiayep.app.n8n.cloud/projects/VG9J75CC8pwztsCP/agents/4zpQ2Z7EJCTekRyM",description:"Recherche et veille. Agent publié dans n8n. Recherche Web via sa méthode gratuite actuelle ; disponibilité des résultats à vérifier à chaque mission."},
 MBAYE:{url:"https://ndiayep.app.n8n.cloud/projects/VG9J75CC8pwztsCP/agents/OgBGTzu42tM4Vg6z",description:"Direction des opérations. Agent publié dans n8n. Analyse les missions, coordonne PRINCE et BAMBA et prépare les synthèses."},
 BAMBA:{url:"https://ndiayep.app.n8n.cloud/projects/VG9J75CC8pwztsCP/agents/tNMeQ2v6lMBzuvLJ",description:"Directeur de production et contrôle qualité. Agent publié dans n8n. Contrôle les cahiers des charges, les livrables et les preuves."}
};
document.querySelector("#newMission").addEventListener("click",()=>missionDialog.showModal());
document.querySelectorAll("[data-agent]").forEach(button=>button.addEventListener("click",()=>{
 const name=button.dataset.agent;
 document.querySelector("#agentTitle").textContent=name;
 document.querySelector("#agentDescription").textContent=agents[name].description;
 const link=document.querySelector("#agentConsoleLink");
 link.href=agents[name].url;
 agentDialog.showModal();
}));
document.querySelector("#missionForm").addEventListener("submit",event=>{
 event.preventDefault();
 const title=document.querySelector("#missionTitle").value.trim();
 const owner=document.querySelector("#missionOwner").value;
 if(!title)return;
 const row=document.createElement("div");row.className="mission";
 const icon=document.createElement("span");icon.className="mission-icon";icon.textContent="+";
 const details=document.createElement("div");const heading=document.createElement("b");heading.textContent=title;
 const sub=document.createElement("small");sub.textContent=owner+" · Saisie locale non envoyée";
 details.append(heading,sub);
 const status=document.createElement("span");status.className="pill review";status.textContent="Non lancée";
 row.append(icon,details,status);document.querySelector("#missionList").prepend(row);
 document.querySelector("#missionCount").textContent=String(Number(document.querySelector("#missionCount").textContent)+1);
 document.querySelector("#missionTitle").value="";missionDialog.close();
});
