// Дополнительные блоки существующей видеостатьи со страницы подрядчика.
window.BLOG_DETAIL_DATA.hr.programs = [
  {title:'HR-директор', start:'18 апреля', duration:'12 мес.', href:'https://veshk.yellow.jetstyle.ru/blog/hr-director'},
  {title:'Mini-MBA: HR-Business Partner', start:'7 октября', duration:'6 мес.', href:'https://veshk.yellow.jetstyle.ru/blog/mini-mba-hr-business-partner'}
];
window.BLOG_DETAIL_DATA.hr.teacher = {
  name:'Бердник Наталья Валентиновна',
  role:'Научный руководитель программы',
  bio:'Бизнес-тренер, HR-бизнес-партнер ООО «Арнест ЮниРусь». Консалтинг в области подбора персонала более 20 лет. 22-летний опыт работы в области HR на различных рынках, из них более 15 лет специализация на подборе персонала.',
  href:'https://veshk.yellow.jetstyle.ru/teachers/berdnik-natalya-valentinovna'
};
window.BLOG_DETAIL_DATA.hr.teacherPrograms = [
  {title:'Подбор персонала: подходы, технологии, инструменты', start:'17 мая', duration:'1 мес.', href:'https://veshk.yellow.jetstyle.ru/kurs-podbora-i-nayma-personala'},
  {title:'Экскурсия-семинар на завод ООО «Арнест ЮниРусь»: современные HR-инструменты и практики', start:'23 сентября', duration:'1 день', href:'https://veshk.yellow.jetstyle.ru/ekskursiya-seminar-hr-unilever'}
];
// На странице подрядчика эти две программы показаны отдельно ниже профиля
// того же эксперта. В прототипе они продолжают общую карусель программ.
window.BLOG_DETAIL_DATA.hr.programs.push(...window.BLOG_DETAIL_DATA.hr.teacherPrograms);
