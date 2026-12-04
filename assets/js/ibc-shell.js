(function(){
 "use strict";
 const current=document.currentScript;
 const root=current && current.dataset.root ? current.dataset.root : './';
 const url=(p)=>root+p;
 const path=window.location.pathname.replace(/\\/g,'/');
 const isHome=path==='/' || /\/index\.html$/.test(path);
 const header=document.createElement('header');
 header.id='ibc-site-header';
 header.innerHTML=`
 <div class="ibc-mast">
  <a class="ibc-brand" href="${url('index.html')}" aria-label="IBC Belleza Luxe Home">IBC BELLEZA <span>LUXÉ</span></a>
  <p class="ibc-tag">Fashion · Beauty · Lifestyle · Culture · Entertainment</p>
 </div>
 <nav class="ibc-nav" aria-label="Main navigation">
  <a href="${url('index.html')}#top">Home</a>
  <a href="${url('index.html')}#stories">Latest</a>
  <a href="${url('index.html')}#c-super-kids">Super Kids</a>
  <a href="${url('index.html')}#c-beauty-pageant">Beauty Pageant</a>
  <a href="${url('short-film-festival.html')}">Short Film Festival</a>
  <div class="ibc-nav-dropdown">
   <a class="ibc-nav-trigger" href="${url('ibc-belleza-luxe-diva-2026.html')}">IBC Reality Show</a>
   <button class="ibc-nav-toggle" type="button" aria-label="Open IBC Reality Show submenu" aria-expanded="false">⌄</button>
   <div class="ibc-dropdown-menu">
    <a class="ibc-dropdown-parent" href="${url('ibc-belleza-luxe-diva-2026.html')}">IBC Belleza Luxé Diva 2026</a>
    <div class="ibc-submenu">
     <a href="${url('contestants.html')}">Contestants</a>
     <a href="${url('groomers.html')}">Groomers</a>
     <a href="${url('juries.html')}">Juries</a>
    </div>
   </div>
  </div>
  <span class="ibc-dynamic-nav"></span>
 </nav>`;
 const footer=document.createElement('footer');
 footer.id='ibc-site-footer';
 footer.innerHTML=`
 <a class="ibc-footbrand" href="${url('index.html')}">IBC BELLEZA <span>LUXÉ</span></a>
 <p>A global destination for fashion, beauty, lifestyle, culture and extraordinary personalities. Presented by International Broadcasting Corporation.</p>
 <div class="ibc-footlinks">
  <a href="${url('index.html')}#top">Home</a><a href="${url('index.html')}#stories">Latest Stories</a>
  <a href="${url('index.html')}#c-beauty-pageant">Beauty Pageant</a>
  <a href="${url('short-film-festival.html')}">Short Film Festival</a>
  <a href="${url('film-application.html')}">Film Application</a>
  <a href="${url('index.html')}#contact">Contact</a><span class="ibc-dynamic-footer"></span>
 </div>
 <p class="ibc-copy">© 2026 International Broadcasting Corporation. All Rights Reserved.</p>`;
 document.body.insertBefore(header,document.body.firstChild);
 const realityToggle=header.querySelector('.ibc-nav-toggle');
 const realityDropdown=header.querySelector('.ibc-nav-dropdown');
 realityToggle.addEventListener('click',event=>{
  event.preventDefault();
  event.stopPropagation();
  const opened=realityDropdown.classList.toggle('is-open');
  realityToggle.setAttribute('aria-expanded',String(opened));
 });
 document.addEventListener('click',event=>{
  if(!realityDropdown.contains(event.target)){
   realityDropdown.classList.remove('is-open');
   realityToggle.setAttribute('aria-expanded','false');
  }
 });
 document.body.appendChild(footer);

 // Breadcrumb navigation is shared by every page using this shell.
 if(!isHome){
  const crumb=document.createElement('nav');
  crumb.className='ibc-breadcrumb';
  crumb.setAttribute('aria-label','Breadcrumb');
  crumb.innerHTML='<ol><li><a href="'+url('index.html')+'">Home</a></li></ol>';
  header.insertAdjacentElement('afterend',crumb);
  const list=crumb.querySelector('ol');
  const add=(label,href,isCurrent)=>{
   if(!label) return;
   const li=document.createElement('li');
   if(isCurrent){ const span=document.createElement('span'); span.textContent=label; span.setAttribute('aria-current','page'); li.appendChild(span); }
   else { const a=document.createElement('a'); a.textContent=label; a.href=href; li.appendChild(a); }
   list.appendChild(li);
  };
  const titleFromDocument=()=>document.title.split('|')[0].split('–')[0].trim();
  const params=new URLSearchParams(window.location.search);
  const pageId=params.get('id');
  const parts=path.split('/').filter(Boolean);
  const staticTitle=titleFromDocument();
  fetch(url('content/articles.json'),{cache:'no-store'}).then(r=>r.ok?r.json():[]).then(items=>{
   if(!Array.isArray(items)) items=[];
   const published=items.filter(x=>x && x.status==='published');
   let item=null;
   if(pageId) item=published.find(x=>String(x.id)===String(pageId));
   if(!item && parts.length>=2 && parts[0]==='articles'){
    const slug=parts[parts.length-1] || parts[parts.length-2];
    item=published.find(x=>x.slug===slug || x.slug===parts[1]);
   }
   if(item){
    const category=String(item.category||'').trim();
    if(item.type!=='page' && category){
     const categoryPage=published.find(x=>x.type==='page' && String(x.title||'').trim().toLowerCase()===category.toLowerCase());
     if(categoryPage) add(categoryPage.title,'article.html?id='+encodeURIComponent(categoryPage.id),false);
     else add(category,url('index.html')+'#c-'+category.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),false);
    }
    add(item.title||'Untitled',null,true);
   }else{
    add(staticTitle||'Current Page',null,true);
   }
  }).catch(()=>add(staticTitle||'Current Page',null,true));
 }

 fetch(url('content/articles.json'),{cache:'no-store'}).then(response=>{
  if(!response.ok) throw new Error('Article data unavailable');
  return response.json();
 }).then(items=>{
  if(!Array.isArray(items)) return;
  const pages=items.filter(item=>item && item.type==='page' && item.status==='published' && item.id!=='short-film-festival-html');
  const navSlot=header.querySelector('.ibc-dynamic-nav');
  const footerSlot=footer.querySelector('.ibc-dynamic-footer');
  navSlot.style.display='contents'; footerSlot.style.display='contents';
  const makeLink=item=>{
   const link=document.createElement('a'); link.textContent=item.title||'Untitled Page';
   link.href=url('article.html')+'?id='+encodeURIComponent(item.id); return link;
  };
  pages.filter(item=>item.menu===true).forEach(item=>navSlot.appendChild(makeLink(item)));
  pages.filter(item=>item.footer===true).forEach(item=>footerSlot.appendChild(makeLink(item)));
 }).catch(error=>console.warn('IBC dynamic navigation could not load:',error));
})();