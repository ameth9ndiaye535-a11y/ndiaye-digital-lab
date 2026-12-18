const API_BASE="https://ndiaye-digital-lab-api.onrender.com";
const missionDialog=document.querySelector("#missionDialog");
const agentDialog=document.querySelector("#agentDialog");
const resultDialog=document.querySelector("#missionResultDialog");
const agents={
 PRINCE:{url:"https://ndiayep.app.n8n.cloud/projects/VG9J75CC8pwztsCP/agents/4zpQ2Z7EJCTekRyM",description:"Recherche et veille. Agent publié dans n8n. Les sources doivent être confirmées pendant chaque mission."},
 MBAYE:{url:"https://ndiayep.app.n8n.cloud/projects/VG9J75CC8pwztsCP/agents/OgBGTzu42tM4Vg6z",description:"Direction des opérations. Agent publié dans n8n. Coordonne PRINCE et BAMBA."},
 BAMBA:{url:"https://ndiayep.app.n8n.cloud/projects/VG9J75CC8pwztsCP/agents/tNMeQ2v6lMBzuvLJ",description:"Directeur de production et contrôle qualité. Agent publié dans n8n."}
};
document.querySelector("#newMission").addEventListener("click",()=>missionDialog.showModal());
document.querySelectorAll("[data-agent]").forEach(button=>button.addEventListener("click",()=>{
 const name=button.dataset.agent;
 document.querySelector("#agentTitle").textContent=name;
 document.querySelector("#agentDescription").textContent=agents[name].description;
 document.querySelector("#agentConsoleLink").href=agents[name].url;
 agentDialog.showModal();
}));
function addMissionRow(title,status,detail){
 const row=document.createElement("div");row.className="mission";
 const icon=document.createElement("span");icon.className="mission-icon";icon.textContent="＋";
 const details=document.createElement("div");const heading=document.createElement("b");heading.textContent=title;
 const sub=document.createElement("small");sub.textContent=detail;
 details.append(heading,sub);
 const pill=document.createElement("span");pill.className="pill "+(status==="Terminée"?"done":"review");pill.textContent=status;
 row.append(icon,details,pill);document.querySelector("#missionList").prepend(row);
 const count=document.querySelector("#missionCount");count.textContent=String(Number(count.textContent)+1);
}
document.querySelector("#missionForm").addEventListener("submit",async event=>{
 event.preventDefault();
 const title=document.querySelector("#missionTitle").value.trim();
 if(title.length<3)return;
 let password=sessionStorage.getItem("dlab_admin_password");
 if(!password){password=prompt("Mot de passe administrateur NDIAYE DIGITAL LAB :");if(!password)return;}
 const submit=event.submitter;
 if(submit){submit.disabled=true;submit.textContent="Mission en cours…";}
 try{
  const response=await fetch(API_BASE+"/api/missions",{method:"POST",headers:{"Content-Type":"application/json","X-DLAB-ADMIN":password},body:JSON.stringify({title})});
  const data=await response.json();
  if(response.status===401){sessionStorage.removeItem("dlab_admin_password");throw new Error("Mot de passe administrateur incorrect.");}
  if(!response.ok||!data.ok)throw new Error(data.error||"Le serveur n'a pas pu exécuter la mission.");
  sessionStorage.setItem("dlab_admin_password",password);
  addMissionRow(title,"Terminée","MBAYE · Résultat enregistré dans Supabase");
  document.querySelector("#missionResult").textContent=data.response||"Mission terminée sans texte de réponse.";
  document.querySelector("#missionTitle").value="";
  missionDialog.close();resultDialog.showModal();
 }catch(error){
  document.querySelector("#missionResult").textContent=error.message+"\n\nVérifie que le serveur Render est prêt et que ses variables secrètes sont configurées.";
  missionDialog.close();resultDialog.showModal();
 }finally{
  if(submit){submit.disabled=false;submit.textContent="Envoyer la mission à MBAYE";}
 }
});
