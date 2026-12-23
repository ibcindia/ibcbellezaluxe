(function(){
 "use strict";
 if(window.__ibcArticlePromoLoaded) return;
 window.__ibcArticlePromoLoaded=true;

 const dataUrl="/content/articles.json";
 const cssUrl="/assets/css/article-promo.css";
 const css=document.createElement("link");
 css.rel="stylesheet"; css.href=cssUrl; document.head.appendChild(css);

 const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
 const imageUrl=value=>{try{return value?new URL(value,window.location.origin+"/").href:"";}catch(e){return "";}};
 const cleanText=value=>String(value||"").replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();

 let articles=[];
 let activeLink=null;
 let modal=null;

 function articleHref(item){
  if(item.link) return new URL(item.link,window.location.href).href;
  if(item.type==="page"||!item.slug) return new URL("article.html?id="+encodeURIComponent(item.id),window.location.href).href;
  return new URL("articles/"+encodeURIComponent(item.slug)+"/",window.location.href).href;
 }
 function matchArticle(anchor){
  let target;
  try{target=new URL(anchor.href,window.location.href);}catch(e){return null;}
  if(target.origin!==window.location.origin) return null;
  const id=target.searchParams.get("id");
  if(id){const byId=articles.find(a=>String(a.id)===id);if(byId)return byId;}
  const path=decodeURIComponent(target.pathname).replace(/\/+$/,"");
  const slug=path.split("/").pop();
  return articles.find(a=>a.slug&&String(a.slug).toLowerCase()===slug.toLowerCase())||null;
 }
 function highlights(item){
  const explicit=Array.isArray(item.highlights)?item.highlights.map(cleanText).filter(Boolean):[];
  if(explicit.length) return explicit.slice(0,4);
  const doc=new DOMParser().parseFromString(String(item.body||""),"text/html");
  let headings=[...doc.querySelectorAll("h2,h3")].map(n=>cleanText(n.textContent)).filter(t=>t.length>3);
  if(headings.length) return headings.slice(0,4);
  const sentences=cleanText(item.excerpt).split(/(?<=[.!?])\s+/).filter(s=>s.length>28);
  if(sentences.length>1) return sentences.slice(0,3).map(s=>s.length>115?s.slice(0,112).replace(/\s+\S*$/,"")+"…":s);
  const paras=[...doc.querySelectorAll("p")].map(p=>cleanText(p.textContent)).filter(t=>t.length>30);
  return paras.slice(0,3).map(s=>s.length>115?s.slice(0,112).replace(/\s+\S*$/,"")+"…":s);
 }
 function ensureModal(){
  if(modal)return modal;
  modal=document.createElement("div");
  modal.id="ibc-article-promo";
  modal.setAttribute("aria-hidden","true");
  modal.innerHTML='<section class="ibc-promo-panel" role="dialog" aria-modal="true" aria-labelledby="ibc-promo-title"><button class="ibc-promo-close" type="button" aria-label="Close preview">×</button><div class="ibc-promo-visual"><img alt=""></div><div class="ibc-promo-copy"><p class="ibc-promo-kicker">IBC Belleza Luxé · Editorial Preview</p><h2 class="ibc-promo-title" id="ibc-promo-title"></h2><p class="ibc-promo-excerpt"></p><ul class="ibc-promo-highlights"></ul><div class="ibc-promo-actions"><a class="ibc-promo-read" href="#">Read More&nbsp; ↗</a></div></div></section>';
  document.body.appendChild(modal);
  modal.querySelector(".ibc-promo-close").addEventListener("click",closeModal);
  modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("is-open"))closeModal();});
  return modal;
 }
 function closeModal(){
  if(!modal)return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden","true");
  document.body.classList.remove("ibc-promo-lock");
  if(activeLink&&document.contains(activeLink))activeLink.focus();
 }
 function openModal(item,anchor){
  const box=ensureModal();
  activeLink=anchor;
  const img=box.querySelector(".ibc-promo-visual img");
  const src=imageUrl(item.image);
  if(src){img.src=src;img.alt=item.title||"IBC Belleza Luxé article";img.parentElement.hidden=false;}
  else{img.removeAttribute("src");img.parentElement.hidden=true;}
  box.querySelector(".ibc-promo-kicker").textContent=(item.category||"Stories")+" · "+(item.readTime||"Editorial");
  box.querySelector(".ibc-promo-title").textContent=item.title||"IBC Belleza Luxé";
  box.querySelector(".ibc-promo-excerpt").textContent=cleanText(item.excerpt)||"Discover the story, its people and the ideas shaping the world of fashion, beauty and culture.";
  const list=box.querySelector(".ibc-promo-highlights");
  const points=highlights(item);
  list.innerHTML=points.map(point=>"<li>"+esc(point)+"</li>").join("");
  list.hidden=!points.length;
  box.querySelector(".ibc-promo-read").href=anchor.href;
  box.classList.add("is-open");
  box.setAttribute("aria-hidden","false");
  document.body.classList.add("ibc-promo-lock");
  box.querySelector(".ibc-promo-close").focus();
 }
 document.addEventListener("click",event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const anchor=event.target.closest("a[href]");
  if(!anchor||anchor.target==="_blank"||anchor.hasAttribute("download"))return;
  if(anchor.closest("#ibc-article-promo"))return;
  const item=matchArticle(anchor);
  if(!item)return;
  event.preventDefault();
  openModal(item,anchor);
 });
 fetch(dataUrl,{cache:"no-store"}).then(r=>r.ok?r.json():[]).then(list=>{
  if(Array.isArray(list))articles=list.filter(a=>a&&a.status==="published");
 }).catch(error=>console.warn("IBC article preview unavailable:",error));
})();