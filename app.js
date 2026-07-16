const K='ironcodex-alpha02';
function fields(){return['date','weight','cal','pro','fat','carb','steps','notes'];}
function saveEntry(){const d={};fields().forEach(id=>d[id]=document.getElementById(id).value);localStorage.setItem(K,JSON.stringify(d));document.getElementById('msg').textContent='Entry saved!';}
window.onload=()=>{const s=localStorage.getItem(K);if(!s)return;const d=JSON.parse(s);fields().forEach(id=>{if(d[id]!=null)document.getElementById(id).value=d[id];});};