/* © 2026 Aya BOUCHANTOUF. Tous droits réservés. Licence propriétaire : voir LICENSE.
   Toute copie, modification, réutilisation ou rediffusion est interdite sans son autorisation écrite.
   Contact : ayabouchantouf2002@gmail.com */
/* Jeu en équipes « Lever l'ardoise » : code commun à animatrice.html et equipe.html.
   Les questions sont celles des 5 manches du jeu individuel (index.html). */
const DB='https://objectif-interdep-2fd6-default-rtdb.europe-west1.firebasedatabase.app';
const R=[
 {id:'m1',t:'Vrai ou faux express',s:'Introduction',col:'var(--or)',time:10,qs:[
  ['Un logiciel, c\'est uniquement du code.',['Vrai','Faux'],1,'Un logiciel = programmes + documentation d\'utilisation + informations de configuration.'],
  ['Environ 50 % des coûts d\'un logiciel sont des coûts de maintenance.',['Vrai','Faux'],0,'Oui : la maintenance pèse environ la moitié des coûts.'],
  ['Pendant la crise du logiciel, le coût du matériel augmentait.',['Vrai','Faux'],1,'Le coût du matériel baissait, celui du logiciel augmentait.'],
  ['Le génie logiciel est né pour répondre à la « crise du logiciel ».',['Vrai','Faux'],0,'Fin des années 60 : logiciels en retard, trop chers, de mauvaise qualité.'],
  ['Une équipe de développement n\'est composée que de programmeurs.',['Vrai','Faux'],1,'Il y a aussi des chefs de projet, des analystes, des concepteurs, des testeurs…'],
  ['UML est une méthode qui dit dans quel ordre travailler.',['Vrai','Faux'],1,'UML est un langage de modélisation. L\'ordre de travail, c\'est le processus logiciel.']]},
 {id:'m2',t:'Qui suis-je ?',s:'Les qualités d\'un logiciel',col:'var(--bl)',time:15,qs:[
  ['Je mesure l\'adéquation entre le besoin de l\'utilisateur et les fonctions du logiciel.',['Utilisabilité','Utilité','Performance','Fiabilité'],1,'L\'utilité : le logiciel répond-il au vrai besoin ?'],
  ['Grâce à moi, le même logiciel tourne sur Windows, Linux et macOS.',['Interopérabilité','Réutilisabilité','Portabilité','Performance'],2,'La portabilité, par exemple grâce à la machine virtuelle Java.'],
  ['On me mesure avec le MTBF, le temps moyen entre deux pannes.',['Fiabilité','Utilité','Portabilité','Maintenance'],0,'La fiabilité : correction et robustesse.'],
  ['Je permets à ton application de dialoguer avec Google Maps grâce à une API.',['Portabilité','Interopérabilité','Utilisabilité','Réutilisabilité'],1,'L\'interopérabilité : fonctionner avec d\'autres logiciels.'],
  ['Grâce à moi, 80 % du code n\'a pas besoin d\'être réécrit.',['Performance','Fiabilité','Réutilisabilité','Utilité'],2,'La réutilisabilité : abstraction, composants, design patterns.'],
  ['Je rends le logiciel facile à apprendre et à utiliser.',['Utilisabilité','Utilité','Interopérabilité','Fiabilité'],0,'L\'utilisabilité : facilité d\'apprentissage et d\'utilisation.']]},
 {id:'m3',t:'Maintenance et CMM',s:'Classe chaque situation',col:'var(--gr)',time:15,qs:[
  ['L\'application plante au démarrage : on corrige le bug.',['Corrective','Adaptative','Évolutive'],0,'Corriger une erreur = maintenance corrective.'],
  ['On ajoute un mode sombre à l\'application.',['Corrective','Adaptative','Évolutive'],2,'Améliorer le logiciel = maintenance évolutive.'],
  ['On adapte un logiciel de paie à un nouveau taux d\'impôt.',['Corrective','Adaptative','Évolutive'],1,'S\'adapter à un environnement qui change = maintenance adaptative.'],
  ['Le projet réussit seulement grâce au talent d\'un développeur « héros ».',['Niveau 1 : Initial','Niveau 3 : Défini','Niveau 5 : Optimisé'],0,'Pas de méthode : niveau 1, Initial.'],
  ['Le processus est écrit, documenté et appliqué par toute l\'équipe.',['Niveau 2 : Répétitif','Niveau 3 : Défini','Niveau 4 : Géré'],1,'Processus formalisé et appliqué : niveau 3, Défini.'],
  ['L\'entreprise collecte des indicateurs pour suivre ses projets.',['Niveau 2 : Répétitif','Niveau 4 : Géré','Niveau 5 : Optimisé'],1,'Mesurer avec des métriques : niveau 4, Géré. Les utiliser pour s\'améliorer en permanence : niveau 5.']]},
 {id:'m4',t:'Remets dans l\'ordre',s:'Le cycle de vie et le CMM',col:'var(--go)',time:60,order:true,qs:[
  ['Touche les étapes du cycle de vie dans l\'ordre.',['Étude de faisabilité','Spécification','Organisation du projet','Conception','Implémentation','Tests','Livraison','Maintenance'],null,'Faisabilité → spécification → organisation → conception → implémentation → tests → livraison → maintenance.'],
  ['Touche les niveaux du CMM, du plus bas au plus haut.',['Initial','Répétitif','Défini','Géré','Optimisé'],null,'Initial → Répétitif → Défini → Géré → Optimisé.']]},
 {id:'m5',t:'Tests et documents',s:'Le grand final',col:'var(--br)',time:15,qs:[
  ['Chaque développeur teste sa propre fonction.',['Test unitaire','Test d\'intégration','Test bêta','Test système'],0,'Test unitaire : chaque partie, séparément.'],
  ['Le client teste l\'application chez lui, en conditions réelles.',['Test alpha','Test bêta','Test de régression','Test unitaire'],1,'Test bêta : sur le site du client. Le test alpha, lui, se fait chez le développeur.'],
  ['Après une correction, on vérifie que rien d\'autre n\'est cassé.',['Test de validation','Test système','Test de régression','Test d\'intégration'],2,'Test de régression : la nouvelle version n\'a pas cassé l\'ancienne.'],
  ['Le document contractuel entre la MOA et la MOE.',['Plan de test','Cahier des charges','Rapport des défauts','Manuel utilisateur'],1,'Le cahier des charges, livré dès l\'étude de faisabilité.'],
  ['Il est écrit dès la spécification, pour préparer les tests.',['Rapport des tests','Plan de test','Dossier de conception','Code source'],1,'Le plan de test (norme IEEE 829).'],
  ['À quelle étape utilise-t-on le diagramme de cas d\'utilisation ?',['Spécification','Implémentation','Tests','Maintenance'],0,'À la spécification : il décrit ce que le logiciel doit faire.']]}
];
// 26 questions à la suite : m = manche (1..5), k = rang dans la manche
const Q=[];R.forEach((r,m)=>r.qs.forEach((x,k)=>Q.push({m:m+1,mt:r.t,col:r.col,k,n:r.qs.length,q:x[0],o:x[1],g:x[2],e:x[3],order:!!r.order,time:r.order?120:30})));
const TEAMS='ABCDEFGH'.split('');
const TC={A:'#d84a2b',B:'#2763b8',C:'#12877a',D:'#a87400',E:'#7a3e9d',F:'#c2185b',G:'#2e7d32',H:'#5d4037'};
const OC=['var(--or)','var(--bl)','var(--gr)','var(--go)'];
const L='ABCD';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ent=o=>o&&typeof o==='object'?Object.entries(o).filter(([,v])=>v!=null):[];
const fmtCode=c=>c.slice(0,3)+' '+c.slice(3);
const TS={'.sv':'timestamp'};

/* barème : 100 pts par bonne réponse + jusqu'à 50 pts de rapidité ;
   remise en ordre : 100 pts × proportion bien placée (+ rapidité si tout est juste) */
function score(q,a,dt){
  if(a==null)return{ok:false,pts:0,right:0};
  const bonus=Math.round(Math.max(0,1-dt/q.time)*50);
  if(q.order){
    const right=[...a].filter((c,i)=>+c===i).length,ok=right===q.o.length&&a.length===q.o.length;
    return{ok,right,pts:Math.round(right/q.o.length*100)+(ok?bonus:0)};
  }
  const ok=a===L[q.g];return{ok,right:ok?1:0,pts:ok?100+bonus:0};
}
/* points de chaque équipe sur les questions déjà révélées */
function totals(tree){
  const t={};TEAMS.forEach(x=>t[x]=0);
  const sl=(tree&&tree.slates)||{};
  for(const [i,at0] of ent(tree&&tree.rev)){
    const q=Q[+i];if(!q)continue;
    for(const [team,s] of ent(sl[i]))t[team]+=score(q,s.a,((s.at||0)-at0)/1000).pts;
  }
  return t;
}
const answerText=(q,a)=>a==null?'—':q.order?[...a].map(c=>+c+1).join(' · '):a+' · '+q.o[L.indexOf(a)];
/* ordre d'affichage stable des étapes d'un puzzle (le même sur tous les écrans) */
function shuffled(q,i){const idx=q.o.map((_,k)=>k);let s=i*9301+49297;for(let k=idx.length-1;k>0;k--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(k+1));[idx[k],idx[j]]=[idx[j],idx[k]]}return idx}

/* ---------- base Firebase (API REST, sans bibliothèque) ---------- */
function api(path,method,v){
  return fetch(`${DB}/ard/${path}.json`,{method:method||'GET',body:v===undefined?undefined:JSON.stringify(v)})
    .then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()});
}
/* flux en direct d'une partie : onTree(arbre) à chaque changement, onState(true|false) pour la connexion */
function live(code,onTree,onState){
  let tree=null;
  const set=(path,val)=>{
    const k=path.split('/').filter(Boolean);
    if(!k.length){tree=val;return}
    if(tree==null||typeof tree!=='object')tree={};
    let o=tree;for(const x of k.slice(0,-1)){if(o[x]==null||typeof o[x]!=='object')o[x]={};o=o[x]}
    if(val==null)delete o[k[k.length-1]];else o[k[k.length-1]]=val;
  };
  const es=new EventSource(`${DB}/ard/${code}.json`);
  es.addEventListener('put',e=>{const d=JSON.parse(e.data);set(d.path,d.data);onTree(tree,d.path==='/'&&d.data==null)});
  es.addEventListener('patch',e=>{const d=JSON.parse(e.data);for(const [k,v] of Object.entries(d.data||{}))set(d.path.replace(/\/$/,'')+'/'+k,v);onTree(tree,false)});
  es.onopen=()=>onState&&onState(true);
  es.onerror=()=>onState&&onState(false);
  return es;
}
