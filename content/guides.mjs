export const reviewed = '2026-12-26';
export const sources = {
 IYT:'https://www.iytworld.com/courses/international-bareboat-skipper/',
 RYA:'https://www.rya.org.uk/course-finder/day-skipper-practical-sailing/',
 ISSA:'https://issa.global/courses/sail/inshore-skipper'
};
// Each row contains an editorial question and two independent language versions.
export const guides=[];
function add(slug,brand,ru,en){
 for(const [lang,rows] of Object.entries({ru,en})){
 const [title,answer,...body]=rows.trim().split('\n');
 guides.push({slug,brand,lang,title,answer,sections:body.map(row=>row.split('|')),reviewed, references:slug==='iyt-rya-issa'?sources:{}});
 }
}
add('iyt-rya-issa','SailClub',`
IYT vs RYA vs ISSA — что выбрать?
Начните с двух вопросов. Какой документ примут на конкретной яхте и сколько практики вам недостаёт? Сравним три парусные программы. Их требования относятся к разным этапам обучения.
IYT · International Bareboat Skipper|В рекомендациях IYT указаны подтверждённые 200 морских миль и 10 дней к концу курса. Уточните, как зачтут ваш опыт, подготовку International Crew или её эквивалент и сертификат VHF. IYT прямо исключает ISSA VHF для этой программы. Это замечание касается радиосвязи.
RYA · Day Skipper Practical Sailing|До практики нужны базовые навыки, 5 дней, 100 миль и 4 ночных часа на парусной яхте, знания навигации и теории на уровне Day Skipper Shorebased. Цель курса — дневные выходы в знакомой акватории. Один курс теории практику не заменяет.
ISSA · Inshore Skipper|Для входа ISSA указывает минимум один парусный поход. В описании программы есть дневное и ночное управление в прибрежных водах. Спросите, сколько ночной практики получит лично каждый курсант и как проходит оценка.
Пример выбора|В журнале 6 дней, 120 миль, ночных часов нет. Для RYA планируйте ночной опыт до курса. Для IYT до ориентира остаётся 4 дня и 80 миль, если школа зачтёт всё записанное. Для ISSA уточните, что считается походом. Это сравнение опыта, а не решение о допуске.
До предоплаты|Отправьте базе точное название сертификата, тип судна, район и резюме шкипера. Сверьте местные требования и получите письменное подтверждение от оператора. Программы не равнозначны автоматически. Уточните возрастные ограничения и актуальные условия у школы.
`,`
IYT vs RYA vs ISSA — which sailing course should I choose?
Start with the exact certificate your charter base will accept and the experience you still need. These three sail programmes describe experience at different points in training.
IYT · International Bareboat Skipper|IYT lists documented totals of 200 nautical miles and 10 days by course completion in its recommendations. Ask how the school credits earlier passages, International Crew or equivalent training and your VHF certificate. IYT specifically excludes ISSA VHF for this course. That restriction concerns radio credentials.
RYA · Day Skipper Practical Sailing|Before starting, allow for basic sailing ability, 5 days, 100 miles and 4 night hours aboard a sailing yacht plus navigation and theory at Day Skipper Shorebased level. The practical course targets day trips in familiar waters. Theory alone does not demonstrate practical completion.
ISSA · Inshore Skipper|ISSA lists at least one sailing cruise before training. Its coastal syllabus includes day and night skippering. Ask how much time each student actually gets at the helm after dark and how individual skills are assessed.
Worked example|Your log shows 6 days, 120 miles and no night hours. Plan night experience before RYA practical training. For IYT the gap is 4 days and 80 miles if all entries count. For ISSA ask whether your trip counts as a cruise. This compares experience only.
Before paying|Send the base your exact credential name, boat type, cruising area and skipper CV. Check local requirements and get written confirmation from the operator. Do not assume equivalence. Confirm minimum age and current conditions with the school.
`);
add('charter-budget','GetSail',`
Сколько стоит неделя на катамаране в Турции на 8 человек?
В учебном примере на июнь расходы составят 4 800 € на экипаж, или 600 € с человека. Цифры придуманы для расчёта. Чтобы получить бюджет на ваши даты, замените их суммами из предложения базы.
Из чего сложилась сумма|За 7 ночей аренда стоит 3 600 €, обязательный пакет 300 €, топливо и стоянки 420 €, продукты 480 €. Услуги шкипера не включены в пример. Авиабилеты и трансферы считайте отдельно.
Сколько денег подготовить|Если база блокирует ещё 2 000 € депозита, общая потребность в средствах при одновременной оплате достигает 6 800 €. Из неё 2 000 € должны оставаться доступными на подходящей карте. Возврат зависит от условий и состояния яхты.
Если один участник отменит поездку|При тех же расходах 4 800 € делятся на семерых. Получится примерно 685,71 € на человека. Пересчитайте продукты и проверьте, остались ли расходы на отмену. В калькуляторе меняйте число плательщиков, а не число коек.
`,`
How much is a week on a catamaran in Turkey for eight?
Our fictional June example costs €4,800 for eight people, or €600 each. Replace every input with a written quote for your dates. These are teaching figures, not observed market prices.
Seven nights|The boat costs €3,600, mandatory extras €300, fuel and berths €420, and groceries €480. No paid skipper is included in this example. Add flights and transfers separately.
Cash and credit|With another €2,000 held as a refundable deposit, simultaneous payments and holds could require €6,800 of capacity. Check the card type and limit. Release of the hold depends on the contract and return condition.
One cancellation|If expenses stay fixed, dividing €4,800 among seven gives approximately €685.71 each. Revisit food and cancellation costs. Enter the number of people sharing costs, even if the yacht has more berths.
`);
add('compare-quotes','GetSail',`
Как сравнить два предложения по аренде яхты?
Приведите оба предложения к одному периоду, валюте, составу экипажа и набору услуг. Сравните итоговые расходы и отдельно сумму блокировки. Меньшая ставка аренды может оказаться дороже.
Предложение A|Условная ставка 3 200 €, обязательный пакет 550 €, бельё для восьмерых по 20 €. Всего 3 910 €. Депозит 2 000 € укажите в отдельной колонке.
Предложение B|Ставка 3 450 €, пакет 300 €, бельё входит. Всего 3 750 €, депозит 3 000 €. Экономия 160 € при дополнительной блокировке 1 000 €. Остальные расходы в этом примере одинаковы.
Что запросить у базы|Попросите итог после скидок, перечень обязательных платежей на месте, налоги, время выдачи и возврата, условия отмены и срок действия цены. Уточните единицы каждой доплаты — разово, за сутки или за человека.
`,`
How do I compare two yacht charter quotes?
Match dates, currency, crew size and included services. Rank offers by actual expense and check the deposit separately. The lower headline rate can lose on total cost.
Offer A|In this fictional example the boat costs €3,200. A €550 mandatory pack and linen at €20 for eight bring it to €3,910. Record the €2,000 deposit separately.
Offer B|A €3,450 rate plus a €300 pack with linen included gives €3,750. Deposit €3,000. You save €160 but need €1,000 more card capacity. Other costs are equal here.
Request a comparable quote|Ask for the discounted rate, local mandatory fees, taxes, handover times, cancellation terms and quote expiry. Mark every extra as per booking, per day or per person before multiplying.
`);
add('first-course','SailClub',`
Как выбрать яхтенную школу для обучения с нуля?
Попросите пример расписания и критерии оценки каждого курсанта. Для первой самостоятельной аренды важно понимать, какие задачи вы выполните сами и какую практику придётся добрать.
Почему курс длится неделю|По опыту SailClub, школы часто арендуют яхту на неделю и подстраивают под этот срок практику. SailClub проводит обучение на собственной яхте и сохраняет недельный формат, чтобы студенту было проще выделить время на курс. Уточните заранее, что нужно пройти до посадки и какие требования остаются для получения выбранного сертификата.
Время у штурвала|На пять учеников запланировано 10 часов манёвров. При равном распределении каждый получит около двух часов управления. Спросите, как инструктор учитывает повторные попытки, смену ролей и дни без выхода.
Что входит в стоимость|Сведите в один список теорию, проживание, питание, экзамен, оформление документов, радиокурс, пересдачу и обязательные платежи на борту. Отметьте, на каком языке идут практика и экзамен.
Письмо школе|Я начинаю с нуля. Хочу через год арендовать парусную яхту с друзьями. Пришлите, пожалуйста, последовательность курсов, требования к опыту, образец журнала практики и полную стоимость до получения документа. Как вы организуете дополнительную практику?
`,`
How should a beginner choose a sailing school?
Ask for a sample timetable and the assessment criteria for each student. Work backwards from your first independent charter to identify tasks you will perform yourself and practice you may still need.
Why one week?|According to SailClub, schools often plan practical training around a weekly charter. SailClub teaches on its own yacht and keeps the one-week format so students can plan time away. Ask what to complete before boarding and what else your chosen certificate requires.
Time at the helm|Ten hours of manoeuvring shared equally by five students gives about two hours of control each. Ask about repeat attempts, rotating roles and weather cancellations.
What tuition includes|List theory, accommodation, meals, assessment, certificate fees, radio training, resits and mandatory onboard costs. Confirm the teaching and assessment languages separately.
Message to a school|I am starting from scratch and hope to charter a sailing yacht with friends next year. Could you outline the course sequence, experience requirements, a sample logbook and the full cost through certification? How can I arrange extra practice?
`);
add('deposit','GetSail',`
Депозит и невозвратный сбор за снижение ответственности — в чём разница?
Возвратный депозит влияет на доступный лимит средств. Невозвратный сбор увеличивает стоимость поездки. Уменьшение депозита само по себе ничего не говорит о перечне исключений.
Пример двух вариантов|База предлагает блокировку 2 500 € либо сбор 260 € и блокировку 500 €. Во втором варианте вы освобождаете 2 000 € лимита за 260 €. При восьми плательщиках сбор составит 32,50 € с каждого.
Проверьте условия|Уточните исключения, остаточную ответственность по каждому случаю, процедуру заявления ущерба, принимаемые карты, имя держателя и дату снятия блока. При отдельном полисе спросите, нужно ли сначала оплатить ущерб самим.
Запрос оператору|Пришлите оба варианта с полным текстом условий. Как документируются повреждения при передаче и возврате? Что происходит при задержке осмотра и какой документ получит экипаж после приёмки?
`,`
Refundable deposit or damage waiver — how do they differ?
A refundable hold affects available funds. A non-refundable waiver fee raises trip expenses. A smaller hold alone tells you little about exclusions.
Two illustrative options|Choose a €2,500 hold or a €260 fee plus a €500 hold. The second frees €2,000 of capacity at a cost of €260. Split eight ways, the fee is €32.50 each.
Terms to check|Confirm exclusions, residual liability per incident, reporting steps, accepted cards, named cardholder and release timing. For a separate policy ask whether you pay first and claim reimbursement later.
Ask the operator|Please send full terms for both options. How do you document pre-existing damage and check-out findings? What happens if inspection is delayed, and what written record will we receive?
`);
add('skipper-cv','SailClub',`
Как составить резюме шкипера для первого чартера?
Укажите свою роль, тип и размер лодки, район, даты и подтверждённый опыт. Разделите учебные выходы, работу в экипаже и самостоятельное управление.
Пример записи|Май, 7 дней на борту, 115 морских миль, парусная однокорпусная яхта 39 футов, учебная практика. Выполнял манёвры под наблюдением инструктора. Самостоятельных чартеров пока нет. Все данные примера условны.
Если планируете катамаран|Выделите опыт на двух корпусах отдельной строкой. Если он отсутствует, спросите базу о тренировке с инструктором и согласовании кандидата до оплаты.
Что отправить|Приложите список квалификаций с датами действия и выписку из журнала. Передавайте персональные документы только через согласованный закрытый канал. Не размещайте их в публичном репозитории.
`,`
How do I write a skipper CV for a first bareboat charter?
Record role, boat type and size, area, dates and documented experience. Separate training, crew duties and independent command.
Illustrative log entry|May, seven days aboard, 115 nautical miles, 39-foot sailing monohull, trainee. Practised manoeuvres under instructor supervision. No independent charters yet. Replace this fictional entry with your own log.
Moving to a catamaran|Show multihull experience separately. If you have none, ask about supervised practice and operator approval before paying.
What to send|List credentials with expiry dates and a log extract. Send personal documents through an agreed private channel only. Keep them out of public repositories.
`);
add('with-skipper','GetSail',`
Как выбрать яхту на восемь гостей со шкипером?
Проверьте размещение девяти человек на конкретной планировке. Четыре двухместные каюты дают восемь мест. Согласуйте со шкипером и базой, где он будет спать, и уточните допустимое число людей на борту.
Планировка|Попросите схему именно предлагаемой лодки. Уточните доступ к санузлу, пригодность отдельной носовой каюты и возможность пользоваться салоном без ежедневной перестановки.
Гонорар и питание|Если в условном предложении указано 200 € за день, семь оплачиваемых дней добавят 1 400 €, или 175 € с каждого из восьми гостей. Уточните количество оплачиваемых дней, питание и дорогу шкипера.
Текст запроса|Нас восемь гостей и нужен шкипер. Просим подтвердить спальные места, разрешённую вместимость, язык общения, итоговую стоимость услуг и кто отвечает за депозит.
`,`
Which yacht fits eight guests plus a skipper?
Verify sleeping arrangements for nine on the specific layout. Four double cabins provide eight berths. Agree on the skipper’s berth with both skipper and base, then confirm permitted capacity.
Layout|Request the actual boat plan. Check access to heads, suitability of any forepeak berth and whether the saloon must convert to a bed each evening.
Skipper costs|At a fictional €200 per paid day, seven days add €1,400 or €175 per paying guest. Confirm billable days, meals and travel costs.
Message to the base|We have eight guests and need a skipper. Please confirm berths, permitted capacity, working language, total skipper fees and responsibility for the deposit.
`);
add('logbook','SailClub',`
Как вести журнал практики перед курсом шкипера?
Заполняйте журнал после каждого перехода. Оставляйте отдельные поля для миль, времени в море, ночных часов и своей роли. Школа сможет проверить, какие записи подходят для выбранной программы.
Образец строки|Дата, порт выхода и прибытия, лодка, роль, 24 морские мили, 5 часов в море, из них 1 ночной час, упражнения, подпись инструктора. Цифры приведены для примера.
Частая ошибка|Семь ночей проживания на яхте не позволяют автоматически записать семь дней практики или ночные часы в море. Заранее узнайте, как школа считает дни и какую форму подтверждения принимает.
Перед сменой школы|Сохраните исходные записи и попросите принимающего инструктора отметить зачтённые переходы и оставшийся объём практики. Не пересчитывайте дни в мили по условному коэффициенту.
`,`
What should I put in a sailing logbook before skipper training?
Log each passage separately. Keep distance, time at sea, night hours and your role in separate fields so a school can check credit against its programme.
Sample entry|Date, ports of departure and arrival, yacht, role, 24 nautical miles, five hours at sea including one at night, exercises and instructor sign-off. Numbers are illustrative.
Common mistake|Sleeping aboard for seven nights does not automatically document seven qualifying days or night hours under way. Ask how the school counts days and what evidence it accepts.
Changing schools|Keep original entries and ask the receiving instructor to mark credited passages and remaining practice. Avoid converting days into miles using an assumed rate.
`);
add('handover','GetSail',`
Как зафиксировать состояние яхты при приёмке?
Попросите представителя базы пройти с вами по инвентарной ведомости. Свяжите каждое замечание с фотографией и номером пункта. Ниже — порядок документирования, который дополняет обязательный инструктаж базы.
До подписания|Сверьте название яхты, комплектность, показания приборов учёта и уже отмеченные дефекты. Запишите, что база исправит до выхода и когда. Нерешённые вопросы исправности обсудите с ответственным специалистом до выхода.
Пример записи|Пункт 14, правый борт у кормы, царапина над ватерлинией, фото 014 и 015. Попросите представителя базы подтвердить запись и сохраните копию подписанной ведомости.
При возврате|Повторите фотографии с тех же ракурсов, запросите итоговый акт и информацию о снятии блокировки. При разногласиях сохраните документы и уточните порядок рассмотрения претензии.
`,`
How do I document a yacht at charter handover?
Walk through the inventory with the base representative. Match each observation to a numbered item and image. This record supplements the operator’s required briefing.
Before signing|Check the vessel name, inventory, meter readings and existing defects. Record repairs promised before departure and their timing. Resolve any questions of seaworthiness with a qualified person before leaving.
Example entry|Item 14, starboard aft, scratch above the waterline, photos 014 and 015. Ask the representative to acknowledge the entry and keep a copy of the signed inventory.
On return|Repeat photos from the same angles. Ask for the final inspection record and hold release details. Keep evidence and request the dispute procedure if findings differ.
`);
add('practice','SailClub',`
Как выбрать практику после получения сертификата?
Начните с задачи, которую собираетесь выполнять самостоятельно. Попросите инструктора оценить ваш исходный уровень и предложить занятия на сопоставимой яхте.
Флотилии для выпускников SailClub|После недельного курса на собственной яхте школы выпускники могут присоединиться к флотилиям SailClub. Инструктор идёт рядом на другой яхте, постоянно остаётся на связи по рации, контролирует швартовки и подсказывает, если замечает ошибку. До выхода договоритесь, какие манёвры вы будете выполнять самостоятельно.
Пример цели|После обучения на однокорпусной яхте вы хотите взять катамаран. Уточните модель, число участников, личное время управления и порядок обратной связи. Попросите пример индивидуального отчёта.
Как сравнить занятия|Для каждой школы запишите часы на участника, повторные попытки, план при изменении погоды, язык инструктажа и итоговую стоимость. Отдельно отметьте, можно ли зафиксировать роль и опыт в журнале.
По итогам|Попросите инструктора разделить задачи на выполненные самостоятельно, выполненные с подсказкой и требующие повторения. Согласуйте с базой будущей аренды, достаточно ли такого опыта для выбранной яхты.
`,`
How do I choose additional practice after certification?
Start with the task you want to perform independently. Ask an instructor to assess your starting point and arrange practice on a comparable boat.
SailClub graduate flotillas|After a one-week course aboard the yacht owned by SailClub, graduates can join school flotillas to practise under instructor supervision. The instructor sails alongside on a separate yacht, stays in radio contact, monitors docking and gives feedback over the radio when a correction is needed. Agree on the manoeuvres you will lead before departure.
Example goal|You trained on a monohull and want to charter a catamaran. Ask about the model, group size, individual helm time and feedback. Request a sample individual assessment.
Compare sessions|Record hours per student, repeat attempts, weather contingencies, teaching language and total price. Check whether your role and practice can be documented in your log.
Afterwards|Ask the instructor to separate independent tasks from prompted tasks and those requiring more work. Confirm with your future charter base whether the experience is sufficient for the selected boat.
`);
