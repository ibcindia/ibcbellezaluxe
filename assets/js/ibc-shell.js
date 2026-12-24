(function(){
 "use strict";
 const current=document.currentScript;
 const root=current && current.dataset.root ? current.dataset.root : './';
 const url=(p)=>root+p;
 // Google Analytics 4: public-site measurement only; keep admin/private routes excluded.
 const routeParts=window.location.pathname.split('/').filter(Boolean);
 const lastRoute=routeParts[routeParts.length-1]||'';
 const isAdminRoute=['admin','admin.html','dashboard','dashboard.html'].includes(lastRoute);
 if(!isAdminRoute && !document.querySelector('script[data-ibc-ga4="G-NC5Z09VDKJ"]')){
  const ga=document.createElement('script');
  ga.async=true;
  ga.src='https://www.googletagmanager.com/gtag/js?id=G-NC5Z09VDKJ';
  ga.dataset.ibcGa4='G-NC5Z09VDKJ';
  document.head.appendChild(ga);
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments);}
  window.gtag=window.gtag||gtag;
  window.gtag('js',new Date());
  window.gtag('config','G-NC5Z09VDKJ',{anonymize_ip:true});
 }
 // Declare site-wide favicon URLs from the domain root so nested pages resolve them correctly.
 const faviconLinks=[
  {rel:'icon',type:'image/svg+xml',href:'/favicon.svg?v=20261210'},
  {rel:'icon',type:'image/png',sizes:'32x32',href:'/favicon-32.png?v=20261210'},
  {rel:'apple-touch-icon',href:'/apple-touch-icon.png?v=20261210'}
 ];
 faviconLinks.forEach(config=>{
  const selector=config.rel==='icon' ? 'link[rel="icon"][type="'+config.type+'"]' : 'link[rel="apple-touch-icon"]';
  let link=document.head.querySelector(selector);
  if(!link){link=document.createElement('link');link.rel=config.rel;document.head.appendChild(link);}
  Object.keys(config).forEach(key=>{if(key!=='rel')link.setAttribute(key,config[key]);});
 });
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
  <a href="${url('cover-story.html')}">The Signature Story</a>
  <a href="${url('index.html')}#c-super-kids">Super Kids</a>
  <a href="${url('index.html')}#c-beauty-pageant">Beauty Pageant</a>
  <a href="${url('short-film-festival.html')}">Short Film Festival</a>
  <a href="${url('ibc-belleza-luxe-diva-2026.html')}">IBC Reality Show</a>
  <a href="${url('bharat-excellence-awards.html')}">Bharat Excellence Awards</a>
  <a href="${url('models.html')}">Models</a>
  <a href="${url('top-100-ranking.html')}">India’s Top 100</a>
  <a href="${url('team-rankings.html')}">Team Rankings</a>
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
  <a href="${url('bharat-excellence-awards.html')}">Bharat Excellence Awards</a>
  <a href="${url('index.html')}#contact">Contact</a><span class="ibc-dynamic-footer"></span>
 </div>
 <p class="ibc-copy">© 2026 International Broadcasting Corporation. All Rights Reserved.</p>`;
 document.body.insertBefore(header,document.body.firstChild);

 // Keep the complete shared masthead and navigation visible while scrolling.
 const stickyStyle=document.createElement('style');
 stickyStyle.id='ibc-sticky-header-style';
 stickyStyle.textContent=`
  #ibc-site-header{position:sticky;top:0;z-index:10000;transition:box-shadow .22s ease}
  #ibc-site-header .ibc-mast{transition:padding .22s ease}
  #ibc-site-header .ibc-brand{transition:font-size .22s ease,letter-spacing .22s ease}
  #ibc-site-header .ibc-tag{font-size:12px;line-height:1.5;transition:opacity .18s ease,max-height .18s ease,margin .18s ease}
  #ibc-site-header .ibc-nav{flex-wrap:wrap;justify-content:center;overflow:visible;white-space:normal}
  #ibc-site-header .ibc-nav a{white-space:nowrap}
  #ibc-site-header.is-compact{box-shadow:0 5px 20px rgba(0,0,0,.22)}
  #ibc-site-header.is-compact .ibc-mast{padding:7px 18px 6px}
  #ibc-site-header.is-compact .ibc-brand{font-size:clamp(19px,2.5vw,27px);letter-spacing:.09em}
  #ibc-site-header.is-compact .ibc-tag{max-height:0;opacity:0;overflow:hidden;margin:0}
  #ibc-site-header.is-compact .ibc-nav{padding:7px 14px;gap:8px clamp(12px,1.6vw,22px)}
  #ibc-site-header.is-compact .ibc-nav a{font-size:12px;padding:3px 0}
  @media(max-width:640px){
   #ibc-site-header .ibc-mast{padding:13px 10px 10px}
   #ibc-site-header .ibc-tag{font-size:12px;line-height:1.5;letter-spacing:.14em}
   #ibc-site-header .ibc-nav{justify-content:center;flex-wrap:wrap;overflow:visible;white-space:normal;gap:9px 14px;padding:10px 12px}
   #ibc-site-header.is-compact .ibc-mast{padding:6px 10px 5px}
   #ibc-site-header.is-compact .ibc-brand{font-size:20px}
   #ibc-site-header.is-compact .ibc-nav{justify-content:center;flex-wrap:wrap;overflow:visible;white-space:normal;padding:7px 10px;gap:7px 12px}
   #ibc-site-header.is-compact .ibc-nav a{font-size:12px}
  }
  @media(prefers-reduced-motion:reduce){
   #ibc-site-header,#ibc-site-header .ibc-mast,#ibc-site-header .ibc-brand,#ibc-site-header .ibc-tag{transition:none}
  }
 `;
 document.head.appendChild(stickyStyle);
 const updateStickyHeader=()=>header.classList.toggle('is-compact',window.scrollY>45);
 updateStickyHeader();
 window.addEventListener('scroll',updateStickyHeader,{passive:true});

 document.body.appendChild(footer);

 // Floating WhatsApp contact button shared across the website.
 const waStyle=document.createElement('style');
 waStyle.textContent=`
  .ibc-whatsapp-float{position:fixed;right:22px;bottom:22px;z-index:9999;display:inline-flex;align-items:center;gap:10px;padding:13px 18px;border-radius:999px;background:#116b40;color:#fff!important;text-decoration:none!important;font:600 14px/1.2 Arial,sans-serif;letter-spacing:.1px;box-shadow:0 5px 22px rgba(0,0,0,.22);transition:transform .2s ease,background .2s ease}
  .ibc-whatsapp-float:hover{background:#0d633a;transform:translateY(-2px)}
  .ibc-whatsapp-float svg{width:23px;height:23px;flex:0 0 23px;fill:currentColor}
  .ibc-whatsapp-float:focus-visible{outline:3px solid #d8b66a;outline-offset:4px}
  @media(max-width:600px){.ibc-whatsapp-float{right:15px;bottom:15px;padding:13px;border-radius:50%;width:52px;height:52px;justify-content:center}.ibc-whatsapp-float span{display:none}}
  @media(prefers-reduced-motion:reduce){.ibc-whatsapp-float{transition:none}}
 `;
 document.head.appendChild(waStyle);
 const whatsapp=document.createElement('a');
 whatsapp.className='ibc-whatsapp-float';
 whatsapp.href='https://wa.me/918976027371?text=Hello%20IBC%20Belleza%20Lux%C3%A9';
 whatsapp.target='_blank';
 whatsapp.rel='noopener noreferrer';
 whatsapp.setAttribute('aria-label','Chat with IBC Belleza Luxé on WhatsApp');
 whatsapp.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.04 3C8.88 3 3.05 8.82 3.05 15.98c0 2.29.6 4.53 1.75 6.5L3 29l6.69-1.75a12.94 12.94 0 0 0 6.35 1.66h.01C23.2 28.91 29 23.09 29 15.94A12.9 12.9 0 0 0 16.04 3Zm.01 23.72h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.24-3.97 1.04 1.06-3.87-.26-.4a10.72 10.72 0 1 1 9.08 4.97Zm5.9-8.04c-.32-.16-1.88-.93-2.17-1.04-.29-.1-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.76-2.2-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.08 1.3 3.29c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.53 1.81.68.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37Z"/></svg><span>WhatsApp Us</span>';
 document.body.appendChild(whatsapp);

 // Site-wide floating back-to-top control.
 const topStyle=document.createElement('style');
 topStyle.id='ibc-back-to-top-style';
 topStyle.textContent=".ibc-back-to-top{position:fixed;right:25px;bottom:88px;z-index:9998;width:48px;height:48px;display:flex;align-items:center;justify-content:center;border:1px solid #d8bd83;border-radius:50%;background:#102e29;color:#f3dfb3;box-shadow:0 5px 18px rgba(0,0,0,.24);cursor:pointer;opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .22s ease,transform .22s ease,background .22s ease,visibility .22s ease}.ibc-back-to-top.is-visible{opacity:1;visibility:visible;transform:translateY(0)}.ibc-back-to-top:hover{background:#c8a96b;color:#102e29;transform:translateY(-3px)}.ibc-back-to-top svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.ibc-back-to-top:focus-visible{outline:3px solid #d8b66a;outline-offset:4px}@media(max-width:600px){.ibc-back-to-top{right:17px;bottom:78px;width:44px;height:44px}}@media(prefers-reduced-motion:reduce){.ibc-back-to-top{transition:none}}";
 document.head.appendChild(topStyle);
 const backToTop=document.createElement('button');
 backToTop.type='button';
 backToTop.className='ibc-back-to-top';
 backToTop.setAttribute('aria-label','Back to top');
 backToTop.title='Back to top';
 backToTop.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
 backToTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
 document.body.appendChild(backToTop);
 const updateBackToTop=()=>backToTop.classList.toggle('is-visible',window.scrollY>300);
 updateBackToTop();
 window.addEventListener('scroll',updateBackToTop,{passive:true});

 // Breadcrumb navigation is shared by every page using this shell.
 if(!isHome){
  const crumb=document.createElement('nav');
  crumb.className='ibc-breadcrumb';
  crumb.setAttribute('aria-label','Breadcrumb');
  crumb.innerHTML='<ol><li><a href="'+url('index.html')+'">Home</a></li></ol>';
  header.insertAdjacentElement('afterend',crumb);
  const list=crumb.querySelector('ol');
  const publishBreadcrumbSchema=()=>{
   const entries=[...list.querySelectorAll('li')].map((li,index)=>{
    const link=li.querySelector('a'), current=li.querySelector('[aria-current="page"]');
    return {"@type":"ListItem","position":index+1,"name":(link||current)?.textContent||"Page",...(link?{"item":link.href}:{})};
   });
   const script=document.createElement('script');
   script.type='application/ld+json';
   script.textContent=JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":entries});
   document.head.appendChild(script);
  };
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
     if(categoryPage) add(categoryPage.title,url('articles/'+encodeURIComponent(categoryPage.slug || categoryPage.id)+'/'),false);
     else add(category,url('index.html')+'#c-'+category.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),false);
    }
    add(item.title||'Untitled',null,true);

    // Add crawlable, category-relevant internal links beneath every published article.
    if(item.type!=='page'){
     const currentSlug=item.slug || parts[parts.length-1];
     const currentCategory=String(item.category||'').trim().toLowerCase();
     const related=published.filter(post=>post && post.type==='post' && post.slug!==currentSlug && post.status==='published')
      .filter(post=>{
       const categories=[...(Array.isArray(post.categories)?post.categories:[]),post.category].map(value=>String(value||'').trim().toLowerCase()).filter(Boolean);
       return currentCategory && categories.includes(currentCategory);
      }).slice(0,3);
     const fallback=related.length?related:published.filter(post=>post && post.type==='post' && post.slug!==currentSlug && post.status==='published').slice(0,3);
     const article=document.querySelector('article');
     if(article && fallback.length && !document.querySelector('.ibc-related-stories')){
      const section=document.createElement('section');
      section.className='ibc-related-stories';
      section.setAttribute('aria-labelledby','ibc-related-heading');
      const heading=document.createElement('h2');
      heading.id='ibc-related-heading';
      heading.textContent='Related Stories';
      section.appendChild(heading);
      const grid=document.createElement('div');
      grid.className='ibc-related-grid';
      fallback.forEach(post=>{
       if(!post.slug) return;
       const link=document.createElement('a');
       link.className='ibc-related-card';
       link.href='/articles/'+encodeURIComponent(post.slug)+'/';
       if(post.image){
        const image=document.createElement('img');
        image.src=new URL(post.image,window.location.origin).href;
        image.alt=[post.title,post.category,'IBC Belleza Luxé'].filter(Boolean).join(' — ')||'Related story';
        image.loading='lazy';
        image.decoding='async';
        link.appendChild(image);
       }
       const copy=document.createElement('span');
       const categoryLabel=document.createElement('small');
       categoryLabel.textContent=post.category||'IBC Belleza Luxé';
       const title=document.createElement('strong');
       title.textContent=post.title||'Read story';
       copy.append(categoryLabel,title);
       link.appendChild(copy);
       grid.appendChild(link);
      });
      if(grid.children.length){
       section.appendChild(grid);
       const style=document.createElement('style');
       style.textContent='.ibc-related-stories{max-width:900px;margin:38px auto 48px;padding:24px;border-top:1px solid #e7e4dc}.ibc-related-stories h2{font:600 27px/1.2 "Playfair Display",Georgia,serif;color:#173b32;margin:0 0 18px}.ibc-related-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.ibc-related-card{display:flex;gap:11px;align-items:center;min-width:0;color:#17221e;text-decoration:none}.ibc-related-card img{width:96px;height:72px;object-fit:cover;flex:0 0 96px;background:#e9e6df}.ibc-related-card span{display:flex;flex-direction:column;gap:5px;min-width:0}.ibc-related-card small{font:700 12px/1.3 Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#987443}.ibc-related-card strong{font:600 15px/1.25 "Playfair Display",Georgia,serif}.ibc-related-card:hover strong{text-decoration:underline;text-decoration-color:#c6a56a;text-underline-offset:3px}@media(max-width:650px){.ibc-related-stories{padding:20px 16px;margin:28px auto 38px}.ibc-related-grid{grid-template-columns:1fr;gap:13px}.ibc-related-card img{width:88px;height:66px;flex-basis:88px}.ibc-related-card strong{font-size:14px}}';
       document.head.appendChild(style);
       article.insertAdjacentElement('afterend',section);
      }
     }
    }
   }else{
    add(staticTitle||'Current Page',null,true);
   }
   publishBreadcrumbSchema();
  }).catch(()=>{
   add(staticTitle||'Current Page',null,true);
   publishBreadcrumbSchema();
  });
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
   const pageRoutes={fashion:'articles/fashion/',beauty:'articles/beauty/',health:'articles/health/','the-signature-story':'cover-story.html'};
    link.href=url(pageRoutes[item.id] || ('article.html?id='+encodeURIComponent(item.id))); return link;
  };
  pages.filter(item=>item.menu===true).forEach(item=>navSlot.appendChild(makeLink(item)));
  pages.filter(item=>item.footer===true).forEach(item=>footerSlot.appendChild(makeLink(item)));
 }).catch(error=>console.warn('IBC dynamic navigation could not load:',error));
})();