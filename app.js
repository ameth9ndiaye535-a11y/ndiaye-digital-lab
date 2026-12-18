const missionDialog=document.querySelector("#missionDialog");
const agentDialog=document.querySelector("#agentDialog");
const descriptions={
 PRINCE:"Cherche sur le web des services, outils, API, fournisseurs et opportunités. Chaque découverte doit inclure une source consultable, une date, les tarifs vérifiés si disponibles et les limites connues. Il ne contacte personne et n'achète rien sans autorisation.",
 MBAYE:"Analyse les demandes et les recherches de PRINCE. Évalue la pertinence, le coût, les risques et les priorités. Prépare un cahier des charges et distribue les tâches à BAMBA.",
 BAMBA:"Directeur de production et contrôle qualité. Examine les cahiers des charges, vérifie les livrables et les preuves, prépare les plans de test, relève les anomalies et rédige les rapports qualité et fiches de correction. Il n’est pas le développeur principal et ne prétend jamais avoir exécuté un test sans preuve."
};
document.querySelector("#newMission").addEventListener("click",()=>missionDialog.showModal());
document.querySelectorAll("[data-agent]").forEach(button=>button.addEventListener("click",()=>{
 const name=button.dataset.agent;document.querySelector("#agentTitle").textContent=name;
 document.querySelector("#agentDescription").textContent=descriptions[name];agentDialog.showModal();
}));
document.querySelector("#missionForm").addEventListener("submit",event=>{
 event.preventDefault();
 const title=document.querySelector("#missionTitle").value.trim();
 const owner=document.querySelector("#missionOwner").value;
 if(!title)return;
 const row=document.createElement("div");row.className="mission";
 const icon=document.createElement("span");icon.className="mission-icon";icon.textContent="＋";
 const details=document.createElement("div");const heading=document.createElement("b");heading.textContent=title;
 const sub=document.createElement("small");sub.textContent=owner+" · Nouvelle mission";
 details.append(heading,sub);
 const status=document.createElement("span");status.className="pill review";status.textContent="À lancer";
 row.append(icon,details,status);document.querySelector("#missionList").prepend(row);
 document.querySelector("#missionCount").textContent=String(Number(document.querySelector("#missionCount").textContent)+1);
 document.querySelector("#missionTitle").value="";missionDialog.close();
});