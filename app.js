const districts = [
  ['Amritsar','amritsar',166,171,'ASR'],['Barnala','barnala',321,302,'BRN'],['Bathinda','bathinda',280,337,'BTH'],['Faridkot','faridkot',231,292,'FRK'],['Fatehgarh Sahib','fatehgarh-sahib',357,228,'FGS'],['Fazilka','fazilka',148,325,'FZK'],['Ferozepur','ferozepur',184,282,'FZR'],['Gurdaspur','gurdaspur',215,102,'GSP'],['Hoshiarpur','hoshiarpur',302,165,'HSP'],['Jalandhar','jalandhar',266,199,'JAL'],['Kapurthala','kapurthala',229,210,'KPT'],['Ludhiana','ludhiana',308,239,'LDH'],['Malerkotla','malerkotla',347,282,'MLK'],['Mansa','mansa',311,345,'MNS'],['Moga','moga',238,246,'MGA'],['Pathankot','pathankot',282,86,'PTK'],['Patiala','patiala',397,257,'PTL'],['Rupnagar','rupnagar',357,178,'RPR'],['SAS Nagar (Mohali)','s.a.s-nagar',413,213,'SAS'],['SBS Nagar','s.b.s-nagar',302,204,'SBS'],['Sangrur','sangrur',368,300,'SNG'],['Sri Muktsar Sahib','sri-muktsar-sahib',224,347,'MKS'],['Tarn Taran','tarn-taran',136,222,'TTR']
].map(([name,slug,x,y,code])=>({name,slug,x,y,code}));

let catalog = [];
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const itemValue = item => `${Number(item.value).toLocaleString('en-IN')}${item.unit === 'percent' ? '%' : ''}`;
const yearFrom = value => (String(value).match(/20\d\d/g)||[]).slice(-1)[0] || '—';

async function loadCatalog(){
  try{catalog=await (await fetch('data/catalog.json')).json()}catch{catalog=[]}
  if(location.pathname.endsWith('research.html')) renderLibrary();
  if(location.pathname.endsWith('detail.html')) renderDetail();
  if(location.pathname.endsWith('district.html')) renderDistrictPage();
  renderLatestUpdates();
}

function renderLatestUpdates(){
  const node=$('#latest-updates'); if(!node)return;
  const latest=[
    {date:'FY 2025–26',title:'NAPDDR annual report adds Punjab service and funding rows',href:'research.html?q=NAPDDR'},
    {date:'08 JUL 2026',title:'AISHE final report 2023–24 published',href:'research.html?q=higher%20education'}
  ];
  node.innerHTML=latest.map(x=>`<a class="update-row" href="${x.href}"><span>${x.date}</span><b>${x.title}</b><i>↗</i></a>`).join('');
}

function setupNav(){
  const toggle=$('.menu-btn'); if(toggle)toggle.addEventListener('click',()=>$('.main-nav')?.classList.toggle('open'));
  const search=$('#quick-search'); if(search){search.addEventListener('keydown',e=>{if(e.key==='Enter')location.href=`research.html?q=${encodeURIComponent(search.value)}`})}
  const form=$('#quick-search-form'); if(form)form.addEventListener('submit',e=>{e.preventDefault();location.href=`research.html?q=${encodeURIComponent($('#quick-search').value)}`});
}

function setupMap(){
  const group=$('#district-shapes'); if(!group)return;
  group.innerHTML=districts.map(d=>`<g class="district-marker" data-slug="${d.slug}" data-name="${escapeHTML(d.name)}" tabindex="0" role="button" aria-label="Select ${escapeHTML(d.name)} district"><circle cx="${d.x}" cy="${d.y}" r="12"></circle><text x="${d.x}" y="${d.y+3}">${d.code}</text></g>`).join('');
  const chooser=$('#map-district-select');
  if(chooser)chooser.innerHTML='<option value="all">All 23 districts</option>'+districts.map(d=>`<option value="${d.slug}">${escapeHTML(d.name)}</option>`).join('');
  const select=d=>{
    $$('.district-marker').forEach(el=>el.classList.toggle('selected',el.dataset.slug===d.slug));
    if(chooser)chooser.value=d.slug;
    $('#district-empty')?.setAttribute('hidden','');
    const panel=$('#district-selected'); if(panel)panel.hidden=false;
    $('#selected-name').textContent=d.name;
    $('#district-link').href=`district.html?name=${encodeURIComponent(d.slug)}`;
    const tooltip=$('#map-tooltip'); if(tooltip){tooltip.hidden=false;tooltip.textContent=d.name}
  };
  $$('.district-marker').forEach(marker=>{
    marker.addEventListener('click',()=>select(districts.find(d=>d.slug===marker.dataset.slug)));
    marker.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(districts.find(d=>d.slug===marker.dataset.slug))}});
  });
  chooser?.addEventListener('change',()=>{if(chooser.value==='all')reset();else select(districts.find(d=>d.slug===chooser.value))});
  function reset(){$$('.district-marker').forEach(el=>el.classList.remove('selected'));if(chooser)chooser.value='all';$('#district-selected').hidden=true;$('#district-empty').hidden=false;$('#map-tooltip').hidden=true}
  $('#map-reset')?.addEventListener('click',reset);
}

function labelSource(item){
  const source=item.source_title||'';
  if(/survey|NFHS|PLFS/i.test(source))return 'Survey';
  if(/dashboard|portal/i.test(source))return 'Dashboard';
  if(/NCRB|UDISE|CGWB|MSME|NAPDDR|NSAP|Statistics|NITI|Prison/i.test(source))return 'Administrative data';
  return 'Report';
}

function renderLibrary(){
  const list=$('#source-list'); if(!list)return;
  const search=$('#library-search'),topic=$('#topic-filter'),geo=$('#geo-filter'),year=$('#year-filter'),type=$('#type-filter');
  const params=new URLSearchParams(location.search); if(search)search.value=params.get('q')||'';
  const districtFilter=$('#district-filter');
  if(districtFilter)districtFilter.innerHTML='<option value="all">All districts</option>'+districts.map(d=>`<option value="${d.slug}">${escapeHTML(d.name)}</option>`).join('');
  function draw(){
    const q=(search.value||'').toLowerCase().trim(),t=topic.value,g=geo.value,y=year.value,typ=type.value,district=districtFilter?.value||'all';
    const found=catalog.filter(item=>{
      const hay=[item.indicator,item.topic,item.source_title,item.caveat,item.reference_period,item.unit].join(' ').toLowerCase();
      const districtName=districts.find(d=>d.slug===district)?.name.toLowerCase()||'';\n      const districtMatch=district==='all'||(item.geographyType==='District'&&String(item.geography).toLowerCase().includes(districtName));
      return (!q||hay.includes(q))&&(t==='all'||item.topic.toLowerCase()===t.toLowerCase())&&(g==='all'||(g==='state'&&item.geographyType==='State')||(g==='district'&&item.geographyType==='District'))&&(y==='all'||String(item.reference_period).includes(y))&&(typ==='all'||labelSource(item)===typ)&&districtMatch;
    });
    $('#results-count').textContent=`${found.length} ${found.length===1?'indicator':'indicators'}`;
    const empty=$('#no-results');
    if(district!=='all')empty.querySelector('h3').textContent=`No verified records for ${districtFilter.selectedOptions[0].text}.`;
    else empty.querySelector('h3').textContent='No sources match those filters.';
    $('#no-results').hidden=found.length!==0;
    list.innerHTML=found.map(item=>`<article class="source-card"><a class="source-main" href="detail.html?id=${encodeURIComponent(item.id)}"><div class="source-meta"><span class="tag accent">${escapeHTML(item.topic)}</span><span class="tag">${escapeHTML(labelSource(item))}</span><span class="tag">${escapeHTML(item.geographyType)} level</span></div><h3>${escapeHTML(item.indicator)}</h3><p>${escapeHTML(item.source_title)} · ${escapeHTML(item.reference_period)}</p></a><div class="source-value"><strong>${escapeHTML(itemValue(item))}</strong><span>${escapeHTML(item.unit)}</span></div><div class="source-card-footer"><span>${escapeHTML(item.geography)} · sourced research</span><a href="detail.html?id=${encodeURIComponent(item.id)}">View evidence <span>↗</span></a></div></article>`).join('');
    $('#filter-count').textContent=[t!=='all',g!=='all',y!=='all',typ!=='all',district!=='all'].filter(Boolean).length;
  }
  [search,topic,geo,year,type,districtFilter].forEach(el=>el?.addEventListener('input',draw));
  $('#clear-filters')?.addEventListener('click',()=>{search.value='';topic.value=geo.value=year.value=type.value='all';if(districtFilter)districtFilter.value='all';draw()});
  $('#filter-toggle')?.addEventListener('click',()=>{const row=$('#filter-row'),open=row.classList.toggle('open');$('#filter-toggle').setAttribute('aria-expanded',String(open))});
  draw();
}

function renderDetail(){
  const id=new URLSearchParams(location.search).get('id');
  const item=catalog.find(x=>x.id===id)||catalog[0]; if(!item)return;
  document.title=`${item.indicator} | Project Punjab`;
  $('#detail-topic').textContent=item.topic;
  $('#detail-title').textContent=item.indicator;
  $('#detail-value').textContent=itemValue(item);
  $('#detail-unit').textContent=item.unit;
  $('#detail-period').textContent=item.reference_period;
  $('#detail-geography').textContent=item.geography;
  $('#detail-source-title').textContent=item.source_title;
  $('#detail-source-url').href=item.source_url;
  $('#detail-source-url').textContent=item.source_url;
  $('#detail-caveat').textContent=item.caveat;
  $('#detail-type').textContent=labelSource(item);
  $('#detail-id').textContent=item.id;
}

function renderDistrictPage(){
  const slug=new URLSearchParams(location.search).get('name')||'amritsar';
  const d=districts.find(x=>x.slug===slug)||districts[0];
  $('#district-title').textContent=d.name;
  $('#district-title').dataset.slug=d.slug;
  document.title=`${d.name} district | Project Punjab`;
  const chooser=$('#district-chooser'); if(chooser){chooser.innerHTML=districts.map(x=>`<option value="${x.slug}" ${x.slug===d.slug?'selected':''}>${escapeHTML(x.name)}</option>`).join('');chooser.addEventListener('change',()=>location.href=`district.html?name=${encodeURIComponent(chooser.value)}`)}
  const number=catalog.filter(x=>x.geographyType==='District'&&String(x.geography).toLowerCase().includes(d.name.toLowerCase())).length;
  $('#district-data-count').textContent=number?`${number} indicators`:'No verified district indicators';
}

document.addEventListener('DOMContentLoaded',()=>{setupNav();setupMap();loadCatalog()});
