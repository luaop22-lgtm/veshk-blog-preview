// Изображения для части материалов каталога. Темы и категории задаются в sheet-materials.js.
window.BLOG_MATERIALS = [
  {id:1, title:'Что такое гудвилл и как оценить его составляющие, чтобы понять, во что бизнесу вкладывать деньги', date:'2026-12-15', category:'Записи вебинаров', topic:'Финансы', url:'https://veshk.ru/blog/video/chto-takoe-gudvill-kak-oczenit-ego-sostavlyayushhie', image:'assets/materials/01.jpg'},
  {id:2, title:'Почему сотрудник не делает то, что вы от него ждете', date:'2026-12-02', category:'Статья', topic:'Управленческие навыки и лидерство', url:'https://veshk.ru/blog/sotrudnik-ne-vypolnyaet-zadachi', image:'assets/materials/02.jpg'},
  {id:3, title:'Почему клиенты не возвращаются, даже если продукт хороший', date:'2026-11-27', category:'Кейсы', topic:'Продажи', url:'https://veshk.ru/blog/loyalnost-klientov-v-b2b-kejs-obucheniya', image:'assets/materials/03.jpg'},
  {id:4, title:'Что такое центры стратегической ответственности, как выделить их в компании и разработать стратегию для каждого центра', date:'2026-11-17', category:'Записи вебинаров', topic:'Менеджмент и стратегия', url:'https://veshk.ru/blog/video/chto-takoe-centry-strategicheskoj-otvetstvennosti-kak-vydelit-ih-v-kompanii', image:'assets/materials/04.jpg'},
  {id:5, title:'6 стратегий интернет-маркетинга: выбирай, но осторожно!', date:'2026-11-17', category:'Статья', topic:'Маркетинг', url:'https://veshk.ru/blog/strategiya-internet-marketinga-kak-razrabotat', image:'assets/materials/05.jpg'},
  {id:6, title:'Управленческие грабли или пять ошибок руководителей, которые мешают команде работать', date:'2026-11-04', category:'Статья', topic:'Управленческие навыки и лидерство', url:'https://veshk.ru/blog/upravlencheskie-grabli-ili-pyat-oshibok-rukovoditelej-kotorye-meshayut-komande-rabotat', image:'assets/materials/06.png'},
  {id:7, title:'Качество, которое влияет на бизнес: две истории участников программы «Директор по качеству»', date:'2026-11-03', category:'Кейсы', topic:'Производство', url:'https://veshk.ru/blog/direktor-po-kachestvu-otzyvy-uchastnikov', image:'assets/materials/07.png'},
  {id:8, title:'JTBD-интервью: как понять, что на самом деле нужно вашему клиенту?', date:'2026-10-29', category:'Статья', topic:'Маркетинг', url:'https://veshk.ru/blog/jtbd-intervyu-pochemu-klient-vybiraet-produkt', image:'assets/materials/08.png'},
  {id:9, title:'Технология обучения продажам: как развивать менеджеров по продажам и повышать результаты отдела', date:'2026-10-21', category:'Статья', topic:'Продажи', url:'https://veshk.ru/blog/tekhnologiya-obucheniya-prodazham-kak-razvivat-menedzherov', image:'assets/materials/09.png'},
  {id:10, title:'Как и чему учить руководителя производства: четыре принципа, четыре направления, три инструмента развития', date:'2026-10-20', category:'Статья', topic:'Производство', url:'https://veshk.ru/blog/kak-razvivat-rukovoditelya-proizvodstva-kompetenczii', image:'assets/materials/10.jpg'},
  {id:11, title:'Когда перформанс-маркетинга недостаточно и как создавать брендовый спрос', date:'2026-09-24', category:'Статья', topic:'Маркетинг', url:'https://veshk.ru/blog/kogda-performans-marketinga-nedostatochno-i-kak-sozdavat-brendovyj-spros', image:'assets/materials/11.jpg'},
  {id:12, title:'«Мы — IT-завод»: как на фасилитационной сессии родилась идея, объединившая компанию', date:'2026-10-29', category:'Кейсы', topic:'Управление персоналом (HR)', url:'https://veshk.yellow.jetstyle.ru/blog/my-it-zavod-kak-na-fasilitacionnoj-sessii-rodilas-ideya-obedinivshaya-kompaniyu', image:'assets/materials/12.jpg'},
  {id:13, title:'Функции маркетолога: 6 зон ответственности, которые влияют на результат бизнеса', date:'2026-09-10', category:'Статья', topic:'Маркетинг', url:'https://veshk.ru/blog/6-zon-otvetstvennosti-marketologa', image:'assets/materials/13.jpg'},
  {id:14, title:'Сложные B2B-продажи: как перестать «врезаться в забор» и научиться слышать клиента', date:'2026-09-04', category:'Кейсы', topic:'Продажи', url:'https://veshk.ru/blog/kak-uvelichit-effektivnost-b2b-prodazh-kejs', image:'assets/materials/14.jpg'},
  {id:15, title:'Бизнес-симуляция как мультивитамин для развития: кейс ГК «100 тонн»', date:'2026-09-02', category:'Кейсы', topic:'Производство', url:'https://veshk.ru/blog/business-simulation-100-tonn-montazh', image:'assets/materials/15.png'}
];
window.BLOG_LOCAL_ARTICLE_URL = url => {
  if (/my-it-zavod|\/cases\/1881|kak-fasilitaczionnaya-sessiya-pomogla-sformirovat-evp/.test(url)) return 'article.html?article=case';
  if (/kak-najti-skrytye-rashody-v-hr-byudzhete/.test(url)) return 'article.html?article=hr';
  if (/jtbd-intervyu/.test(url)) return 'article.html?article=jtbd';
  return null;
};
window.BLOG_NEWS = [
  {title:'От теории к навыкам: тренинг по коммуникации для «Екатеринбурггаз»', date:'2026-04-23', url:'https://veshk.ru/blog/trening-po-kommunikacii-dlya-ekaterinburggaz', image:'assets/materials/news-01.png'},
  {title:'Рассказали библиотекарям Югры, как самостоятельно оценивать компетенции сотрудников', date:'2024-11-05', url:'https://veshk.ru/blog/rasskazali-kak-samostoyatelno-otsenivat-kompetentsii-sotrudnikov', image:'assets/materials/news-02.png'},
  {title:'Провели первую трансформационную игру', date:'2024-06-28', url:'https://veshk.ru/blog/proveli-igru-khochu-mogu-i-budu', image:'assets/materials/news-03.jpg'},
  {title:'Выступили на мероприятии в рамках недели предпринимательства', date:'2023-06-01', url:'https://veshk.ru/blog/vystupili-na-meropriyatii-v-ramkakh-nedeli-predprinimatelstva', image:'assets/materials/news-04.jpg'}
];
