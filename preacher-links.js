/* Clickable preacher names (flag link_preacher_names). Links a sermon's preacher to preachers.html#<slug> on pages drawn by JavaScript. */
(function(){
var M={"g":{"Pastor Mark Kleinheksel":"mark-kleinheksel","Pastor Jim Lester":"jim-lester","Pastor James Early":"james-early","Pastor Greg Brower":"greg-brower","Pastor Cameron Beidler":"cameron-beidler","Rev. Greg Alderman":"greg-alderman","Pastor Jim Beezley":"jim-beezley","Pastor Tim Vink":"tim-vink","Pastor Emmett Brown":"emmett-brown","Pastor Emmett M. Brown":"emmett-brown","Rev. James Karsten":"james-karsten","Pastor James Karsten":"james-karsten","Rev. Tim Meendering":"tim-meendering","Rev. Gibson Nieuwenhuis":"gibson-nieuwenhuis","Pastor Kyle Douglass":"kyle-douglass","Kyle Douglass":"kyle-douglass","Pastor Steve Johnson":"steve-johnson","Pastor Rick George":"rick-george","Rev. Joel Rutiganda":"joel-rutiganda","Pastor Rutiganda Joel":"joel-rutiganda","Rev. RUTIGANDA JOEL":"joel-rutiganda","Rev. Pastor RUTIGANDA Joel":"joel-rutiganda","Rev. Past RUTIGANDA JOEL":"joel-rutiganda","Rev. Rutiganda Joel":"joel-rutiganda","Pastor ELIEZER TUTEKEREZA":"eliezer-tutekereza","Rev. Eliezer Rutekereza":"eliezer-rutekereza","Pastor SEBAKANURA MAKOMBE":"sebakanura-makombe","Pastor SADOKI RUTAGANDA":"sadoki-rutaganda","Rev. Dr. Dann Stouten":"dann-stouten","Pastor Dan DeVries":"dan-devries","Pastor Bob Karel":"bob-karel","Pastor Laura Dilley":"laura-dilley","Pastor Greg Salmon":"greg-salmon","Rev. Eric Schalk":"eric-schalk","Pastor Eric Schalk":"eric-schalk","Dr. Branson Parler":"branson-parler","Dr. Jeff Fisher":"jeff-fisher","Evan Donovan":"evan-donovan","Kongcheng Kimyang":"kongcheng-kimyang","Rev. Aaron Wetzel":"aaron-wetzel","Pastor Aaron Wetzel":"aaron-wetzel","Pastor Jessica Maddox":"jessica-maddox","Pastor Clarence Stamps":"clarence-stamps","Mike Fisk":"mike-fisk","Rev. John Delger":"john-delger","Pastor Rob Holland":"rob-holland","Rev. Randy Bremmer":"randy-bremmer","Pastor Mike VanKampen":"mike-vankampen","Pastor Mike Van Kampen":"mike-vankampen","Mike VanKampen":"mike-vankampen","Pastor Mike Vankampen":"mike-vankampen","Mike Vankampen":"mike-vankampen","Pastor Matt Sharpe":"matt-sharpe","Paster Matt Sharpe":"matt-sharpe","Rev. Matthew Sharpe":"matt-sharpe","Matt Sharpe":"matt-sharpe","Pastor Nick Armstrong":"nick-armstrong","Nick Armstrong":"nick-armstrong","Pastor Jon Opgenorth":"jon-opgenorth","Rev. Jon Opgenorth":"jon-opgenorth","John Opgenorth":"jon-opgenorth","Pastor John Opgenorth From":"jon-opgenorth","Rev. Doug McClintic":"doug-mcclintic","Mike Miller":"mike-miller","Rev. Dan Ackerman":"dan-ackerman","Pastor John Messer":"john-messer","Rev. Trent Walker Hosted":"trent-walker","Rev. Trent Walker":"trent-walker","Rev Trent Walker Hosted":"trent-walker","Rev. Trent Walker Rev":"trent-walker","Rev Trent Walker":"trent-walker","Rev. M. W. Peters":"m-w-peters","Rev. Doug Baker Hosted":"doug-baker","Rev. Doug Baker":"doug-baker","Rev Doug Baker":"doug-baker","Rev Doug Baker Hosted":"doug-baker","Rev. Matt Koomen Hosted":"matt-koomen","Rev. Kurt Henry Hosted":"kurt-henry","Rev. Kurt Henry":"kurt-henry","Rev. Josh Harrington Hosted":"josh-harrington","Rev. Josh Harrrington Hosted":"josh-harrington","Rev Josh Harrington Hosted":"josh-harrington","Rev. Chris Pieters Hosted":"chris-pieters","Rev. Chris Pieters":"chris-pieters","Rev. Pat Bloemendaal Hosted":"pat-bloemendaal","Pastor Pat Bloemendaal":"pat-bloemendaal","Rev. Kevin Harney Hosted":"kevin-harney","Rev. John Nyitray Hosted":"john-nyitray","Rev. Todd VanEk Hosted":"todd-vanek","Pastor Nate Heyboer":"nate-heyboer","Rev. Nate Heyboer Hosted":"nate-heyboer","Pastor Nate Hyboer":"nate-heyboer","Rev. Greg TenBrink Hosted":"greg-tenbrink","Rev. Greg TenBrink":"greg-tenbrink","Rev. Andrew Moore Hosted":"andrew-moore","Pastor Andrew Moore":"andrew-moore"},"c":{"Hager Park Church":{"Pastor Mark":"mark-hager-park-church"},"Discovering Christ Church":{"Pastor Scott":"scott-discovering-christ-church"},"First Reformed Church (Portage)":{"Pastor Steve":"steve-first-reformed-church-portage","Pastor Kyle":"kyle-first-reformed-church-portage"},"Grace of God International Mission Church":{"Pastor Makombe":"makombe-grace-of-god-international-mission-church","Pastor MASOMO":"masomo-grace-of-god-international-mission-church","Rev. KAWAYA":"kawaya-grace-of-god-international-mission-church","Pastor SAMUEL":"samuel-grace-of-god-international-mission-church"},"Fourth Reformed Church":{"Pastor J.T":"j-t-fourth-reformed-church"},"Fellowship Reformed Church (Muskegon)":{"Pastor Mike":"mike-fellowship-reformed-church-muskegon","Pastor Nick":"nick-fellowship-reformed-church-muskegon"},"Community Reformed Church (Zeeland)":{"Pastor Trent":"trent-community-reformed-church-zeeland"},"Remembrance Reformed Church":{"Pastor Eric":"eric-remembrance-reformed-church","Pastor Todd":"todd-remembrance-reformed-church"}},"n":["Hager Park Church","The Table Church","Vriesland Reformed Church","Discovering Christ Church","Fellowship Reformed Church (Hudsonville)","Trinity Reformed Church","First Reformed Church (Fremont)","Coopersville Reformed Church","Jamestown Reformed Church","Rockford Reformed Church","First Reformed Church (Portage)","Grace of God International Mission Church","Forest Grove Reformed Church","Orchard Hill Reformed Church","Fourth Reformed Church","Corinth Reformed Church","Lifeline Community Church","Fellowship Reformed Church (Muskegon)","Community Reformed Church (Zeeland)","Spring Valley Reformed Church","Remembrance Reformed Church","First Reformed Church (Grand Haven)","Haven Reformed Church"]},G=M.g,C=M.c;
var BASE=/\/(churches|songs|s)\/[^\/]*$/.test(location.pathname)?'../':'';
function slug(church,name){name=String(name||'').replace(/\s+/g,' ').trim();if(!name)return '';var V=[name,name.replace(/\u2019/g,"'"),name.replace(/'/g,'\u2019')];for(var i=0;i<V.length;i++){var nm=V[i];if(church&&C[church]&&C[church][nm])return C[church][nm];if(G[nm])return G[nm];}return '';}
function mk(sl,text){var a=document.createElement('a');a.className='plink';a.href=BASE+'preachers.html#'+sl;a.textContent=text;
  a.addEventListener('click',function(e){e.stopPropagation();});return a;}
function h1(){var t=document.querySelector('header h1');return t?t.textContent.trim():'';}
function churchOf(elm){
  var card=elm.closest?elm.closest('.rc,tr,li'):null;
  if(card){var c=card.querySelector('.rch,td.church');if(c&&c.textContent.trim())return c.textContent.trim();
    var sm=card.querySelector('small');if(sm){var ps=sm.textContent.split(' \u00b7 ');if(ps.length>=3)return ps[1].trim();}
    var g=card.closest('details.calgrp');if(g){var sb=g.querySelector('summary b');if(sb)return sb.textContent.trim();}}
  var d=elm.closest?elm.closest('details.ser'):null;
  if(d){var h=d.previousElementSibling;while(h&&h.tagName!=='H2')h=h.previousElementSibling;if(h)return h.textContent.trim();}
  if(/\/churches\/[^\/]*$/.test(location.pathname))return h1();
  return '';}
function linkRm(d){
  if(d.querySelector('a.plink')||d.className!=='rm')return;
  var f=d.firstChild;if(!f||f.nodeType!==3)return;
  var v=f.nodeValue,name,pre='';
  if(v.indexOf('Pastor: ')===0){pre='Pastor: ';name=v.slice(8);}
  else{name=v;var cut=name.indexOf(' \u00b7 ');if(cut>=0)name=name.slice(0,cut);}
  if(!name.trim())return;
  var sl=slug(churchOf(d),name);if(!sl)return;
  var rest=v.slice(pre.length+name.length),a=mk(sl,name);
  f.nodeValue=pre;
  if(rest){var rn=document.createTextNode(rest);d.insertBefore(rn,f.nextSibling);d.insertBefore(a,rn);}else d.insertBefore(a,f.nextSibling);
}
function linkTd(td){if(td.querySelector('a.plink'))return;var name=td.textContent;if(!name.trim()||td.childNodes.length!==1)return;
  var tr=td.parentNode,c=tr.querySelector?tr.querySelector('td.church'):null;var sl=slug(c?c.textContent.trim():'',name);if(!sl)return;
  td.textContent='';td.appendChild(mk(sl,name));}
function linkTail(elm,needChurch){
  if(elm.querySelector('a.plink')||elm.querySelector('a[href*="preachers.html#"]'))return;
  var last=elm.lastChild;if(!last||last.nodeType!==3)return;var v=last.nodeValue,i=v.lastIndexOf(' \u00b7 ');if(i<0)return;
  var name=v.slice(i+3);if(!name.trim())return;
  var ch='';if(needChurch){var a0=elm.querySelector('a[href*="churches/"]');ch=a0?a0.textContent.trim():'';}else ch=churchOf(elm);
  var sl=slug(ch,name);if(!sl)return;last.nodeValue=v.slice(0,i+3);elm.appendChild(mk(sl,name));}
function scan(root){if(!root||!root.querySelectorAll)return;var n,i;
  n=root.querySelectorAll('td.pastor');for(i=0;i<n.length;i++)linkTd(n[i]);
  n=root.querySelectorAll('div.rm');for(i=0;i<n.length;i++)linkRm(n[i]);
  n=root.querySelectorAll('ul.sgx li small');for(i=0;i<n.length;i++)linkTail(n[i],false);
  n=root.querySelectorAll('p.meta');for(i=0;i<n.length;i++)linkTail(n[i],true);}
var pend=false;function later(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{scan(document);}catch(e){}},0);}
function start(){var st=document.createElement('style');
  st.textContent='a.plink{color:var(--link);text-decoration:underline;text-decoration-style:dotted;text-underline-offset:2px;-webkit-tap-highlight-color:rgba(128,128,128,.25)}a.plink:hover,a.plink:focus-visible{text-decoration-style:solid}';
  (document.head||document.documentElement).appendChild(st);
  try{scan(document);}catch(e){}
  if(window.MutationObserver)new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++){if(a[j].nodeType===1&&!(a[j].classList&&a[j].classList.contains('plink'))){later();return;}}}}).observe(document.body,{childList:true,subtree:true});}
function reveal(){if(!/preachers\.html$/.test(location.pathname)||!location.hash||location.hash.length<2)return;setTimeout(function(){var v=document.getElementById('view'),h=v&&v.querySelector('h2');
  if(!h||!/\u2014/.test(h.textContent))return;var r=h.getBoundingClientRect();if(r.top>window.innerHeight*0.4||r.top<0){try{h.scrollIntoView({block:'start'});window.scrollBy(0,-12);}catch(e){h.scrollIntoView();}}
  h.style.scrollMarginTop='12px';h.style.background='var(--soft)';h.style.borderRadius='8px';h.style.padding='4px 8px';h.style.marginLeft='-8px';h.setAttribute('tabindex','-1');},60);}
window.addEventListener('hashchange',reveal);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){start();reveal();});else{start();reveal();}
})();
