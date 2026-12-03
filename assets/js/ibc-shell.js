
(function(){
 const current=document.currentScript;
 const root=current && current.dataset.root ? current.dataset.root : './';
 const url=(p)=>root+p;

 const header=document.createElement('header');
 header.id='ibc-site-header';

 header.innerHTML=`
 <div class="ibc-mast">
  <a class="ibc-brand" href="${url('index.html')}" aria-label="IBC Belleza Luxe Home">
   IBC BELLEZA <span>LUXÉ</span>
  </a>
  <p class="ibc-tag">Fashion · Beauty · Lifestyle · Culture · Entertainment</p>
 </div>

 <nav class="ibc-nav" aria-label="Main navigation">
  <a href="${url('index.html')}#top">Home</a>
  <a href="${url('index.html')}#stories">Latest</a>
  <a href="${url('index.html')}#c-super-kids">Super Kids</a>
  <a href="${url('index.html')}#c-beauty-pageant">Beauty Pageant</a>
  <a href="${url('article.html')}?id=fashion">Fashion</a>
  <a href="${url('short-film-festival.html')}">Short Film Festival</a>
  <a href="${url('article.html')}?id=beauty">Beauty</a>
  <a href="${url('article.html')}?id=health">Health</a>
  <span class="ibc-dynamic-nav"></span>
 </nav>`;

 const footer=document.createElement('footer');
 footer.id='ibc-site-footer';

 footer.innerHTML=`
 <a class="ibc-footbrand" href="${url('index.html')}">
  IBC BELLEZA <span>LUXÉ</span>
 </a>

 <p>A global destination for fashion, beauty, lifestyle, culture and extraordinary personalities. Presented by International Broadcasting Corporation.</p>

 <div class="ibc-footlinks">
  <a href="${url('index.html')}#top">Home</a>
  <a href="${url('index.html')}#stories">Latest Stories</a>
  <a href="${url('index.html')}#c-beauty-pageant">Beauty Pageant</a>
  <a href="${url('short-film-festival.html')}">Short Film Festival</a>
  <a href="${url('film-application.html')}">Film Application</a>
  <a href="${url('index.html')}#contact">Contact</a>
  <span class="ibc-dynamic-footer"></span>
 </div>

 <p class="ibc-copy">© 2026 International Broadcasting Corporation. All Rights Reserved.</p>`;

 document.body.insertBefore(header,document.body.firstChild);
 document.body.appendChild(footer);

 fetch(url('content/articles.json'),{cache:'no-store'})
  .then(response=>{
   if(!response.ok) throw new Error('Article data unavailable');
   return response.json();
  })
  .then(items=>{
   if(!Array.isArray(items)) return;

   const pages=items.filter(item=>
    item &&
    item.type==='page' &&
    item.status==='published' &&
    item.id!=='short-film-festival-html'
   );

   const navSlot=header.querySelector('.ibc-dynamic-nav');
   const footerSlot=footer.querySelector('.ibc-dynamic-footer');

   navSlot.style.display='contents';
   footerSlot.style.display='contents';

   const makeLink=item=>{
    const link=document.createElement('a');
    link.textContent=item.title||'Untitled Page';
    link.href=url('articles/'+encodeURIComponent(item.slug||item.id)+'/');
    link.style.marginRight='18px';
    link.style.display='inline-block';
    return link;
   };

   pages.filter(item=>item.menu===true)
    .forEach(item=>navSlot.appendChild(makeLink(item)));

   pages.filter(item=>item.footer===true)
    .forEach(item=>footerSlot.appendChild(makeLink(item)));
  })
  .catch(error=>{
   console.warn('IBC dynamic navigation could not load:',error);
  });
})();
