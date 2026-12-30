(() => {
  const key = new URLSearchParams(location.search).get('article');
  const data = window.BLOG_DETAIL_DATA?.[key];
  const body = document.querySelector('#article-body');
  if (!data) {
    document.title = 'Материал не найден — блог ВЭШ';
    document.querySelector('#article-title').textContent = 'Материал не найден';
    document.querySelector('#article-intro').innerHTML = '<p>Вернитесь к <a href="materials.html">списку материалов</a>.</p>';
    document.querySelector('#article-related').remove();
    return;
  }

  const url = (name, value) => 'results.html?' + new URLSearchParams({[name]:value});
  const topicUrl = url('topic', data.topic);
  const sheetCategory = {'Статья':'Статьи', 'Записи вебинаров':'Записи вебинара'}[data.category] || data.category;
  const categoryUrl = url('category', sheetCategory);
  const categoryLabel = {'Статьи':'Статья', 'Кейсы':'Кейс', 'Записи вебинара':'Запись вебинара'}[sheetCategory] || sheetCategory;
  const heading = (level, text) => {
    const element = document.createElement(level);
    element.textContent = text;
    return element;
  };
  const section = (className, title, html) => {
    const element = document.createElement('section');
    element.className = className;
    element.append(heading('h2', title));
    const content = document.createElement('div');
    content.innerHTML = html;
    element.append(content);
    return element;
  };
  const expert = (person, title = 'Эксперт материала') => {
    const element = document.createElement('aside');
    element.className = 'article-expert';
    element.append(heading('h2', title));
    const profile = document.createElement('div');
    profile.className = 'article-person';
    const photo = document.createElement('img');
    photo.className = 'article-person-photo';
    photo.src = 'assets/materials/01.jpg';
    photo.alt = '';
    photo.width = 74;
    photo.height = 74;
    const details = document.createElement('div');
    const name = document.createElement('strong');
    name.textContent = person.name;
    const description = document.createElement('div');
    description.className = 'article-person-description';
    description.innerHTML = person.description || '';
    details.append(name, description);
    profile.append(photo, details);
    element.append(profile);
    return element;
  };
  const quoteAttribution = (person, label) => {
    const header = document.createElement('div');
    header.className = 'quote-attribution';
    const photo = document.createElement('img');
    photo.className = 'article-person-photo';
    photo.src = 'assets/materials/01.jpg';
    photo.alt = '';
    photo.width = 64;
    photo.height = 64;
    const details = document.createElement('div');
    const cite = document.createElement('cite');
    const name = document.createElement('strong');
    name.textContent = person?.name || '';
    const title = document.createElement('span');
    title.textContent = person?.title || '';
    cite.append(name, title);
    if (label) {
      const kind = document.createElement('span');
      kind.className = 'quote-kind';
      kind.textContent = label;
      details.append(kind);
    }
    details.append(cite);
    header.append(photo, details);
    return header;
  };
  const checklistForm = () => {
    const section = document.createElement('section');
    section.className = 'article-checklist';
    section.innerHTML = '<h2>Чек-лист для команды перед JTBD-интервью</h2><p>Как спрашивать о реальном опыте клиента, искать противоречия и фиксировать ответы — собрали шесть полезных правил</p><form><div class="checklist-fields"><label>Имя<input name="name" autocomplete="name" required></label><label>Эл. почта<input type="email" name="email" autocomplete="email" required></label><button type="submit">Получить</button></div><label class="checklist-consent"><input type="checkbox" required><span>Я соглашаюсь на обработку персональных данных и получение информационных сообщений</span></label><p class="checklist-status" role="status">Демонстрационная форма: данные не отправляются, скачивание не подключено.</p></form>';
    section.querySelector('form').addEventListener('submit', event => {
      event.preventDefault();
      section.querySelector('.checklist-status').textContent = 'Это прототип: отправка данных и скачивание чек-листа не подключены.';
    });
    return section;
  };
  const programSection = (title, items) => {
    const section = document.createElement('section');
    section.className = 'article-programs';
    const header = document.createElement('div');
    header.className = 'article-programs-head';
    header.append(heading('h2', title));
    if (items.length > 1) {
      const controls = document.createElement('div');
      controls.className = 'article-programs-controls';
      const prev = document.createElement('button');
      const next = document.createElement('button');
      prev.type = next.type = 'button';
      prev.setAttribute('aria-label', 'Предыдущая программа');
      next.setAttribute('aria-label', 'Следующая программа');
      prev.textContent = '←';
      next.textContent = '→';
      const position = document.createElement('span');
      position.className = 'article-programs-position';
      position.setAttribute('aria-live', 'polite');
      controls.append(prev, position, next);
      header.append(controls);
      let active = 0;
      const pageSize = () => matchMedia('(max-width: 640px)').matches ? 1 : 2;
      const show = () => {
        const size = pageSize();
        if (active >= items.length) active = 0;
        [...list.children].forEach((card, index) => { card.hidden = index < active || index >= active + size; });
        position.textContent = `${active + 1}–${Math.min(active + size, items.length)} из ${items.length}`;
      };
      prev.addEventListener('click', () => { active = (active - pageSize() + items.length) % items.length; show(); });
      next.addEventListener('click', () => { active = (active + pageSize()) % items.length; show(); });
      addEventListener('resize', show);
      section.addEventListener('programs-ready', show, {once:true});
    }
    section.append(header);
    const list = document.createElement('div');
    list.className = 'article-programs-grid';
    for (const item of items) {
      const card = document.createElement('a');
      card.className = 'article-program-card';
      card.href = item.href;
      const name = heading('h3', item.title);
      const meta = document.createElement('div');
      meta.className = 'article-program-meta';
      meta.innerHTML = '<span>Старт<br><strong></strong></span><span>Продолжительность<br><strong></strong></span>';
      meta.querySelectorAll('strong')[0].textContent = item.start;
      meta.querySelectorAll('strong')[1].textContent = item.duration;
      card.append(name, meta);
      list.append(card);
    }
    section.append(list);
    section.dispatchEvent(new Event('programs-ready'));
    return section;
  };

  document.title = data.title + ' — блог ВЭШ';
  document.querySelector('#article-title').textContent = data.title;
  document.querySelector('#article-intro').innerHTML = data.intro.startsWith('<') ? data.intro : '<p>' + data.intro + '</p>';
  const date = document.querySelector('#article-date');
  date.dateTime = data.date;
  date.textContent = new Intl.DateTimeFormat('ru-RU', {day:'numeric', month:'long', year:'numeric'}).format(new Date(data.date + 'T12:00:00'));
  const category = document.querySelector('#article-category');
  category.href = categoryUrl;
  category.textContent = '#' + categoryLabel;
  const topic = document.querySelector('#article-topic');
  topic.href = topicUrl;
  topic.textContent = '#' + data.topic;
  const crumbs = document.querySelector('#article-breadcrumbs');
  const parent = data.kind === 'case' ? {label:'Кейсы', href:categoryUrl} : {label:data.topic, href:topicUrl};
  crumbs.innerHTML = '<a href="index.html">Блог</a><span aria-hidden="true">/</span>';
  const parentLink = document.createElement('a');
  parentLink.href = parent.href;
  parentLink.textContent = parent.label;
  const titleCrumb = document.createElement('span');
  titleCrumb.textContent = data.title;
  titleCrumb.setAttribute('aria-current', 'page');
  crumbs.append(parentLink, document.createTextNode(' / '), titleCrumb);

  const visual = document.querySelector('#article-visual');
  if (data.kind === 'video') {
    document.querySelector('.article-head').after(visual);
    const frame = document.createElement('div');
    frame.className = 'article-video';
    const iframe = document.createElement('iframe');
    iframe.src = data.video;
    iframe.title = data.title;
    iframe.allow = 'fullscreen; autoplay; clipboard-write';
    iframe.allowFullscreen = true;
    iframe.loading = 'lazy';
    frame.append(iframe);
    visual.append(frame);
    const fallback = document.createElement('p');
    fallback.className = 'video-fallback';
    fallback.innerHTML = '<a href="' + data.video + '" target="_blank" rel="noopener noreferrer">Открыть видео на Rutube ↗</a>';
    visual.append(fallback);
  } else {
    const figure = document.createElement('figure');
    figure.className = 'article-cover';
    const image = document.createElement('img');
    image.src = data.image;
    image.alt = '';
    figure.append(image);
    visual.append(figure);
  }

  if (data.kind === 'case') {
    for (const block of data.sections) body.append(section('case-story', block.title, block.html));
    body.append(section('case-result', 'Результат', data.result));
    if (data.opinion?.text) {
      const quote = document.createElement('blockquote');
      quote.className = 'article-quote article-testimonial';
      quote.innerHTML = data.opinion.text;
      quote.prepend(quoteAttribution(data.opinion.author, 'Отзыв клиента'));
      body.append(quote);
    }
    body.append(expert(data.expert, 'Эксперт проекта'));
    const action = document.createElement('p');
    action.className = 'article-next-step';
    action.innerHTML = '<a href="https://veshk.ru/contacts">Обсудить похожую задачу ↗</a>';
    body.append(action);
  } else if (data.kind === 'video') {
    body.append(expert(data.expert, 'Эксперт мастер-класса'));
    const summary = document.createElement('div');
    summary.className = 'article-video-summary';
    summary.innerHTML = data.summary;
    const videoId = data.video.match(/embed\/([a-f0-9]+)/)?.[1];
    for (const paragraph of summary.querySelectorAll('p')) {
      const match = paragraph.textContent.trim().match(/^(\d{2}):(\d{2})\s+[—–-]\s+(.+)$/);
      if (!match || !videoId) continue;
      const seconds = Number(match[1]) * 60 + Number(match[2]);
      const link = document.createElement('a');
      link.href = `https://rutube.ru/video/${videoId}/?t=${seconds}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = paragraph.textContent.trim() + ' ↗';
      link.setAttribute('aria-label', `Смотреть с ${match[1]}:${match[2]} на Rutube: ${match[3]}`);
      paragraph.replaceChildren(link);
      paragraph.classList.add('video-chapter');
    }
    body.append(summary);
    if (data.programs) body.append(programSection('Программы с экспертом', data.programs));
  } else {
    for (const block of data.blocks) {
      if (block.type === 'text') {
        const element = document.createElement('div');
        element.className = 'article-text-block';
        element.innerHTML = block.value;
        body.append(element);
        if (block.value.includes('Скачайте его и используйте при подготовке')) body.append(checklistForm());
      } else if (block.type === 'authors') {
        for (const person of block.value.authors) body.append(expert({name:person.full_name, description:person.description}, 'Эксперт статьи'));
      } else if (block.type === 'box') {
        const element = document.createElement('aside');
        element.className = 'article-callout';
        element.innerHTML = block.value;
        body.append(element);
      } else if (block.type === 'quote') {
        const element = document.createElement('blockquote');
        element.className = 'article-quote article-quote-jtbd';
        const quoteText = document.createElement('p');
        quoteText.textContent = block.value.text;
        element.append(quoteAttribution(block.value.author, ''), quoteText);
        body.append(element);
      } else if (block.type === 'table_with_desc') {
        const wrap = document.createElement('div');
        wrap.className = 'article-table-wrap';
        const table = document.createElement('table');
        for (const [index, row] of block.value.table.data.entries()) {
          const tr = document.createElement('tr');
          for (const cell of row) {
            const td = document.createElement(index ? 'td' : 'th');
            td.innerHTML = cell;
            tr.append(td);
          }
          table.append(tr);
        }
        wrap.append(table);
        body.append(wrap);
      } else if (block.type === 'banner_with_image') {
        const element = document.createElement('aside');
        element.className = 'article-program';
        element.innerHTML = block.value.text;
        const link = document.createElement('a');
        link.href = block.value.button_url;
        link.textContent = 'О программе ↗';
        element.append(link);
        body.append(element);
      } else if (block.type === 'qa_list') {
        const element = document.createElement('section');
        element.className = 'article-faq';
        element.append(heading('h2', block.value.block_header));
        for (const item of block.value.qa_items) {
          const details = document.createElement('details');
          const summary = document.createElement('summary');
          summary.textContent = item.question;
          const answer = document.createElement('div');
          answer.innerHTML = item.answer;
          details.append(summary, answer);
          element.append(details);
        }
        body.append(element);
      }
    }
  }

  for (const link of body.querySelectorAll('a[href^="/"]')) {
    link.href = 'https://veshk.ru' + link.getAttribute('href');
  }

  // The contents list is generated from real article headings after rendering.
  const headings = [...body.querySelectorAll('h2')].filter(el => !el.closest('.article-expert, .article-faq'));
  if (data.kind === 'article' && headings.length >= 4) {
    const toc = document.querySelector('#article-toc');
    toc.classList.remove('hidden');
    toc.append(heading('h2', 'В этой статье'));
    const list = document.createElement('ul');
    headings.forEach((item, index) => {
      item.id = 'section-' + (index + 1);
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = '#' + item.id;
      link.textContent = item.textContent;
      li.append(link);
      list.append(li);
    });
    toc.append(list);
  }

  document.querySelector('#all-topic').href = topicUrl;
  const shareUrl = data.original || location.href;
  document.querySelector('#share-vk').href = 'https://vk.com/share.php?url=' + encodeURIComponent(shareUrl);
  document.querySelector('#share-copy').addEventListener('click', async () => {
    const status = document.querySelector('#share-status');
    try { await navigator.clipboard.writeText(shareUrl); status.textContent = 'Ссылка скопирована'; }
    catch { status.textContent = 'Не удалось скопировать ссылку'; }
  });
  const source = window.BLOG_SHEET_ITEMS || [];
  const seen = new Set([data.original]);
  const currentLocalUrl = 'article.html?article=' + key;
  const candidates = data.kind === 'case'
    ? source.filter(item => item.category === 'Кейсы').sort((a, b) => Number(b.topic === data.topic) - Number(a.topic === data.topic))
    : source.filter(item => (item.topic === data.topic || item.additionalTopic === data.topic) && item.category !== 'Новости');
  if (data.kind === 'case') {
    document.querySelector('#related-heading').textContent = 'Другие кейсы';
    document.querySelector('#all-topic').href = categoryUrl;
    document.querySelector('#all-topic').textContent = 'Все кейсы ↗';
  }
  const related = candidates.filter(item => {
    if (seen.has(item.url)) return false;
    if (window.BLOG_LOCAL_ARTICLE_URL?.(item.url) === currentLocalUrl) return false;
    seen.add(item.url);
    return true;
  }).slice(0, 3);
  const grid = document.querySelector('#related-grid');
  for (const item of related) {
    const link = document.createElement('a');
    link.className = 'article-related-card';
    link.href = window.BLOG_LOCAL_ARTICLE_URL?.(item.url) || item.url;
    const type = document.createElement('span');
    type.textContent = '#' + ({'Статьи':'Статья', 'Кейсы':'Кейс', 'Записи вебинара':'Запись вебинара', 'Подкасты':'Подкаст', 'Истории выпускников':'История выпускника'}[item.category] || item.category);
    const title = document.createElement('strong');
    title.textContent = item.title;
    link.append(type, title);
    grid.append(link);
  }
  document.querySelector('#article-subscribe-form').addEventListener('submit', event => {
    event.preventDefault();
    alert('Это демонстрационный макет. Данные не отправляются.');
  });
})();
