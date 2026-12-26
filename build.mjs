import fs from 'node:fs';
import {guides,reviewed,sources} from './content/guides.mjs';
const write=(name,body)=>fs.writeFileSync(name,body.trim()+'\n');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const base=process.env.SITE_URL?.replace(/\/+$/,'');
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
 const metadata=base?'<link rel="canonical" href="'+base+'/'+path+'">'+['en','ru'].map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+base+'/'+l+'/'+slug+'.html">').join(''):'';
 const schema={'@context':'https://schema.org','@type':brand?'Article':slug==='budget'?'WebApplication':'CollectionPage',name,description,inLanguage:lang,...(base?{url:base+'/'+path}:{}),...(brand?{headline:name,dateModified:reviewed,author:{'@type':'Organization',name:brand},citation:slug==='iyt-rya-issa'?Object.values(sources):[]}:{} )};
 write('docs/'+path,`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(name)} · Open Sailing Guide</title><meta name="description" content="${esc(description)}"><meta property="og:title" content="${esc(name)}"><meta property="og:description" content="${esc(description)}">${metadata}<link rel="stylesheet" href="../style.css"><script type="application/ld+json">${JSON.stringify(schema)}</script></head>
<body><nav><a href="index.html">${mark}Open Sailing Guide</a><a href="budget.html">${calc}</a><a hreflang="${other}" href="../${other}/${slug}.html">${other.toUpperCase()} ↗</a></nav><main>${body}</main>
<footer><span>GetSail × SailClub · ${reviewed}</span><a href="index.html">${t('Все материалы','All guides')}</a><a href="../data/guides.json">JSON</a><a href="../data/quotes.csv">${t('Сметы','Quotes')} CSV</a><a href="../data/logbook.csv">${t('Журнал','Logbook')} CSV</a></footer></body></html>`);
 }
 const cards=items=>'<div class="grid">'+items.map(g=>'<a class="tile" href="'+g.slug+'.html"><span class="tag">'+g.brand+' ↗</span><h2>'+esc(g.title)+'</h2><p>'+esc(g.answer)+'</p></a>').join('')+'</div>';
 const start=(label,name,desc)=>'<header><span class="tag">'+label+'</span><h1>'+esc(name)+'</h1><p>'+esc(desc)+'</p></header>';
 const hero=(label,url,action)=>'<section class="hero"><p>'+esc(label)+'</p><a class="button" href="'+esc(url)+'">'+action+' ↗</a></section>';
 page('index',title,intro,start('GetSail × SailClub',title,intro)+hero(t('Два предложения, один экипаж. Проверьте стоимость на человека и лимит для депозита.','Two offers, one crew. Check the cost per person and the funds needed for the deposit.'),'budget.html',calc)+cards(list));
 const md=[];
 for(const g of list){
 const charter=g.brand==='GetSail';
 const cta=charter?t('Найти яхту на GetSail','Search GetSail'):t('Программы SailClub','Explore SailClub');
 const disclosure=t('Материал подготовлен в рамках проекта GetSail и SailClub. Ссылка ведёт на сервис авторов.','Published by GetSail and SailClub. The link opens the publishers’ own service.');
 const refs=Object.entries(g.references);
 const next=list.filter(x=>x.brand===g.brand&&x!==g).slice(0,2);
 const label=t('Первоисточники','Primary sources');
 const body=start(g.brand+' · '+reviewed,g.title,g.answer)+'<article>'+g.sections.map(([head,p])=>'<h2>'+esc(head)+'</h2><p>'+esc(p)+'</p>').join('')+(refs.length?'<h2>'+label+'</h2>'+refs.map(([id,url])=>'<a href="'+url+'">'+id+' ↗</a>').join(' · '):'')+'</article>'+hero(disclosure,link(g.brand,lang,g.slug,'github_pages'),cta)+cards(next);
 page(g.slug,g.title,g.answer,body,g.brand);
 write('guides/'+lang+'/'+g.slug+'.md',['# '+g.title,g.brand+' · '+reviewed,g.answer,...g.sections.map(([h,p])=>'## '+h+'\n\n'+p),...(refs.length?['## '+label,refs.map(([k,v])=>'['+k+']('+v+')').join(' · ')]:[]),disclosure,'['+cta+']('+link(g.brand,lang,g.slug,'github')+')','[Open Sailing Guide](../../README.md) · ['+other.toUpperCase()+'](../'+other+'/'+g.slug+'.md)'].join('\n\n'));
 md.push('- ['+g.title+'](guides/'+lang+'/'+g.slug+'.md)');
 }
 const labels=ru?['Аренда','Обязательные сборы','Шкипер','Стоянки и топливо','Прочие расходы','Возвратный депозит','Плательщики']:['Charter rate','Mandatory fees','Skipper','Berths and fuel','Other costs','Refundable hold','Paying crew'];
 const out=ru?['Расходы','С человека','С учётом блокировки']:['Expenses','Per person','Including hold'];
 const form=[[3600,300,0,420,480,2000,8],[3450,500,0,420,480,3000,8]].map((row,i)=>'<fieldset><legend>'+t('Смета ','Quote ')+(i?'B':'A')+'</legend>'+row.map((v,j)=>'<label>'+labels[j]+'<input type="number" min="'+(j===6?1:0)+'" max="'+(j===6?1000:10000000)+'" step="'+(j===6?1:0.01)+'" required value="'+v+'"></label>').join('')+'<hr>'+out.map(h=>'<div>'+h+'<output>—</output></div>').join('')+'</fieldset>').join('');
 const bname=t('Бюджет чартера','Charter budget');
 const help=t('Введите суммы в евро за всю поездку. Первые пять строк образуют расходы. Депозит прибавляется только для оценки доступных средств. Цифры демонстрационные.','Use trip totals in euros. The first five fields are expenses. The hold only affects funds required. All starting figures are fictional.');
 page('budget',bname,help,start('GetSail · EUR',bname,help)+'<noscript>'+t('Для пересчёта включите JavaScript.','Enable JavaScript for live totals.')+'</noscript><form><div class="grid">'+form+'</div><div class="hero"><span>'+t('Разница расходов и более дешёвый вариант','Expense difference and lower-cost option')+'<br><strong id="diff" aria-live="polite" data-invalid="'+t('Проверьте значения','Check inputs')+'">—</strong></span><button type="reset">'+t('Вернуть пример','Reset example')+'</button></div></form><script src="../budget.js"></script>'+hero(t('Проверьте доступность на ваши даты у авторов справочника.','Check availability with the publishers for your dates.'),link('GetSail',lang,'budget','github_pages'),t('Поиск GetSail','Search GetSail'))+cards(list.slice(1,3)));
 write(ru?'README.ru.md':'README.md',['# Open Sailing Guide',ru?'[English](README.md)':'[Русский](README.ru.md)',intro,base?'['+calc+']('+base+'/'+lang+'/budget.html)':t('Скачайте архив репозитория, распакуйте и откройте `docs/ru/budget.html` для сравнения двух смет без отправки данных.','Download and extract the repository ZIP. Open `docs/en/budget.html` to compare two offers locally. Inputs stay on your device.'),md.join('\n'),t('## Данные и методика','## Data and method'),'[JSON](docs/data/guides.json) · [CSV A/B](docs/data/quotes.csv) · [Logbook CSV](docs/data/logbook.csv) · [Contributing](CONTRIBUTING.md)',t('Примеры вымышлены. Уточняйте условия на дату поездки. Авторы предлагают услуги аренды и обучения. Ссылки содержат метки источника.','Figures are fictional. Confirm terms for your dates. The publishers offer booking and training services. Outbound links include campaign tags.'),t('Исходные тексты в `content/guides.mjs`. Сборка и проверка на Node.js 22+','Source copy lives in `content/guides.mjs`. Build and test with Node.js 22+'),'~~~sh\nnode build.mjs\nnode test.mjs\n~~~',t('Публичный просмотр. Открытая лицензия на повторное распространение пока не предоставлена.','Publicly readable. No open licence for redistribution has been granted.')].join('\n\n'));
}
write('docs/index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Open Sailing Guide · GetSail × SailClub</title><link rel="stylesheet" href="style.css"></head><body><main><header><span class="tag">GetSail × SailClub</span><h1>Open Sailing Guide</h1><p>Charter budgets and sailing courses · <span lang="ru">Аренда яхт и обучение</span></p></header><div class="grid"><a class="tile" href="en/index.html" hreflang="en"><h2>English →</h2>Explore guides and compare quotes</a><a class="tile" href="ru/index.html" lang="ru" hreflang="ru"><h2>Русский →</h2>Читать справочник и сравнить сметы</a></div></main></body></html>');
if(base)write('docs/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['',...paths].map(p=>'<url><loc>'+base+'/'+p+'</loc></url>').join('')+'</urlset>');
