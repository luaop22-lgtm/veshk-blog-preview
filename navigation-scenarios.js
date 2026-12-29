const items = [
  {title:'Развитие команды топ-менеджеров через обучение: интервью с директором компании «Спецремстрой»',category:'Статьи',topics:['Управление персоналом'],date:'13 августа 2025',img:'material-interview.png',url:'https://veshk.ru/cases/1739'},
  {title:'Обучение персонала: зачем оно нужно и как его организовать',category:'Статьи',topics:['Управление персоналом'],date:'8 августа 2025',img:'material-learning.jpg',url:'https://veshk.ru/blog/obuchenie-personala-chto-takoe-kak-organizovat'},
  {title:'Работа над коммуникацией в технической среде: как «АЙДИ-ИНЖИНИРИНГ» усилила командное взаимодействие',category:'Кейсы',topics:['Производство'],date:'4 августа 2025',img:'material-technical.png',url:'https://veshk.ru/blog/rabota-nad-kommunikaciey-v-tehnicheskoy-srede-aydi-inzhiniring'},
  {title:'Что значит делегировать — зачем руководителям нужен этот навык',category:'Статьи',topics:['Управление командой'],date:'18 июня 2025',img:'material-delegation.png',url:'https://veshk.ru/blog/chto-znachit-delegirovat-zachem-rukovoditelyam-nuzhen'},
  {title:'Как обучение помогло адаптироваться к изменениям в период роста компании',category:'Кейсы',topics:['Стратегия'],date:'16 июня 2025',img:'material-growth.png',url:'https://veshk.ru/blog/obuchenie-pomoglo-adaptirovatsya-k-izmeneniyam-evrotehservis'},
  {title:'Наставничество: что нужно знать работодателям и наставникам',category:'Статьи',topics:['Управление персоналом'],date:'29 мая 2025',img:'material-mentoring.jpg',url:'https://veshk.ru/blog/chto-nuzhno-znat-rabotodatelyam-i-nastavnikam-o-novom-zakone'},
  {title:'Как фасилитационная сессия помогла компании увидеть свою уникальность',category:'Кейсы',topics:[],date:'16 сентября 2026',img:'case-facilitation.jpg',url:'https://veshk.ru/blog/kak-fasilitaczionnaya-sessiya-pomogla-sformirovat-evp-kompanii'},
  {title:'Сложные B2B-продажи: как научиться слышать клиента',category:'Кейсы',topics:['Продажи'],date:'4 сентября 2026',img:'case-sales.jpg',url:'https://veshk.ru/blog/kak-uvelichit-effektivnost-b2b-prodazh-kejs'},
  {title:'От теории к навыкам: тренинг по коммуникации для «Екатеринбурггаз»',category:'Новости',topics:[],date:'23 апреля 2026',img:null,url:'https://veshk.ru/blog/trening-po-kommunikacii-dlya-ekaterinburggaz'}
];
const topics=['Управление персоналом','Управление командой','Производство','Стратегия','Продажи'];
const categories=['Статьи','Кейсы','Новости'];
const state={mode:'inline',view:'home',topic:null,categories:new Set(),search:'',expanded:false};
const $=selector=>document.querySelector(selector);
const norm=value=>value.toLocaleLowerCase('ru-RU').trim();
const slug={"Управление персоналом":"hr","Управление командой":"management","Производство":"production","Стратегия":"strategy","Продажи":"sales","Статьи":"articles","Кейсы":"cases","Новости":"news"};
function escapeHtml(text){return text.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function matches(item){return (!state.topic||item.topics.includes(state.topic))&&(!state.categories.size||state.categories.has(item.category))&&(!state.search||norm(item.title).includes(norm(state.search)));}
function matchesOther(item,kind){return (kind==='topic'||!state.topic||item.topics.includes(state.topic))&&(kind==='category'||!state.categories.size||state.categories.has(item.category))&&(!state.search||norm(item.title).includes(norm(state.search)));}
function setView(view){state.view=view;state.expanded=false;render();window.scrollTo({top:0,behavior:'smooth'});}
function route(){
  if(state.view==='home')return '/blog/';
  if(state.search)return '/blog/search/?q='+encodeURIComponent(state.search)+(state.topic?'&topic='+slug[state.topic]:'')+(state.categories.size?'&category='+[...state.categories].map(x=>slug[x]).join(','):'');
  if(state.topic&&!state.categories.size)return '/blog/topics/'+slug[state.topic]+'/';
  if(!state.topic&&state.categories.size===1)return '/blog/'+slug[[...state.categories][0]]+'/';
  const params=new URLSearchParams();
  if(state.topic)params.set('topic',slug[state.topic]);
  if(state.categories.size)params.set('category',[...state.categories].map(x=>slug[x]).join(','));
  return params.size ? '/blog/results/?'+params : '/blog/materials/';
}
function title(){
  if(state.search)return 'Результаты по запросу «'+state.search+'»';
  if(state.topic&&state.categories.size===1)return [...state.categories][0]+' по теме «'+state.topic+'»';
  if(state.topic)return 'Материалы по теме «'+state.topic+'»';
  if(state.categories.size===1)return [...state.categories][0];
  if(state.categories.size>1)return 'Материалы по выбранным категориям';
  return 'Все материалы блога ВЭШ';
}
function renderChips(){
  const newsOnly=state.categories.size===1&&state.categories.has('Новости');
  const newsMixed=state.categories.size>1&&state.categories.has('Новости');
  $('#demo-topic-group').hidden=newsOnly;
  $('.demo-controls').classList.toggle('only-search',newsOnly);
  const topicWrap=$('#demo-topics');
  topicWrap.innerHTML=`<button class="chip demo-chip ${!state.topic?'active':''}" data-topic="" type="button" aria-pressed="${!state.topic}">Все темы</button>`+topics.map(topic=>{
    const active=state.topic===topic;
    const count=items.filter(item=>item.topics.includes(topic)&&matchesOther(item,'topic')).length;
    const disabled=newsOnly||(!active&&count===0);
    return `<button class="chip demo-chip ${active?'active':''}" data-topic="${escapeHtml(topic)}" type="button" aria-pressed="${active}" ${disabled?'disabled':''}>${escapeHtml(topic)} <em>${count}</em></button>`;
  }).join('');
  $('#demo-categories').innerHTML=`<button class="chip demo-chip ${!state.categories.size?'active':''}" data-category="" type="button" aria-pressed="${!state.categories.size}">Все категории</button>`+categories.map(category=>{
    const active=state.categories.has(category);
    const count=items.filter(item=>item.category===category&&matchesOther(item,'category')).length;
    const disabled=!active&&count===0;
    return `<button class="chip demo-chip ${active?'active':''}" data-category="${escapeHtml(category)}" type="button" aria-pressed="${active}" ${disabled?'disabled':''}>${escapeHtml(category)} <em>${count}</em></button>`;
  }).join('');
  const note=$('#demo-filter-note');
  note.hidden=!(newsOnly||newsMixed);
  note.textContent=newsOnly?'Новости не относятся к темам, поэтому фильтр тем здесь не показан. Снимите категорию «Новости», чтобы выбрать тему.':newsMixed?'При выборе темы в смешанной выдаче останутся материалы других категорий с этой темой. Новости без темы исчезнут, но выбранная категория «Новости» сохранится.':'';
}
function render(){
  $('#mode-inline').classList.toggle('active',state.mode==='inline');
  $('#mode-catalog').classList.toggle('active',state.mode==='catalog');
  $('#mode-inline').setAttribute('aria-pressed',String(state.mode==='inline'));
  $('#mode-catalog').setAttribute('aria-pressed',String(state.mode==='catalog'));
  $('#hero').hidden=state.view!=='home';
  $('#catalog-head').hidden=state.view!=='catalog';
  $('#demo-after').hidden=state.view!=='home';
  $('#demo-detail').hidden=state.view!=='detail';
  $('.demo-filters').hidden=state.view==='detail';
  $('.demo-results').hidden=state.view==='detail';
  $('#catalog-title').textContent=title();
  $('#crumb-current').textContent=title();
  $('#demo-route').textContent='Предлагаемый URL: '+route();
  $('#demo-search').value=state.search;
  renderChips();
  const all=items.filter(matches);
  const visible=state.view==='home'&&!state.expanded?all.slice(0,6):all;
  $('#demo-count').textContent=all.length+' материалов в демонстрационной выдаче';
  $('#demo-cards').innerHTML=visible.map(item=>`<a class="material-card" href="${item.url}" ${item.topics.length===0&&item.category==='Кейсы'?'data-case-without-topic="true"':'target="_blank" rel="noopener noreferrer"'}><div class="material-meta"><span class="material-type ${item.category==='Кейсы'?'case':''}">${item.category==='Статьи'?'Статья':item.category==='Кейсы'?'Кейс':'Новость'}</span><span class="material-date">${item.date}</span></div><div class="material-heading"><h3 class="material-title">${escapeHtml(item.title)}</h3><span class="card-arrow" aria-hidden="true">→</span></div>${item.img?`<img class="material-image" src="${item.img}" alt="" loading="lazy">`:'<div class="demo-placeholder" aria-label="Изображение новости в демонстрации не задано">Новость ВЭШ</div>'}</a>`).join('');
  $('#demo-empty').hidden=all.length>0;
  $('#demo-empty p').textContent=`По запросу «${state.search||'без поискового запроса'}» с выбранными фильтрами материалов нет. Попробуйте изменить запрос или сбросить ограничения.`;
  const more=$('#demo-more');
  more.hidden=all.length===0||(state.view==='catalog'&&visible.length===all.length)||(state.view==='home'&&state.expanded);
  more.textContent=state.view==='home'?(state.mode==='inline'?'Показать больше на этой странице':'Смотреть все материалы →'):'Показать больше';
}
$('#mode-inline').addEventListener('click',()=>{state.mode='inline';state.view='home';state.topic=null;state.categories.clear();state.search='';state.expanded=false;render();});
$('#mode-catalog').addEventListener('click',()=>{state.mode='catalog';state.view='home';state.topic=null;state.categories.clear();state.search='';state.expanded=false;render();});
$('#demo-more').addEventListener('click',()=>{if(state.mode==='catalog'&&state.view==='home')setView('catalog');else{state.expanded=true;render();}});
$('#demo-topics').addEventListener('click',event=>{const btn=event.target.closest('[data-topic]');if(!btn||btn.disabled)return;state.topic=btn.dataset.topic||null;if(state.view==='home')state.view='catalog';render();});
$('#demo-categories').addEventListener('click',event=>{const btn=event.target.closest('[data-category]');if(!btn||btn.disabled)return;const category=btn.dataset.category;if(!category)state.categories.clear();else if(state.categories.has(category))state.categories.delete(category);else state.categories.add(category);if(state.categories.has('Новости')&&state.categories.size===1)state.topic=null;if(state.view==='home')state.view='catalog';render();});
$('#demo-search-form').addEventListener('submit',event=>{event.preventDefault();state.search=$('#demo-search').value.trim();if(state.search)state.view='catalog';render();});
$('#demo-search').addEventListener('search',()=>{state.search=$('#demo-search').value.trim();render();});
function reset(){state.topic=null;state.categories.clear();state.search='';render();}
$('#demo-reset').addEventListener('click',reset);
$('#demo-empty-reset').addEventListener('click',reset);
$('#demo-edit-query').addEventListener('click',()=>{$('#demo-search').focus();$('#demo-search').select();});
$('.demo-presets').addEventListener('click',event=>{const btn=event.target.closest('[data-preset]');if(!btn)return;state.view='catalog';state.topic=null;state.categories.clear();state.search='';if(btn.dataset.preset==='untagged')state.view='detail';if(btn.dataset.preset==='news')state.categories.add('Новости');if(btn.dataset.preset==='mixed'){state.categories.add('Новости');state.categories.add('Кейсы');}if(btn.dataset.preset==='empty')state.search='несуществующий запрос';render();});
$('#demo-cards').addEventListener('click',event=>{if(!event.target.closest('[data-case-without-topic]'))return;event.preventDefault();setView('detail');});
$('#detail-back-home').addEventListener('click',()=>{state.topic=null;state.categories.clear();state.search='';setView('home');});
$('#detail-back-cases').addEventListener('click',()=>{state.topic=null;state.categories=new Set(['Кейсы']);state.search='';setView('catalog');});
$('#back-home').addEventListener('click',()=>{state.topic=null;state.categories.clear();state.search='';setView('home');});
render();
