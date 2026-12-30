(() => {
  const page = document.body.dataset.page;
  const grid = document.querySelector('#cards');
  const sheetItems = window.BLOG_SHEET_ITEMS || [];
  const imageByUrl = new Map([...window.BLOG_MATERIALS, ...window.BLOG_NEWS].map(item => [item.url, item.image]));
  const materials = sheetItems.map(item => ({...item, image: imageByUrl.get(item.url) || window.BLOG_SALES_IMAGES?.[item.url] || window.BLOG_COVER_IMAGES?.[item.url] || null})).sort((a,b) => (b.date || '').localeCompare(a.date || ''));
  const news = materials.filter(item => item.category === 'Новости');
  const topics = window.BLOG_TOPICS;
  const categories = window.BLOG_CATEGORIES;
  const dateFormatter = new Intl.DateTimeFormat('ru-RU', {day:'numeric', month:'long', year:'numeric'});
  const normalize = value => String(value || '').toLocaleLowerCase('ru-RU').replace(/ё/g, 'е').trim();
  const plural = number => number % 10 === 1 && number % 100 !== 11 ? 'материал' : number % 10 >= 2 && number % 10 <= 4 && (number % 100 < 12 || number % 100 > 14) ? 'материала' : 'материалов';

  function label(category) {
    return {'Статьи':'Статья', 'Кейсы':'Кейс', 'Записи вебинара':'Запись вебинара', 'Подкасты':'Подкаст', 'Истории выпускников':'История выпускника', 'Новости':'Новость'}[category] || category;
  }

  function card(item, isNews = false) {
    const card = document.createElement('article');
    card.className = 'material-card';
    const anchor = document.createElement('a');
    anchor.className = 'material-main-link';
    anchor.href = window.BLOG_LOCAL_ARTICLE_URL?.(item.url) || item.url;
    const meta = document.createElement('div');
    meta.className = 'material-meta';
    const type = document.createElement('a');
    type.className = 'material-type' + (item.category === 'Кейсы' ? ' case' : '');
    type.textContent = '#' + (isNews ? 'Новость' : label(item.category));
    type.href = isNews ? 'news.html' : 'results.html?category=' + encodeURIComponent(item.category);
    type.setAttribute('aria-label', isNews ? 'Все новости' : 'Материалы категории «' + label(item.category) + '»');
    const time = document.createElement('time');
    time.className = 'material-date';
    if (item.date) {
      time.dateTime = item.date;
      time.textContent = dateFormatter.format(new Date(item.date + 'T12:00:00'));
    } else {
      time.classList.add('hidden');
    }
    meta.append(type, time);
    const heading = document.createElement('div');
    heading.className = 'material-heading';
    const h3 = document.createElement('h3');
    h3.className = 'material-title';
    h3.textContent = item.title;
    const arrow = document.createElement('span');
    arrow.className = 'card-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    heading.append(h3, arrow);
    const image = document.createElement('img');
    image.className = 'material-image';
    anchor.append(heading);
    if (item.image) {
      image.src = item.image;
      image.alt = '';
      image.loading = 'lazy';
      const imageFrame = document.createElement('span');
      imageFrame.className = 'material-image-frame';
      imageFrame.append(image);
      anchor.append(imageFrame);
    } else {
      card.classList.add('text-only');
    }
    card.append(meta, anchor);
    return card;
  }

  function renderCards(items, target = grid) {
    target.replaceChildren(...items.map(item => card(item, item.category === 'Новости')));
  }

  if (page === 'news') {
    renderCards(news, grid);
    return;
  }

  const isHome = page === 'home';
  const controls = document.querySelector('#catalog-controls');
  controls.innerHTML = `
    <div class="controls">
      <div class="control-main"><div class="topic-row" id="topic-row"><div class="chips" id="topics" aria-label="Фильтр по темам"></div><button class="topic-toggle" id="topic-toggle" type="button" aria-label="Показать все темы" aria-expanded="false" aria-controls="topics"><span aria-hidden="true">⌄</span></button></div></div>
      <form class="search" id="search-form" role="search"><button type="button" id="search-toggle" aria-label="Открыть поиск" aria-expanded="false" aria-controls="search"><svg viewBox="0 0 28 28" width="27" height="27" aria-hidden="true"><circle cx="11.5" cy="11.5" r="8" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m17.5 17.5 8 8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg><span>Поиск</span></button><input id="search" type="search" placeholder="Введите запрос" aria-label="Поиск по материалам" autocomplete="off"></form>
    </div>
    <div class="category-row"><div class="chips" id="categories" aria-label="Фильтр по категориям"></div></div>`;

  const topicWrap = document.querySelector('#topics');
  const categoryWrap = document.querySelector('#categories');
  const search = document.querySelector('#search');
  const searchForm = document.querySelector('#search-form');
  const searchToggle = document.querySelector('#search-toggle');
  const resultCount = document.querySelector('#result-count');
  const empty = document.querySelector('#empty');
  const showMore = document.querySelector('#show-more');
  let visibleCount = 12;
  const query = new URLSearchParams(location.search);
  let state = {
    topic: topics.includes(query.get('topic')) ? query.get('topic') : '',
    categories: new Set(query.getAll('category').filter(value => categories.includes(value))),
    q: query.get('q') || ''
  };
  if (!isHome) {
    const hasFilters = !!(state.topic || state.categories.size || state.q.trim());
    if (location.pathname.endsWith('/materials.html') && hasFilters) {
      location.replace('results.html' + location.search);
      return;
    }
    if (location.pathname.endsWith('/results.html') && !hasFilters) {
      location.replace('materials.html');
      return;
    }
  }
  search.value = state.q;
  function openSearch() {
    searchForm.classList.add('open');
    searchToggle.setAttribute('aria-expanded', 'true');
    searchToggle.setAttribute('aria-label', 'Искать');
    search.focus();
  }
  if (state.q) openSearch();
  searchToggle.addEventListener('click', () => {
    if (!searchForm.classList.contains('open')) openSearch();
    else searchForm.requestSubmit();
  });

  function button(text, key, value) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'chip';
    el.dataset[key] = value;
    el.textContent = text;
    return el;
  }
  topicWrap.append(button('Все темы', 'topic', ''), ...topics.map(value => button(value, 'topic', value)));
  categoryWrap.append(button('#Все категории', 'category', ''), ...categories.map(value => button('#' + label(value), 'category', value)));
  const topicRow = document.querySelector('#topic-row');
  const topicToggle = document.querySelector('#topic-toggle');
  const initiallyHiddenTopic = topics.indexOf(state.topic) >= 5;
  if (initiallyHiddenTopic) topicRow.classList.add('expanded');
  topicToggle.setAttribute('aria-expanded', String(initiallyHiddenTopic));
  topicToggle.setAttribute('aria-label', initiallyHiddenTopic ? 'Свернуть темы' : 'Показать все темы');
  topicToggle.addEventListener('click', () => {
    const expanded = topicRow.classList.toggle('expanded');
    topicToggle.setAttribute('aria-expanded', String(expanded));
    topicToggle.setAttribute('aria-label', expanded ? 'Свернуть темы' : 'Показать все темы');
  });

  function params() {
    const p = new URLSearchParams();
    if (state.topic) p.set('topic', state.topic);
    for (const category of state.categories) p.append('category', category);
    if (state.q.trim()) p.set('q', state.q.trim());
    return p;
  }
  function listingUrl() {
    const p = params().toString();
    return p ? 'results.html?' + p : 'materials.html';
  }
  function matches(item, topic = state.topic, chosen = state.categories, text = state.q) {
    return (!topic || item.topic === topic || item.additionalTopic === topic) &&
      (!chosen.size || chosen.has(item.category)) &&
      (!text || normalize(item.title).includes(normalize(text)));
  }
  function syncUrl(replace = false) {
    if (isHome) return;
    const url = listingUrl();
    history[replace ? 'replaceState' : 'pushState'](null, '', url);
  }
  function updateHeading() {
    if (isHome) return;
    const heading = document.querySelector('#listing-title');
    if (state.q.trim()) heading.textContent = 'Результаты поиска';
    else if (state.topic && state.categories.size === 1) heading.textContent = `${label([...state.categories][0])} по теме «${state.topic}»`;
    else if (state.topic) heading.textContent = `Материалы по теме «${state.topic}»`;
    else if (state.categories.size === 1) heading.textContent = [...state.categories][0];
    else if (state.categories.size > 1) heading.textContent = 'Материалы по выбранным категориям';
    else heading.textContent = 'Все материалы блога';
    const filtered = !!params().toString();
    let crumb = 'Все материалы';
    if (state.q.trim()) crumb = 'Результаты поиска';
    else if (state.topic && !state.categories.size) crumb = state.topic;
    else if (!state.topic && state.categories.size === 1) crumb = [...state.categories][0];
    else if (filtered) crumb = 'Результаты фильтрации';
    document.querySelector('#listing-crumb').textContent = crumb;
    document.querySelector('#listing-return').classList.toggle('hidden', !filtered);
    document.title = heading.textContent + ' — блог ВЭШ (прототип)';
  }
  function update(resetVisibleCount = false) {
    if (resetVisibleCount) visibleCount = 12;
    const visible = materials.filter(item => matches(item));
    if (!isHome) {
      renderCards(visible.slice(0, visibleCount));
      resultCount.textContent = `${visible.length} ${plural(visible.length)}`;
      empty.classList.toggle('hidden', visible.length !== 0);
      showMore.classList.toggle('hidden', visible.length <= visibleCount);
      updateHeading();
    }
    for (const el of topicWrap.querySelectorAll('button')) {
      const value = el.dataset.topic;
      const active = state.topic === value;
      el.classList.toggle('active', active);
      el.setAttribute('aria-pressed', String(active));
      el.disabled = !!value && !active && !materials.some(item => matches(item, value, state.categories, state.q));
      if (el.disabled) el.title = 'В тестовой подборке материалов по этой теме нет';
    }
    for (const el of categoryWrap.querySelectorAll('button')) {
      const value = el.dataset.category;
      const active = value ? state.categories.has(value) : !state.categories.size;
      el.classList.toggle('active', active);
      el.setAttribute('aria-pressed', String(active));
      el.setAttribute('aria-label', value && active ? `Снять категорию «${label(value)}»` : value ? `Выбрать категорию «${label(value)}»` : 'Все категории');
      el.disabled = !!value && !active && !materials.some(item => matches(item, state.topic, new Set([value]), state.q));
      if (el.disabled) el.title = 'В тестовой подборке материалов этой категории нет';
    }
  }

  topicWrap.addEventListener('click', event => {
    const el = event.target.closest('button[data-topic]');
    if (!el || el.disabled) return;
    state.topic = el.dataset.topic;
    if (isHome) location.href = listingUrl();
    else { syncUrl(); update(true); }
  });
  categoryWrap.addEventListener('click', event => {
    const el = event.target.closest('button[data-category]');
    if (!el || el.disabled) return;
    const value = el.dataset.category;
    if (!value) state.categories.clear();
    else if (state.categories.has(value)) state.categories.delete(value);
    else state.categories.add(value);
    if (isHome) location.href = listingUrl();
    else { syncUrl(); update(true); }
  });
  document.querySelector('#search-form').addEventListener('submit', event => {
    event.preventDefault();
    state.q = search.value;
    if (isHome) location.href = listingUrl();
    else { syncUrl(); update(true); }
  });
  if (!isHome) {
    showMore.addEventListener('click', () => {
      visibleCount += 12;
      update();
    });
    let timer;
    search.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => { state.q = search.value; syncUrl(true); update(true); }, 280);
    });
    document.querySelector('#clear-search').addEventListener('click', () => {
      state.q = ''; search.value = ''; syncUrl(); update(true); search.focus();
    });
    window.addEventListener('popstate', () => {
      const p = new URLSearchParams(location.search);
      state = {topic:topics.includes(p.get('topic')) ? p.get('topic') : '', categories:new Set(p.getAll('category').filter(value => categories.includes(value))), q:p.get('q') || ''};
      search.value = state.q; update(true);
    });
  } else {
    renderCards(materials.slice(0, 6));
    document.querySelector('.more-button').href = listingUrl();
  }
  update();
  requestAnimationFrame(() => {
    const reveal = (wrap, selected) => {
      if (!selected || wrap.scrollWidth <= wrap.clientWidth) return;
      wrap.scrollLeft += selected.getBoundingClientRect().left - wrap.getBoundingClientRect().left - 8;
    };
    reveal(topicWrap, state.topic && topicWrap.querySelector('.chip.active'));
    reveal(categoryWrap, state.categories.size && categoryWrap.querySelector('.chip.active[data-category]:not([data-category=""])'));
  });
})();
