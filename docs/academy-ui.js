(function(){
 'use strict';
 const A=window.AcademyTools, root=document.querySelector('[data-tool]');
 if(!A||!root)return;
 const ru=document.documentElement.lang==='ru', t=(r,e)=>ru?r:e;
 const form=root.querySelector('form');
 const money=new Intl.NumberFormat(ru?'ru-RU':'en-GB',{style:'currency',currency:'EUR'});
 const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};
 const announce=(message)=>set('tool-status',message);
 if(root.dataset.tool==='budget'){
   const amounts=[...form.querySelectorAll('[data-amount]')], people=form.elements.learners;
   function draw(){
     const values=amounts.map(el=>el.valueAsNumber), b=amounts.every(el=>el.validity.valid)&&people.validity.valid?A.budget(values,people.valueAsNumber):null;
     for(const k of ['course','extras','perPerson','group'])set('budget-'+k,b?money.format(b[k]):'—');
     announce(b?'':t('Проверьте все суммы и число участников.','Check all amounts and the number of learners.'));
   }
   form.addEventListener('input',draw);form.addEventListener('reset',()=>setTimeout(draw,0));
   form.addEventListener('submit',e=>e.preventDefault());draw();
 }
 if(root.dataset.tool==='readiness'){
   const box=document.getElementById('readiness-result'),title=document.getElementById('route-title'),desc=document.getElementById('route-desc'),list=document.getElementById('route-gaps'),cta=document.getElementById('route-cta');
   const labels=Object.fromEntries(A.gates.map(k=>[k,form.elements[k].dataset.label]));
   function stale(){box.hidden=true;announce(t('Ответы изменены. Нажмите «Оценить следующий шаг».','Answers changed. Select “Review next step”.'));}
   form.addEventListener('change',stale);form.addEventListener('reset',()=>setTimeout(()=>{box.hidden=true;announce('');},0));
   form.addEventListener('submit',e=>{
     e.preventDefault();
     const res=A.readiness(form.elements.stage.value,Object.fromEntries(A.gates.map(k=>[k,form.elements[k].value])));
     if(!res){announce(t('Ответьте на все вопросы.','Answer every question.'));return;}
     const outputs={
       learn:[t('Сначала обучение с инструктором','Start with instructor-led training'),t('Запланируйте теорию и очную практику. Не берите на себя командование без оценки навыков инструктором.','Plan theory and supervised practical training. Do not take command without in-person instructor assessment.'),'https://sail-club.ru/',t('Программы SailClub','SailClub training')],
       practice:[t('Дополнительная практика и проверка','More supervised practice and verification'),t('Есть пробелы или неопределённость. Обсудите их с инструктором; при необходимости практикуйтесь с ним на борту. Не рассматривайте самостоятельное управление как подтверждённое.','There are gaps or uncertainty. Discuss them with an instructor; practise with the instructor aboard if needed. Independent skippering is not confirmed.'),'academy/'+t('flotilla.html','graduates.html'),t('Варианты практики выпускников','Graduate practice options')],
       review:[t('Можно изучать варианты, но допуск не подтверждён','You may explore options; approval is not established'),t('Вы сообщили, что все пункты учтены. Перед любым самостоятельным чартером получите независимую оценку инструктора и письменное согласие оператора для конкретной яхты, района и дат, проверьте местные правила и условия.','You reported all points addressed. Before any bareboat charter obtain independent instructor review and written operator consent for the exact boat, area and dates; verify local rules and conditions.'),'https://getsail.app/search',t('Посмотреть каталог GetSail','Browse GetSail options')]
     };
     const out=outputs[res.route];
     title.textContent=out[0];desc.textContent=out[1];cta.href=out[2];cta.textContent=out[3];
     list.replaceChildren();for(const k of res.gaps){const li=document.createElement('li');li.textContent=labels[k];list.append(li);}
     list.hidden=!res.gaps.length;box.hidden=false;
     announce(t('Результат показан ниже. Это не сертификат и не допуск.','See the result below. This is not a certificate or approval.'));
     title.focus();
   });
 }
 if(root.dataset.tool==='logbook'){
   const key='sailclub-logbook-v1';let entries=[],editing=null,storeOK=true;
   const roleLabel={crew:t('Экипаж','Crew'),helm:t('Рулевой','Helm'),skipper:t('Шкипер','Skipper'),instructor:t('Инструктор','Instructor'),other:t('Другое','Other')};
   const tbody=document.getElementById('entries'),submit=form.querySelector('button[type="submit"]'),cancel=document.getElementById('cancel-edit');
   try {const test=key+'-test';localStorage.setItem(test,'1');localStorage.removeItem(test);
     const found=localStorage.getItem(key);if(found){const parsed=A.importLog(found);if(parsed)entries=parsed;else{storeOK=false;announce(t('Локальные данные повреждены. Экспортируйте новые записи вручную.','Stored data is invalid. Export any new entries manually.'));}}
   } catch {storeOK=false;}
   function storeMessage(){set('storage-state',storeOK?t('Записи в этом браузере; экспортируйте резервную копию.','Stored in this browser; export backups.'):t('Хранилище недоступно. Записи только в памяти этой страницы — экспортируйте JSON перед уходом.','Browser storage is unavailable. Entries stay in this page only — export JSON before leaving.'));}
   function save(){try{if(storeOK)localStorage.setItem(key,JSON.stringify({version:1,entries}));}catch{storeOK=false;}storeMessage();}
   function render(){
     tbody.replaceChildren();entries.forEach((ent,index)=>{
       const tr=document.createElement('tr');
       for(const v of [ent.date,ent.departure+' → '+ent.arrival,roleLabel[ent.role],ent.nm,ent.hours,ent.night]){const td=document.createElement('td');td.textContent=v;tr.append(td);}
       const td=document.createElement('td'), edit=document.createElement('button'),del=document.createElement('button');
       edit.type=del.type='button';edit.className=del.className='compact';edit.textContent=t('Править','Edit');del.textContent=t('Удалить','Delete');
       edit.addEventListener('click',()=>{editing=index;for(const k of Object.keys(ent))form.elements[k].value=ent[k];submit.textContent=t('Сохранить изменения','Save changes');cancel.hidden=false;form.elements.date.focus();});
       del.addEventListener('click',()=>{if(!confirm(t('Удалить эту запись из журнала?','Delete this entry?')))return;entries.splice(index,1);clearEdit();save();render();announce(t('Запись удалена.','Entry deleted.'));});
       td.append(edit,del);tr.append(td);tbody.append(tr);
     });
     const totals=A.summary(entries);for(const k of ['entries','nm','hours','night'])set('log-'+k,new Intl.NumberFormat(ru?'ru-RU':'en-GB',{maximumFractionDigits:2}).format(totals[k]));
     set('empty-log',entries.length?'':t('Пока нет записей.','No entries yet.'));
   }
   function clearEdit(){editing=null;form.reset();submit.textContent=t('Добавить запись','Add entry');cancel.hidden=true;}
   function current(){
     return A.cleanEntry({date:form.elements.date.value,departure:form.elements.departure.value,arrival:form.elements.arrival.value,
       vessel:form.elements.vessel.value,role:form.elements.role.value,nm:form.elements.nm.valueAsNumber,hours:form.elements.hours.valueAsNumber,
       night:form.elements.night.valueAsNumber,notes:form.elements.notes.value,verified:form.elements.verified.value});
   }
   form.addEventListener('submit',e=>{e.preventDefault();const record=current();if(!record){announce(t('Проверьте дату, часы и поля маршрута; ночные часы не могут превышать общие.','Check the date, hours and route; night hours cannot exceed total hours.'));return;}
     if(editing===null&&entries.length>=A.maxEntries){announce(t('Лимит 1000 записей. Сначала сделайте резервную копию.','Limit of 1,000 entries. Make a backup first.'));return;}
     if(editing===null)entries.push(record);else entries[editing]=record;clearEdit();save();render();announce(t('Запись сохранена.','Entry saved.'));});
   cancel.addEventListener('click',()=>{clearEdit();announce(t('Редактирование отменено.','Edit cancelled.'));});
   function download(filename,text,type){const blob=new Blob([text],{type});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
   document.getElementById('export-json').addEventListener('click',()=>download('sailclub-logbook.json',JSON.stringify({version:1,entries},null,2),'application/json'));
   document.getElementById('export-csv').addEventListener('click',()=>download('sailclub-logbook.csv',A.csv(entries),'text/csv;charset=utf-8'));
   const file=document.getElementById('import-json');
   file.addEventListener('change',async()=>{const f=file.files[0];file.value='';if(!f)return;if(f.size>2e6){announce(t('Файл слишком большой (максимум 2 МБ).','File is too large (2 MB maximum).'));return;}
     try{const imported=A.importLog(await f.text());if(!imported){announce(t('Формат JSON недействителен. Журнал не изменён.','Invalid JSON format. Existing records unchanged.'));return;}
       if(!confirm(t('Заменить журнал записями из резервной копии? Сначала экспортируйте текущие данные при необходимости.','Replace the logbook with this backup? Export your existing data first if needed.')))return;
       entries=imported;clearEdit();save();render();announce(t('Резервная копия загружена.','Backup imported.'));
     }catch{announce(t('Не удалось прочитать файл.','Could not read the file.'));}});
   document.getElementById('clear-log').addEventListener('click',()=>{if(!confirm(t('Удалить все записи этого журнала? Сначала сделайте резервную копию.','Delete all entries in this logbook? Back up first.')))return;entries=[];clearEdit();save();render();announce(t('Журнал очищен.','Logbook cleared.'));});
   storeMessage();render();
 }
})();
