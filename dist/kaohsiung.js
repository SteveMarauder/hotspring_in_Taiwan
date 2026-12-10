(()=>{
 'use strict';
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 const languages=['zh-TW','en','ja','ko'],base=$('meta[name=yu-base]').content;
 const {places}=window.YU_KAOHSIUNG,photos=window.YU_KH_PHOTOS;
 const storage={get(){try{return localStorage.getItem('yu-language')}catch{return null}},set(v){try{localStorage.setItem('yu-language',v)}catch{}}};
 const pathLanguage=location.pathname.slice(base.length).split('/')[0];
 let lang=languages.includes(pathLanguage)?pathLanguage:languages.includes(storage.get())?storage.get():'zh-TW',opened=null;
 const params=new URLSearchParams(location.search),valid=(v,options,otherwise)=>options.includes(v)?v:otherwise;
 const state={q:params.get('q')||'',category:valid(params.get('category'),['all','nature','harbour','culture'],'all'),transport:valid(params.get('transport'),['any','easy'],'any')};
 const tr=v=>v[languages.indexOf(lang)],t=(k,vars={})=>Object.entries(vars).reduce((s,[key,v])=>s.replaceAll(`{${key}}`,v),tr(window.YU_KH_I18N[k]));
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s・·’'-]/g,'');
 const external=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
 function sync(){const p=new URLSearchParams();if(state.q)p.set('q',state.q);if(state.category!=='all')p.set('category',state.category);if(state.transport!=='any')p.set('transport',state.transport);history.replaceState(null,'',`${base}${lang}/kaohsiung/${p.size?'?'+p:''}${location.hash}`)}
 function photo(p,detail=false){return `<div class="kh-photo"><img src="${esc(photos[p.id])}" alt="${esc(tr(p.caption))}" width="960" height="640" loading="${detail?'eager':'lazy'}" decoding="async" referrerpolicy="no-referrer"><span class="kh-photo-error">${esc(t('photoMissing'))}</span></div>`}
 function card(p){return `<article class="kh-card" data-place="${p.id}"><button class="kh-photo-button" data-open="${p.id}" aria-label="${esc(tr(p.name)+' · '+t('detail'))}">${photo(p)}<span class="kh-tag">${esc(tr(p.tag))}</span></button><div class="kh-card-body"><p class="kh-district">${esc(tr(p.district))} · ${esc(t(p.category))}</p><h3><button data-open="${p.id}">${esc(tr(p.name))}</button></h3>${lang!=='zh-TW'?`<p class="kh-original" lang="zh-TW">${esc(p.name[0])}</p>`:''}<p class="kh-description">${esc(tr(p.desc))}</p><div class="kh-card-meta"><span>${esc(t('time',{n:p.time}))}</span><span class="${p.transit?'kh-transit':''}">${esc(t(p.transit?'transit':'plan'))}</span></div><button class="kh-detail-button" data-open="${p.id}">${esc(t('detail'))}</button></div></article>`}
 function render(){const terms=state.q.trim().split(/\s+/).filter(Boolean).map(norm);const matches=places.filter(p=>(state.category==='all'||p.category===state.category)&&(state.transport!=='easy'||p.transit)&&terms.every(q=>norm([...p.name,...p.tag,...p.district,p.chinese,p.query,p.id].join(' ')).includes(q)));
  $('#kh-categories').innerHTML=['all','nature','harbour','culture'].map(k=>`<button data-category="${k}" aria-pressed="${state.category===k}">${esc(t(k))}</button>`).join('');$('#kh-cards').innerHTML=matches.map(card).join('');$('#kh-count').textContent=t('count',{n:matches.length});$('#kh-empty').hidden=!!matches.length;$('#kh-reset').hidden=!(state.q||state.category!=='all'||state.transport!=='any');sync();
 }
 function apply(){document.documentElement.lang=lang;document.title=t('title');$('meta[name=description]').content=t('intro');$('#language').value=lang;
  for(const el of $$('[data-k]'))el.textContent=t(el.dataset.k);
  for(const el of $$('[data-home]'))el.href=base+lang+'/';for(const el of $$('[data-city]'))el.href=base+lang+'/kaohsiung/';
  $('#kh-search').placeholder=t('search');$('#kh-search').ariaLabel=t('search');$('#kh-transport').innerHTML=['any','easy'].map(v=>`<option value="${v}">${esc(t(v))}</option>`).join('');$('#kh-transport').value=state.transport;$('#kh-categories').ariaLabel=t('browse');$('#kh-close').ariaLabel=t('close');
  const canonical=$('link[rel=canonical]');if(canonical)canonical.href='https://stevemarauder.github.io/hotspring_in_Taiwan/'+lang+'/kaohsiung/';
  render();if(opened)showDetail(opened);
 }
 function showDetail(id){const p=places.find(p=>p.id===id);if(!p)return;opened=id;$('#kh-detail').innerHTML=`${photo(p,true)}<div class="kh-detail-content"><p class="kh-district">${esc(tr(p.district))} · ${esc(tr(p.tag))}</p><h2 id="kh-dialog-title">${esc(tr(p.name))}</h2><p class="kh-detail-time">${esc(t('time',{n:p.time}))}</p><h3>${esc(t('why'))}</h3><p>${esc(tr(p.desc))}</p><h3>${esc(t('getting'))}</h3><p>${esc(tr(p.transport))}</p><h3>${esc(t('know'))}</h3><p>${esc(tr(p.note))}</p><div class="kh-taxi"><h3>${esc(t('taxi'))}</h3><p lang="zh-TW">${esc(p.chinese)}</p><button id="kh-copy">${esc(t('copy'))}</button><span id="kh-copy-status" role="status"></span></div><div class="kh-links">${external('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.query+' 高雄'),t('maps'))}${external(p.source,t('source'))}${p.extra?external(p.extra,t('extra')):''}</div><p class="kh-time-note">${esc(t('timingNote'))}</p><div class="kh-attribution"><p>${esc(tr(p.caption))} · © ${esc(p.credit)}</p>${external(p.photoSource||p.source,t('photoSource'))} ${external(photos[p.id],t('original'))}<p>${esc(t('creditNote'))}</p></div></div>`;
  if(!$('#kh-dialog').open)$('#kh-dialog').showModal();
 }
 function reset(){Object.assign(state,{q:'',category:'all',transport:'any'});$('#kh-search').value='';$('#kh-transport').value='any';render()}
 document.addEventListener('click',async e=>{const open=e.target.closest('[data-open]'),category=e.target.closest('[data-category]');if(open)showDetail(open.dataset.open);if(category){state.category=category.dataset.category;render()}if(e.target.closest('#kh-copy')){try{await navigator.clipboard.writeText(places.find(p=>p.id===opened).chinese);$('#kh-copy-status').textContent=t('copied')}catch{$('#kh-copy-status').textContent=t('copyFail')}}});
 document.addEventListener('error',e=>{if(e.target.matches('.kh-photo img'))e.target.parentElement.classList.add('kh-photo-missing')},true);
 $('#kh-close').addEventListener('click',()=>$('#kh-dialog').close());$('#kh-dialog').addEventListener('close',()=>{opened=null});$('#kh-dialog').addEventListener('click',e=>{if(e.target===$('#kh-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
 $('#kh-reset').addEventListener('click',reset);$('#kh-empty-reset').addEventListener('click',reset);$('#kh-search').value=state.q;$('#kh-search').addEventListener('input',e=>{state.q=e.target.value;render()});$('#kh-transport').addEventListener('change',e=>{state.transport=e.target.value;render()});$('#language').addEventListener('change',e=>{lang=e.target.value;storage.set(lang);apply()});
 $('#hero-photo').src=photos.moon;$('#hero-credit').href=places[0].photoSource;apply();
})();
