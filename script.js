// script.js - home page functionality + menu toggle
const API_PREFIX = 'https://api.mcsrvstat.us/2/';
const checkBtn = document.getElementById('checkBtn');
const ipInput = document.getElementById('serverIp');
const result = document.getElementById('result');
const statusBadge = document.getElementById('statusBadge');
const statusText = document.getElementById('statusText');
const motdEl = document.getElementById('motd');
const versionEl = document.getElementById('version');
const playersEl = document.getElementById('players');
const pluginsEl = document.getElementById('plugins');
const rawJsonEl = document.getElementById('rawJson');
const copyJsonBtn = document.getElementById('copyJson');
const toggleJsonBtn = document.getElementById('toggleJson');
const playersList = document.getElementById('playersList');
const faviconImg = document.getElementById('faviconImg');
const sidebar = document.getElementById('sidebar');
const menuBtn = document.getElementById('menuBtn');
let compactJson=false;
if(menuBtn){menuBtn.addEventListener('click',()=>sidebar.classList.toggle('open'));}
if(checkBtn){checkBtn.addEventListener('click',()=>{
  const ip=ipInput.value.trim(); if(!ip){alert('Enter server IP');return;}
  fetch(API_PREFIX+encodeURIComponent(ip)).then(r=>r.json()).then(data=>{
    result.style.display='block';
    rawJsonEl.textContent=JSON.stringify(data,null,2);
    if(data.online){
      statusBadge.textContent='Online';statusText.textContent='🟢 Online';
    } else {statusBadge.textContent='Offline';statusText.textContent='🔴 Offline';}
    motdEl.textContent=data.motd?data.motd.clean?.join(' ')||data.motd.raw||'':'—';
    versionEl.textContent=data.version||'—';
    playersEl.textContent=data.players?data.players.online+' / '+data.players.max:'—';
    pluginsEl.textContent=(data.plugins&&data.plugins.length)?data.plugins.slice(0,5).join(', '):'—';
    if(data.icon){faviconImg.src=data.icon;}
    if(data.players&&data.players.list){playersList.innerHTML='';data.players.list.forEach(p=>{
      const div=document.createElement('div');div.innerHTML='<img src="https://mc-heads.net/avatar/'+p+'">'+p;playersList.appendChild(div);});}
  });
});}
if(copyJsonBtn){copyJsonBtn.addEventListener('click',async()=>{
  await navigator.clipboard.writeText(rawJsonEl.textContent);alert('JSON copied');});}
if(toggleJsonBtn){toggleJsonBtn.addEventListener('click',()=>{
  try{const obj=JSON.parse(rawJsonEl.textContent);
    compactJson=!compactJson;
    rawJsonEl.textContent=compactJson?JSON.stringify(obj):JSON.stringify(obj,null,2);
    toggleJsonBtn.textContent=compactJson?'Pretty':'Compact';
  }catch{}
});}
