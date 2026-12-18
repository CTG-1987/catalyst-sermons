/* Cross-network preacher links (flag link_preachers_cross_network). Adds "Also on <other network> (N sermons)" on a preacher's section of preachers.html. */
(function(){
var X={"greg-alderman":[["Harvest Sermons",2,"https://reformedsermonarchive.org/harvest-sermons/preachers.html#greg-alderman"],["Horizon Sermons",3,"https://reformedsermonarchive.org/horizon-sermons/preachers.html#greg-alderman"],["Pacific Northwest Sermons",2,"https://reformedsermonarchive.org/pacific-northwest-sermons/preachers.html#greg-alderman"],["Grow Sermons",3,"https://reformedsermonarchive.org/grow-sermons/preachers.html#greg-alderman"]],"doug-baker":[["Harvest Sermons",1,"https://reformedsermonarchive.org/harvest-sermons/preachers.html#doug-baker"]],"scott-vanarendonk":[["Harvest Sermons",1,"https://reformedsermonarchive.org/harvest-sermons/preachers.html#scott-vanarendonk"]],"john-nyitray":[["Harvest Sermons",2,"https://reformedsermonarchive.org/harvest-sermons/preachers.html#john-nyitray"]],"dan-ackerman":[["Harvest Sermons",1,"https://reformedsermonarchive.org/harvest-sermons/preachers.html#dan-ackerman"]],"tim-vink":[["Harvest Sermons",2,"https://reformedsermonarchive.org/harvest-sermons/preachers.html#tim-vink"]],"doug-hoeve":[["Harvest Sermons",1,"https://reformedsermonarchive.org/harvest-sermons/preachers.html#doug-hoeve"]],"paul-burmeister":[["Harvest Sermons",32,"https://reformedsermonarchive.org/harvest-sermons/preachers.html#paul-burmeister"]],"branson-parler":[["Harvest Sermons",1,"https://reformedsermonarchive.org/harvest-sermons/preachers.html#branson-parler"]],"greg-tenbrink":[["Harvest Sermons",6,"https://reformedsermonarchive.org/harvest-sermons/preachers.html#greg-tenbrink"]],"jon-opgenorth":[["Pacific Northwest Sermons",4,"https://reformedsermonarchive.org/pacific-northwest-sermons/preachers.html#jon-opgenorth"]],"todd-krygsheld":[["Grow Sermons",1,"https://reformedsermonarchive.org/grow-sermons/preachers.html#todd-krygsheld"]]};
if(!/preachers\.html$/.test(location.pathname))return;
function slugAt(){try{return decodeURIComponent((location.hash||'').replace(/^#/,''));}catch(e){return '';}}
function put(){var s=slugAt(),x=X[s],v=document.getElementById('view');if(!v)return;var old=v.querySelector('p.xnet');
  if(!x){if(old)old.parentNode.removeChild(old);return;}
  var h=v.querySelector('h2');if(!h||h.textContent.indexOf(' \u2014 ')<0)return;
  if(old){if(old.getAttribute('data-s')===s)return;old.parentNode.removeChild(old);}
  var p=document.createElement('p');p.className='kv xnet';p.setAttribute('data-s',s);
  var L=(typeof x[0]==='string')?[x]:x;for(var i=0;i<L.length;i++){var y=L[i];
  var a=document.createElement('a');a.href=y[2];a.textContent='Also on '+y[0]+' ('+y[1]+' sermon'+(y[1]===1?'':'s')+') \u2192';
  a.style.fontWeight='600';a.style.display='inline-block';a.style.padding='6px 12px 6px 0';p.appendChild(a);}
  h.parentNode.insertBefore(p,h.nextSibling);}
var pend=false;function later(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{put();}catch(e){}},0);}
function start(){put();window.addEventListener('hashchange',later);
  var v=document.getElementById('view');if(v&&window.MutationObserver)new MutationObserver(later).observe(v,{childList:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
