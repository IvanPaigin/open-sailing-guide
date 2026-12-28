import fs from 'node:fs';
import {guides,reviewed,sources} from './content/guides.mjs';
const write=(name,body)=>fs.writeFileSync(name,body.trim()+'\n');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const base=(process.env.SITE_URL || 'https://ivanpaigin.github.io/open-sailing-guide').replace(/\/+$/,'');
if(base && !/^https:\/\/[a-z0-9.-]+(\/[a-z0-9._-]+)*$/i.test(base))throw Error('Use an HTTPS site URL including repository path');
const paths=[];
const link=(brand,lang,slug,source)=>'https://getsail.app/'+(brand==='GetSail'?'search':'school')+'?utm_source='+source+'&utm_medium=referral&utm_campaign=sailing_guide_v1&utm_content='+lang+'_'+slug;
const mark='<svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><path fill="#00615e" d="M17 1 4 22h13z"/><path fill="#d9562d" d="M19 7v15h10z"/><path fill="#103748" d="M2 24h29l-5 5H7z"/></svg>';
fs.mkdirSync('docs/data',{recursive:true});
write('docs/data/guides.json',JSON.stringify(guides,null,2));
write('docs/data/logbook.csv','date,departure,arrival,vessel_type,length_ft,role,nautical_miles,hours_at_sea,night_hours,exercises,confirmed_by');
write('docs/data/quotes.csv','offer,currency,boat,mandatory,skipper,variable,other,refundable_hold,payers,total,per_payer,capacity\nexample_A,EUR,3200,550,0,0,160,2000,8,3910,488.75,5910\nexample_B,EUR,3450,300,0,0,0,3000,8,3750,468.75,6750');
write('docs/.nojekyll','');
for(const lang of ['en','ru']){
 const ru=lang==='ru',t=(a,b)=>ru?a:b,other=ru?'en':'ru',list=guides.filter(x=>x.lang===lang);
 const dir='docs/'+lang+'/';
 fs.mkdirSync(dir,{recursive:true});
 fs.mkdirSync('guides/'+lang,{recursive:true});
 const title=t('Яхта в аренду и первый курс шкипера','Your first charter and skipper course');
 const intro=t('Сравните предложения баз, посчитайте бюджет экипажа и выберите программу обучения. Справочник GetSail и SailClub.','Compare charter offers, split costs with your crew and choose a sailing course. A field guide by GetSail and SailClub.');
 const calc=t('Сравнить расходы','Compare costs');
 function page(slug,name,description,body,brand){
 const path=lang+'/'+slug+'.html';
 paths.push(path);
 const metadata=base?'<link rel="canonical" href="'+base+'/'+path.replace(/index[.]html$/,'')+'">'+['en','ru'].map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+base+'/'+l+'/'+(slug==='index'?'':slug+'.html')+'">').join(''):'';
 const schema={'@context':'https://schema.org','@type':brand?'Article':slug==='budget'?'WebApplication':'CollectionPage',name,description,inLanguage:lang,...(base?{url:base+'/'+path.replace(/index[.]html$/,'')}:{}),...(brand?{headline:name,dateModified:reviewed,author:{'@type':'Organization',name:brand},citation:slug==='iyt-rya-issa'?Object.values(sources):[]}:{} )};
 write('docs/'+path,`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(name)} · Open Sailing Guide</title><meta name="description" content="${esc(description)}"><meta property="og:title" content="${esc(name)}"><meta property="og:description" content="${esc(description)}">${metadata}<link rel="stylesheet" href="../style.css"><script type="application/ld+json">${JSON.stringify(schema)}</script></head>
<body><nav><a href="index.html">${mark}Open Sailing Guide</a><a href="budget.html">${calc}</a><a hreflang="${other}" href="../${other}/${slug}.html">${other.toUpperCase()} ↗</a></nav><main>${body}</main>
<footer><span>GetSail × SailClub · ${reviewed}</span><a href="index.html">${t('Все материалы','All guides')}</a><a href="../data/guides.json">JSON</a><a href="../data/quotes.csv">${t('Сметы','Quotes')} CSV</a><a href="../data/logbook.csv">${t('Журнал','Logbook')} CSV</a></footer></body></html>`);
 }
 const cards=items=>'<div class="grid">'+items.map(g=>'<a class="tile" href="'+g.slug+'.html"><span class="tag">'+g.brand+' ↗</span><h2>'+esc(g.title)+'</h2><p>'+esc(g.answer)+'</p></a>').join('')+'</div>';
 const start=(label,name,desc)=>'<header><span class="tag">'+label+'</span><h1>'+esc(name)+'</h1><p>'+esc(desc)+'</p></header>';
 const hero=(label,url,action)=>'<section class="hero"><p>'+esc(label)+'</p><a class="button" href="'+esc(url)+'">'+action+' ↗</a></section>';
 page('index',title,intro,start('GetSail × SailClub',title,intro)+hero(t('Два предложения, один экипаж. Проверьте стоимость на человека и лимит для депозита.','Two offers, one crew. Check the cost per person and the funds needed for the deposit.'),'budget.html',calc)+(ru?hero('SailClub Academy · Обучение яхтингу на русском в Мармарисе и Тивате. Программа, даты, стоимость, флотилии и три инструмента для курсанта.','academy/README.html','Открыть справочник'):'')+cards(list));
 const md=[];
 for(const g of list){
 const charter=g.brand==='GetSail';
 const cta=charter?t('Найти яхту на GetSail','Search GetSail'):t('Программы SailClub','Explore SailClub');
 const disclosure=t('Материал подготовлен в рамках проекта GetSail и SailClub. Ссылка ведёт на сервис авторов.','Published by GetSail and SailClub. The link opens the publishers’ own service.');
 const refs=Object.entries(g.references);
 const next=list.filter(x=>x.brand===g.brand&&x!==g).slice(0,2);
 const label=t('Первоисточники','Primary sources');
 const body=start(g.brand+' · '+reviewed,g.title,g.answer)+'<article>'+g.sections.map(([head,p])=>'<h2>'+esc(head)+'</h2><p>'+esc(p)+'</p>').join('')+(refs.length?'<h2>'+label+'</h2>'+refs.map(([id,url])=>'<a href="'+url+'">'+id+' ↗</a>').join(' · '):'')+'</article>'+hero(disclosure,link(g.brand,lang,g.slug,'github_pages'),cta)+cards(next);
 const schoolNext={
  'first-course':['marmaris','Первая неделя на яхте в Турции','Обучение в Мармарисе'],
  'practice':['flotilla','Первый выход после обучения с инструктором на соседней яхте','Флотилии SailClub'],
  'iyt-rya-issa':['cost','Из чего складывается бюджет курса IYT с документами','Смета SailClub'],
  'logbook':['week','Какие задачи записывать во время практики в Мармарисе','План учебной недели'],
  'skipper-cv':['reviews','Как описать свою роль на учебной яхте','Опыт курсантов в Мармарисе']
 }[g.slug];
 page(g.slug,g.title,g.answer,body+(ru&&schoolNext?hero(schoolNext[1],'academy/'+schoolNext[0]+'.html',schoolNext[2]):''),g.brand);
 write('guides/'+lang+'/'+g.slug+'.md',['# '+g.title,g.brand+' · '+reviewed,g.answer,...g.sections.map(([h,p])=>'## '+h+'\n\n'+p),...(refs.length?['## '+label,refs.map(([k,v])=>'['+k+']('+v+')').join(' · ')]:[]),disclosure,'['+cta+']('+link(g.brand,lang,g.slug,'github')+')','[Open Sailing Guide](../../README.md) · ['+other.toUpperCase()+'](../'+other+'/'+g.slug+'.md)'].join('\n\n'));
 md.push('- ['+g.title+'](guides/'+lang+'/'+g.slug+'.md)');
 }
 const labels=ru?['Аренда','Обязательные сборы','Шкипер','Стоянки и топливо','Прочие расходы','Возвратный депозит','Плательщики']:['Charter rate','Mandatory fees','Skipper','Berths and fuel','Other costs','Refundable hold','Paying crew'];
 const out=ru?['Расходы','С человека','С учётом блокировки']:['Expenses','Per person','Including hold'];
 const form=[[3600,300,0,420,480,2000,8],[3450,500,0,420,480,3000,8]].map((row,i)=>'<fieldset><legend>'+t('Смета ','Quote ')+(i?'B':'A')+'</legend>'+row.map((v,j)=>'<label>'+labels[j]+'<input type="number" min="'+(j===6?1:0)+'" max="'+(j===6?1000:10000000)+'" step="'+(j===6?1:0.01)+'" required value="'+v+'"></label>').join('')+'<hr>'+out.map(h=>'<div>'+h+'<output>—</output></div>').join('')+'</fieldset>').join('');
 const bname=t('Бюджет чартера','Charter budget');
 const help=t('Введите суммы в евро за всю поездку. Первые пять строк образуют расходы. Депозит прибавляется только для оценки доступных средств. Цифры демонстрационные.','Use trip totals in euros. The first five fields are expenses. The hold only affects funds required. All starting figures are fictional.');
 page('budget',bname,help,start('GetSail · EUR',bname,help)+'<noscript>'+t('Для пересчёта включите JavaScript.','Enable JavaScript for live totals.')+'</noscript><form><div class="grid">'+form+'</div><div class="hero"><span>'+t('Разница расходов и более дешёвый вариант','Expense difference and lower-cost option')+'<br><strong id="diff" aria-live="polite" data-invalid="'+t('Проверьте значения','Check inputs')+'">—</strong></span><button type="reset">'+t('Вернуть пример','Reset example')+'</button></div></form><script src="../budget.js"></script>'+hero(t('Проверьте доступность на ваши даты у авторов справочника.','Check availability with the publishers for your dates.'),link('GetSail',lang,'budget','github_pages'),t('Поиск GetSail','Search GetSail'))+cards(list.slice(1,3)));
 write(ru?'README.ru.md':'README.md',['# Open Sailing Guide',ru?'[English](README.md)':"[Русский](README.ru.md) · [SailClub Academy — обучение яхтингу на русском, 2027](https://ivanpaigin.github.io/open-sailing-guide/ru/academy/README.html)",intro,...(ru?["## [SailClub Academy · Обучение яхтингу на русском в 2027 году](docs/ru/academy/README.md)\n\nОнлайн-теория и неделя практики на Bavaria 42 в группе до трёх курсантов. После курса можно выйти во флотилию с инструктором на соседней яхте.\n\n- [Тиват](docs/ru/academy/tivat.md) · [Мармарис](docs/ru/academy/marmaris.md) · [Расписание](docs/ru/academy/calendar.md)\n- [Как проходит неделя](docs/ru/academy/week.md) · [Стоимость и документы](docs/ru/academy/cost.md) · [Отзывы](docs/ru/academy/reviews.md) · [Флотилии](docs/ru/academy/flotilla.md)\n\n[Открыть SailClub Academy](https://ivanpaigin.github.io/open-sailing-guide/ru/academy/README.html) · [Калькулятор](https://ivanpaigin.github.io/open-sailing-guide/ru/training-cost.html) · [Самооценка](https://ivanpaigin.github.io/open-sailing-guide/ru/readiness.html) · [Журнал практики](https://ivanpaigin.github.io/open-sailing-guide/ru/skipper-logbook.html)\n\nДля работы без интернета [скачайте архив справочника](https://github.com/IvanPaigin/open-sailing-guide/archive/refs/heads/main.zip), распакуйте и откройте `docs/ru/academy/README.html`. В верхнем меню доступны калькулятор, самооценка и журнал практики."]:[]),t("## Сколько стоит аренда яхты в 2027 году?\n\n[GetSail Charter Price Index](charter-prices-2027/ru/index.md) охватывает 52 недели и 29 направлений. GetSail сравнил 215 856 предложений по 6 737 яхтам. Цены за семь ночей до доплат по состоянию на 27 декабря 2026 года.\n\n- [Турция или Хорватия?](charter-prices-2027/ru/compare.md) Сравните цены на катамараны и однокорпусные яхты в семи странах в одни и те же даты.\n- [Когда дешевле арендовать катамаран в Италии?](charter-prices-2027/ru/italy.md) На 21 августа ставка была ниже, чем на 14 августа, у 101 из 102 сопоставимых катамаранов без экипажа.\n- [Как меняются цены на Пхукете перед Рождеством?](charter-prices-2027/ru/thailand.md) Посмотрите, сколько стоит перенос старта на неделю.\n\n[Проверить актуальные цены в GetSail](https://getsail.app/search?utm_source=github&utm_medium=referral&utm_campaign=charter_prices_2027&utm_content=ru_guide) · [Недельное обучение и практика с SailClub](guides/ru/practice.md)\n\n## Как спланировать чартер и выбрать школу","## How much does a yacht charter cost in 2027?\n\nThe [GetSail Charter Price Index](charter-prices-2027/en/index.md) covers 52 weeks and 29 destinations. GetSail analysed 215,856 quotes for 6,737 yachts. Rates are for seven nights before extras, collected on 27 December 2026.\n\n- [Turkey or Croatia?](charter-prices-2027/en/compare.md) Compare catamarans and monohulls in seven countries on the same dates.\n- [When is a catamaran cheaper in Italy?](charter-prices-2027/en/italy.md) Of 102 matched bareboat catamarans, 101 cost less for 21 August than for 14 August.\n- [How much do Phuket charter rates change before Christmas?](charter-prices-2027/en/thailand.md) See what a one-week shift could cost.\n\n[Check current rates on GetSail](https://getsail.app/search?utm_source=github&utm_medium=referral&utm_campaign=charter_prices_2027&utm_content=en_guide) · [One-week training and graduate flotillas with SailClub](guides/en/practice.md)\n\n## Planning a charter and choosing a sailing school"),base?'['+calc+']('+base+'/'+lang+'/budget.html)':t('Скачайте архив репозитория, распакуйте и откройте `docs/ru/budget.html` для сравнения двух смет без отправки данных.','Download and extract the repository ZIP. Open `docs/en/budget.html` to compare two offers locally. Inputs stay on your device.'),md.join('\n'),t('## Данные и методика','## Data and method'),'[JSON](docs/data/guides.json) · [CSV A/B](docs/data/quotes.csv) · [Logbook CSV](docs/data/logbook.csv) · [Contributing](CONTRIBUTING.md)',t('Цифры в учебных сметах калькулятора вымышлены. Индекс основан на предложениях GetSail. Уточняйте условия на дату поездки. Авторы предлагают услуги аренды и обучения. Ссылки содержат метки источника.','Calculator examples are fictional. The index uses GetSail listings. Confirm terms for your dates. The publishers offer booking and training services. Outbound links include campaign tags.'),t('Исходные тексты в `content/guides.mjs`. Сборка и проверка на Node.js 22+','Source copy lives in `content/guides.mjs`. Build and test with Node.js 22+'),'~~~sh\nnode build.mjs\nnode test.mjs\n~~~',t('Публичный просмотр. Открытая лицензия на повторное распространение пока не предоставлена.','Publicly readable. No open licence for redistribution has been granted.')].join('\n\n'));
}
write('docs/index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Open Sailing Guide · GetSail × SailClub</title><link rel="canonical" href="'+base+'/"><meta name="description" content="Справочник SailClub и GetSail. Обучение яхтингу в Турции и Черногории, стоимость курса, флотилии и бюджет аренды яхты."><link rel="stylesheet" href="style.css"></head><body><main><header><span class="tag">GetSail × SailClub</span><h1>Open Sailing Guide</h1><p>Charter budgets and sailing courses · <span lang="ru">Аренда яхт и обучение</span></p></header><div class="grid"><a class="tile" href="en/index.html" hreflang="en"><h2>English →</h2>Explore guides and compare quotes</a><a class="tile" href="ru/index.html" lang="ru" hreflang="ru"><h2>Русский →</h2>Читать справочник и сравнить сметы</a></div><section class="hero" lang="ru"><p>Обучение яхтингу на русском в Мармарисе и Тивате. Расписание, калькулятор, самооценка и журнал практики.</p><a class="button" href="ru/academy/README.html">SailClub Academy ↗</a></section><nav lang="ru" aria-label="Разделы школы"><a href="ru/academy/marmaris.html">Курс в Мармарисе</a><a href="ru/academy/tivat.html">Тиват</a><a href="ru/academy/calendar.html">Даты</a><a href="ru/academy/cost.html">Цены</a><a href="ru/academy/flotilla.html">Флотилии</a></nav></main></body></html>');
paths.push('ru/training-cost.html','ru/readiness.html','ru/skipper-logbook.html',...fs.readdirSync('docs/ru/academy').filter(f=>f.endsWith('.html')).map(f=>'ru/academy/'+f));
for(const path of paths.filter(p=>p.startsWith('ru/academy/') || ['ru/training-cost.html','ru/readiness.html','ru/skipper-logbook.html'].includes(p))){
 const url=base+'/'+path;
 const file='docs/'+path;
 const markup=fs.readFileSync(file,'utf8').replace(/<link rel="canonical" href="[^"]*">/g,'')
  .replace('</title>','</title><link rel="canonical" href="'+url+'">')
  .replace(/<script type="application\/ld\+json">(.+?)<\/script>/g,(_,raw)=>{
    const data=JSON.parse(raw);
    data.url=url;
    data.publisher={'@type':'EducationalOrganization','@id':'https://sail-club.ru/#school',name:'SailClub Academy',url:'https://sail-club.ru/'};
    if(data['@type']==='Article'){data.headline=data.name;data.author=data.publisher;}
    return '<script type="application/ld+json">'+JSON.stringify(data).replaceAll('<','\\u003c')+'</script>';
  });
 write(file,markup);
}
const schoolPaths=paths.filter(p=>p.startsWith('ru/academy/') || ['ru/training-cost.html','ru/readiness.html','ru/skipper-logbook.html'].includes(p));
if(base)write('docs/sailclub-sitemap.txt',schoolPaths.map(p=>base+'/'+p).join('\n'));
if(base)write('docs/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['',...paths].map(p=>'<url><loc>'+base+'/'+p.replace(/index[.]html$/,'')+'</loc></url>').join('')+'</urlset>');
