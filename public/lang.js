/* GabYer i18n: RU is the source text in HTML; EN/KZ are applied by replacing text nodes
   and a few attributes before the page scripts run. Missing strings fall back to RU. */
(()=>{
const D={
// ---- common / nav
"Главная":["Home","Басты бет"],
"Проекты":["Projects","Жобалар"],
"Обо мне":["About","Мен туралы"],
"Резюме":["CV","Түйіндеме"],
"Путь":["Path","Жол"],
"Навыки":["Skills","Дағдылар"],
"Наверх":["Back to top","Жоғары"],
"Ермекбаев Габдулла":["Yermekbayev Gabdulla","Ермекбаев Габдулла"],
"Сапаргалиевич":["Sapargaliyevich","Сапарғалиұлы"],
"Ермекбаев":["Yermekbayev","Ермекбаев"],
"Габдулла":["Gabdulla","Габдулла"],
"Ермекбаев.":["Yermekbayev.","Ермекбаев."],
"Габдулла Ермекбаев":["Gabdulla Yermekbayev","Габдулла Ермекбаев"],
"М":["M","М"],
// ---- main page
"GabYer — One bit. Infinite possibilities.":["GabYer — One bit. Infinite possibilities.","GabYer — Бір бит. Шексіз мүмкіндік."],
"GabYer — персональная технологическая платформа Габдуллы Ермекбаева. Data, Software, Labs.":["GabYer is the personal technology platform of Gabdulla Yermekbayev. Data, Software, Labs.","GabYer — Габдулла Ермекбаевтың жеке технологиялық платформасы. Data, Software, Labs."],
"GabYer — Ермекбаев Габдулла Сапаргалиевич":["GabYer — Gabdulla Yermekbayev","GabYer — Ермекбаев Габдулла Сапарғалиұлы"],
"GabYer BIT: GY и синий пиксель":["GabYer BIT: GY and a blue pixel","GabYer BIT: GY және көк пиксель"],
"Создаю технологии, превращаю данные в знания, а идеи — в работающие системы.":["I build technology, turning data into knowledge and ideas into working systems.","Технология жасаймын: деректерді білімге, идеяларды жұмыс істейтін жүйеге айналдырамын."],
"Мои проекты":["My projects","Менің жобаларым"],
"От идеи к системе.":["From idea to system.","Идеядан жүйеге."],
"CRM для бизнеса по чистке ковров: договоры, цех по этапам, мобильный водитель, оплаты и WhatsApp в одной системе. Работает у реальных клиентов.":["CRM for carpet-cleaning businesses: contracts, staged workshop, mobile driver app, payments and WhatsApp in one system. Used by real customers.","Кілем жуу бизнесіне арналған CRM: келісімшарттар, цех кезеңдері, жүргізушіге арналған мобильді қосымша, төлемдер және WhatsApp бір жүйеде. Нақты клиенттер қолданады."],
"End-to-end платформа данных на homelab, 24/7: Kafka, Airflow, dbt, ClickHouse, Grafana. Более 25 млн сделок Binance и 6 источников API в реальном времени.":["End-to-end data platform on a homelab, 24/7: Kafka, Airflow, dbt, ClickHouse, Grafana. 25M+ Binance trades and 6 real-time API sources.","Homelab-тағы end-to-end деректер платформасы, 24/7: Kafka, Airflow, dbt, ClickHouse, Grafana. Binance-тің 25 млн-нан астам мәмілесі және нақты уақыттағы 6 API көзі."],
"Интеллектуальные агенты":["Intelligent agents","Зияткерлік агенттер"],
"Концепция ИИ-агента для общения с клиентами, оформления заявок и планирования доставки.":["An AI agent concept for talking to customers, taking orders and planning deliveries.","Клиенттермен сөйлесетін, өтінім рәсімдейтін және жеткізуді жоспарлайтын ЖИ-агент тұжырымдамасы."],
"в разработке":["in development","әзірленуде"],
"Не ноль":["Not Zero","Нөл емес"],
"Экспериментальная многопользовательская игра на реакцию и чувство времени.":["An experimental multiplayer game about reaction and sense of timing.","Реакция мен уақыт сезіміне арналған тәжірибелік көп ойыншылы ойын."],
"скоро":["soon","жақында"],
"Инженер баз данных и разработчик программного обеспечения из Казахстана. Более 15 лет опыта в проектировании, миграции и оптимизации систем данных.":["Database engineer and software developer from Kazakhstan. 15+ years designing, migrating and optimizing data systems.","Қазақстандық дерекқор инженері және бағдарламалық жасақтама әзірлеушісі. Деректер жүйелерін жобалау, көшіру және оңтайландыру бойынша 15 жылдан астам тәжірибе."],
"Сегодня исследую новые возможности на пересечении инженерии, искусственного интеллекта и самостоятельной разработки продуктов.":["Today I explore new possibilities where engineering, artificial intelligence and independent product building meet.","Бүгін инженерия, жасанды интеллект және өз өнімдерімді әзірлеу тоғысындағы жаңа мүмкіндіктерді зерттеймін."],
"Всё начинается":["Everything starts","Бәрі кішкентайдан"],
"с малого.":["small.","басталады."],
"Один пиксель — символ начала. Из простых элементов рождаются сложные системы, из данных — знания, из идеи — технология.":["One pixel is a symbol of beginning. Simple elements grow into complex systems, data into knowledge, an idea into technology.","Бір пиксель — бастаудың белгісі. Қарапайым элементтерден күрделі жүйелер, деректерден білім, идеядан технология туады."],
"GabYer / BIT — философия точности, простоты и бесконечных возможностей.":["GabYer / BIT is a philosophy of precision, simplicity and infinite possibilities.","GabYer / BIT — дәлдік, қарапайымдылық және шексіз мүмкіндік философиясы."],
"Создавать.":["Create.","Жасау."],
"Исследовать.":["Explore.","Зерттеу."],
"Развивать.":["Grow.","Дамыту."],
"GabYer — персональная технологическая платформа и пространство для новых проектов.":["GabYer is a personal technology platform and a space for new projects.","GabYer — жеке технологиялық платформа және жаңа жобаларға арналған кеңістік."],
// ---- CV
"Резюме — Габдулла Ермекбаев · GabYer":["CV — Gabdulla Yermekbayev · GabYer","Түйіндеме — Габдулла Ермекбаев · GabYer"],
"Габдулла Ермекбаев — Data Engineer, 17+ лет в данных: нефтегаз, госсектор, банки. PostgreSQL, Oracle, MS SQL Server, Airflow, Kafka, Spark.":["Gabdulla Yermekbayev — Data Engineer, 17+ years in data: oil & gas, public sector, banking. PostgreSQL, Oracle, MS SQL Server, Airflow, Kafka, Spark.","Габдулла Ермекбаев — Data Engineer, деректер саласында 17+ жыл: мұнай-газ, мемлекеттік сектор, банктер. PostgreSQL, Oracle, MS SQL Server, Airflow, Kafka, Spark."],
"17+ лет в данных: банки, государственные реестры, нефтегазодобыча. Проектирую DWH и витрины, строю ETL/ELT на PostgreSQL, Airflow, Kafka и Spark, интегрирую SCADA и производственные системы, довожу отчётность до промышленной эксплуатации.":["17+ years in data: banking, national registries, oil & gas production. I design DWHs and data marts, build ETL/ELT on PostgreSQL, Airflow, Kafka and Spark, integrate SCADA and production systems, and take reporting all the way to production.","Деректер саласында 17+ жыл: банктер, мемлекеттік тізілімдер, мұнай-газ өндіру. DWH мен витриналарды жобалаймын, PostgreSQL, Airflow, Kafka және Spark негізінде ETL/ELT құрамын, SCADA мен өндірістік жүйелерді біріктіремін, есептілікті өнеркәсіптік пайдалануға дейін жеткіземін."],
"лет опыта":["years of experience","жыл тәжірибе"],
"нефтедобывающих компаний":["oil-producing companies","мұнай өндіруші компания"],
"отчётов на компанию":["reports per company","компанияға есеп"],
"записей в ЦБДАН":["records in the national number DB","ЦБДАН-дағы жазба"],
"написать":["email me","жазу"],
"образование":["education","білім"],
"наведи или нажми на точку":["hover or tap a dot","нүктені меңзеңіз немесе басыңыз"],
"+ подробнее":["+ details","+ толығырақ"],
"год":["year","жыл"],
"Инженер-программист":["Software engineer","Инженер-бағдарламашы"],
"КазНТУ им. К. И. Сатпаева, Алматы":["Satbayev Kazakh National Technical University, Almaty","Қ. И. Сәтбаев атындағы ҚазҰТУ, Алматы"],
"Программное и аппаратное обеспечение вычислительной техники и сетей.":["Computer and network software and hardware.","Есептеуіш техника мен желілердің бағдарламалық және аппараттық қамтамасыз етуі."],
"Экономика и финансы":["Economics and finance","Экономика және қаржы"],
"Международная академия бизнеса, Алматы":["International Academy of Business, Almaty","Халықаралық бизнес академиясы, Алматы"],
"Экономическое управление и предпринимательство, финансы.":["Economic management and entrepreneurship, finance.","Экономикалық басқару және кәсіпкерлік, қаржы."],
"сен 2006 — сен 2007":["Sep 2006 — Sep 2007","қыр 2006 — қыр 2007"],
"окт 2007 — фев 2009":["Oct 2007 — Feb 2009","қаз 2007 — ақп 2009"],
"окт 2009 — мар 2014":["Oct 2009 — Mar 2014","қаз 2009 — нау 2014"],
"мар 2014 — фев 2015":["Mar 2014 — Feb 2015","нау 2014 — ақп 2015"],
"фев 2015 — янв 2016":["Feb 2015 — Jan 2016","ақп 2015 — қаң 2016"],
"июл 2018 — мар 2019":["Jul 2018 — Mar 2019","шіл 2018 — нау 2019"],
"мар 2019 — окт 2021":["Mar 2019 — Oct 2021","нау 2019 — қаз 2021"],
"окт 2021 — сен 2025":["Oct 2021 — Sep 2025","қаз 2021 — қыр 2025"],
"окт 2025 — окт 2026":["Oct 2025 — Oct 2026","қаз 2025 — қаз 2026"],
"Дирекция информационных систем, Казахтелеком":["Information Systems Directorate, Kazakhtelecom","Ақпараттық жүйелер дирекциясы, Қазақтелеком"],
"Разработка на Delphi и Oracle 8i/9i, отчёты для внутреннего веб-портала.":["Development in Delphi and Oracle 8i/9i, reports for the internal web portal.","Delphi және Oracle 8i/9i негізінде әзірлеу, ішкі веб-порталға арналған есептер."],
"Ведущий специалист":["Lead specialist","Жетекші маман"],
"Казкоммерцбанк (Qazkom)":["Kazkommertsbank (Qazkom)","Қазкоммерцбанк (Qazkom)"],
"Разработка на Oracle и Delphi, веб-отчётность для внутренних подразделений.":["Development in Oracle and Delphi, web reporting for internal departments.","Oracle және Delphi негізінде әзірлеу, ішкі бөлімшелерге веб-есептілік."],
"Главный специалист":["Chief specialist","Бас маман"],
"АТФБанк, Алматы":["ATFBank, Almaty","АТФБанк, Алматы"],
"Мониторинг и аналитика карточных операций, POS-терминалов и банкоматов.":["Monitoring and analytics of card transactions, POS terminals and ATMs.","Карта операцияларын, POS-терминалдар мен банкоматтарды бақылау және талдау."],
"Автоматизация отчётности по картам; обмен данными между OpenWay и Colvir; выгрузка в ПКБ.":["Automated card reporting; data exchange between OpenWay and Colvir; exports to the credit bureau.","Карталар бойынша есептілікті автоматтандыру; OpenWay мен Colvir арасындағы деректер алмасу; Кредиттік бюроға жүктеу."],
"Разбор диспутных транзакций.":["Disputed transaction investigation.","Даулы транзакцияларды талдау."],
"Главный риск-менеджер":["Chief risk manager","Бас тәуекел-менеджер"],
"Темірбанк, Алматы":["Temirbank, Almaty","Темірбанк, Алматы"],
"Управленческая и регуляторная отчётность по ссудному портфелю для АРРФР и Нацбанка.":["Management and regulatory loan-portfolio reporting for the financial regulator (ARDFM) and the National Bank.","ҚНРДА мен Ұлттық банкке несие портфелі бойынша басқарушылық және реттеушілік есептілік."],
"Мониторинг качества портфеля, оценка кредитных рисков, провизии по МСФО.":["Portfolio quality monitoring, credit risk assessment, IFRS provisions.","Портфель сапасын бақылау, несиелік тәуекелді бағалау, ҚЕХС бойынша провизиялар."],
"Главный специалист, анализ данных и отчётность":["Chief specialist, data analysis and reporting","Бас маман, деректерді талдау және есептілік"],
"Хоум Кредит Банк":["Home Credit Bank","Хоум Кредит Банк"],
"Проект построения хранилища данных; автоматизация управленческой отчётности.":["Data warehouse project; management reporting automation.","Деректер қоймасын құру жобасы; басқарушылық есептілікті автоматтандыру."],
"Сверка данных из разных источников для единой картины финансового блока.":["Reconciling data from multiple sources into one picture for the finance division.","Қаржы блогының біртұтас көрінісі үшін әр көздегі деректерді салыстыру."],
"Главный специалист службы внутреннего аудита":["Chief specialist, internal audit service","Ішкі аудит қызметінің бас маманы"],
"Аппарат акима города Шымкент":["Office of the Akim of Shymkent","Шымкент қаласы әкімінің аппараты"],
"Государственный аудит и финансовый контроль.":["Public audit and financial control.","Мемлекеттік аудит және қаржылық бақылау."],
"Начальник отдела эксплуатации инфраструктуры":["Head of infrastructure operations","Инфрақұрылымды пайдалану бөлімінің басшысы"],
"РГП «Государственная радиочастотная служба», Астана":["State Radio Frequency Service (RSE), Astana","«Мемлекеттік радиожиілік қызметі» РМК, Астана"],
"Руководил отделом из 9 специалистов, эксплуатировал ЦБДАН (100M+ записей, перенос номеров) и национальный реестр IMEI (БДИК).":["Led a team of 9; ran the central subscriber number database (100M+ records, number portability) and the national IMEI registry.","9 маманнан тұратын бөлімді басқардым, ЦБДАН (100M+ жазба, нөмірді көшіру) мен ұлттық IMEI тізілімін (БДИК) пайдаландым."],
"Полный цикл внедрения БДИК в РК, интеграции с eGov и госсистемами.":["Full-cycle rollout of the IMEI registry in Kazakhstan, integrations with eGov and government systems.","ҚР-да БДИК енгізудің толық циклі, eGov пен мемлекеттік жүйелермен интеграция."],
"С нуля построил корпоративное DWH; автоматизация отчётности сократила ручную обработку примерно на 70%.":["Built the corporate DWH from scratch; reporting automation cut manual processing by about 70%.","Корпоративтік DWH-ты нөлден құрдым; есептілікті автоматтандыру қолмен өңдеуді шамамен 70%-ға қысқартты."],
"Ведущий инженер-разработчик / Data Engineer":["Lead software engineer / Data Engineer","Жетекші инженер-әзірлеуші / Data Engineer"],
"Samruk Business Academy (КМГ-Кумколь)":["Samruk Business Academy (KMG-Kumkol)","Samruk Business Academy (ҚМГ-Құмкөл)"],
"Разработка и тиражирование системы «ABAI» для 7 нефтедобывающих компаний: интеграции, справочники, маппинги, витрины, расчёты.":["Built and rolled out the ABAI system for 7 oil-producing companies: integrations, reference data, mappings, data marts, calculations.","7 мұнай өндіруші компанияға «ABAI» жүйесін әзірлеу және тарату: интеграциялар, анықтамалықтар, маппингтер, витриналар, есептеулер."],
"150+ производственных и управленческих отчётов на компанию.":["150+ production and management reports per company.","Әр компанияға 150+ өндірістік және басқарушылық есеп."],
"Расчётная логика МЭР: добыча, закачка, фонд скважин, простои, балансы, прослеживаемость каждого показателя до источника.":["Monthly operations report logic: production, injection, well stock, downtime, balances, every metric traceable to its source.","МЭР есептеу логикасы: өндіру, айдау, ұңғыма қоры, тоқтап тұру, баланстар, әр көрсеткішті көзіне дейін қадағалау."],
"Эксперт / Data Engineer":["Expert / Data Engineer","Сарапшы / Data Engineer"],
"ТОО «КМГ Инжиниринг», Астана":["KMG Engineering LLP, Astana","«ҚМГ Инжиниринг» ЖШС, Астана"],
"Корпоративная платформа производственных данных ММГ и КБМ: Источник → Staging → DWH → Data Mart → BI.":["Corporate production data platform for MMG and KBM: Source → Staging → DWH → Data Mart → BI.","ММГ мен ҚБМ өндірістік деректерінің корпоративтік платформасы: Дереккөз → Staging → DWH → Data Mart → BI."],
"С нуля система «Суточный рапорт»: загрузка из SCADA, резервуарный парк РВС, суточные и накопительные показатели, редактируемые формы с историей правок.":["Daily Report system from scratch: SCADA ingestion, tank farm, daily and cumulative metrics, editable forms with change history.","«Тәуліктік рапорт» жүйесі нөлден: SCADA-дан жүктеу, РВС резервуар паркі, тәуліктік және жинақталған көрсеткіштер, түзету тарихы бар өңделетін формалар."],
"ETL/ELT на PostgreSQL, Airflow, Kafka, Scala/Spark; оптимизация через EXPLAIN ANALYZE и предагрегацию.":["ETL/ELT on PostgreSQL, Airflow, Kafka, Scala/Spark; tuning with EXPLAIN ANALYZE and pre-aggregation.","PostgreSQL, Airflow, Kafka, Scala/Spark негізінде ETL/ELT; EXPLAIN ANALYZE және алдын ала агрегаттау арқылы оңтайландыру."],
"Свои проекты":["Side projects","Жеке жобалар"],
"CRM для бизнеса по чистке ковров: договоры, цех, водители, оплаты, WhatsApp.":["CRM for carpet-cleaning businesses: contracts, workshop, drivers, payments, WhatsApp.","Кілем жуу бизнесіне арналған CRM: келісімшарттар, цех, жүргізушілер, төлемдер, WhatsApp."],
"Kafka → Airflow + dbt → ClickHouse → Grafana на homelab, 25M+ сделок Binance.":["Kafka → Airflow + dbt → ClickHouse → Grafana on a homelab, 25M+ Binance trades.","Homelab-та Kafka → Airflow + dbt → ClickHouse → Grafana, Binance-тің 25M+ мәмілесі."],
"Базы данных":["Databases","Дерекқорлар"],
"Разработка / Ops":["Development / Ops","Әзірлеу / Ops"],
"Языки":["Languages","Тілдер"],
"Казахский — родной":["Kazakh — native","Қазақ тілі — ана тілі"],
"Русский — C2":["Russian — C2","Орыс тілі — C2"],
"English — B1":["English — B1","Ағылшын тілі — B1"],
"Ctrl+Enter или Run. Таблицы слева, готовые запросы в Examples.":["Ctrl+Enter or Run. Tables on the left, ready-made queries in Examples.","Ctrl+Enter немесе Run. Кестелер сол жақта, дайын сұраулар Examples ішінде."],
"Карьера по годам":["Career by year","Жылдар бойынша мансап"],"Где был PostgreSQL":["Where PostgreSQL was used","PostgreSQL қай жерде болды"],"Текущая работа":["Current job","Қазіргі жұмыс"],"Образование":["Education","Білім"],"Навыки: базы данных":["Skills: databases","Дағдылар: дерекқорлар"],"Свои проекты.":["Side projects.","Жеке жобалар."],"Коротко в цифрах":["In numbers","Қысқаша сандармен"],"Список таблиц":["List tables","Кестелер тізімі"],"План запроса":["Query plan","Сұрау жоспары"],"Попробуй удалить опыт":["Try to delete experience","Тәжірибені өшіріп көр"],"Связаться":["Contact","Байланысу"],
"cv.sql — Габдулла Ермекбаев · GabYer":["cv.sql — Gabdulla Yermekbayev · GabYer","cv.sql — Габдулла Ермекбаев · GabYer"],
"cv.sql — gabyer@cv [localhost:5432] — Ермекбаев Габдулла":["cv.sql — gabyer@cv [localhost:5432] — Yermekbayev Gabdulla","cv.sql — gabyer@cv [localhost:5432] — Ермекбаев Габдулла"],
"Резюме Габдуллы Ермекбаева в виде SQL-клиента: дерево объектов, редактор запросов и таблицы с опытом.":["Gabdulla Yermekbayev's CV as a SQL client: object tree, query editor and tables with experience.","Габдулла Ермекбаевтың түйіндемесі SQL-клиент түрінде: объектілер ағашы, сұрау редакторы және тәжірибе кестелері."],
"Открыть резюме как SQL-клиент":["Open the CV as a SQL client","Түйіндемені SQL-клиент ретінде ашу"],
"Темы по мотивам этих клиентов, не официальные продукты.":["Themes inspired by these clients, not official products.","Бұл клиенттердің желісімен жасалған тақырыптар, ресми өнімдер емес."],
"Скачать резюме · PDF":["Download CV · PDF","Түйіндемені жүктеу · PDF"],"✉ Написать":["✉ Email me","✉ Жазу"],"Резюме →":["CV →","Түйіндеме →"],"Контакты":["Contacts","Байланыс"],
// station labels / short names
"КазНТУ":["KazNTU","ҚазҰТУ"],"университет":["university","университет"],
"МАБ":["IAB","ХБА"],"второе высшее":["second degree","екінші жоғары білім"],
"Казахтелеком":["Kazakhtelecom","Қазақтелеком"],"первая работа":["first job","алғашқы жұмыс"],
"Казком":["Kazkom","Қазком"],"банки":["banking","банктер"],
"АТФБанк":["ATFBank","АТФБанк"],"Темірбанк":["Temirbank","Темірбанк"],"риски":["risk","тәуекелдер"],
"Хоум Кредит":["Home Credit","Хоум Кредит"],"данные":["data","деректер"],
"Акимат Шымкента":["Shymkent Akimat","Шымкент әкімдігі"],"госсектор":["public sector","мемлекеттік сектор"],
"ГРС · ЦБДАН/БДИК":["SRFS · number DB / IMEI","МРЖҚ · ЦБДАН/БДИК"],"госреестры":["national registries","мемлекеттік тізілімдер"],
"КМГ-Кумколь · ABAI":["KMG-Kumkol · ABAI","ҚМГ-Құмкөл · ABAI"],"нефтегаз":["oil & gas","мұнай-газ"],
"КМГ Инжиниринг":["KMG Engineering","ҚМГ Инжиниринг"],"сейчас":["now","қазір"]
};
const LS=['ru','kz','en'];let q=null;try{q=new URLSearchParams(location.search).get('lang')}catch(e){}
let l=LS.includes(q)?q:null;try{if(l)localStorage.setItem('lang',l);else l=localStorage.getItem('lang')}catch(e){}
if(!LS.includes(l)){const n=(navigator.language||'ru').toLowerCase();l=n.startsWith('kk')?'kz':/^(ru|uk|be)/.test(n)?'ru':'en'}
const ix=l==='en'?0:1,T=s=>{if(l==='ru')return s;const e=D[s.trim()];return e?s.replace(s.trim(),()=>e[ix]):s};
window.LANG=l;window.__t=T;document.documentElement.lang=l==='kz'?'kk':l;
if(l!=='ru'){
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const miss=new Set();
  while(n=w.nextNode()){if(n.parentElement.closest('script,style'))continue;const v=n.nodeValue;if(v.trim()){const t=T(v);if(!D[v.trim()]&&/[А-Яа-яЁё]/.test(v))miss.add(v.trim());n.nodeValue=t}}
  document.querySelectorAll('[aria-label],[alt],[title],[data-s],[data-label]').forEach(e=>{for(const a of['aria-label','alt','title','data-s','data-label']){const v=e.getAttribute(a);if(v)e.setAttribute(a,T(v))}});
  document.title=T(document.title);
  document.querySelectorAll('meta[name=description],meta[property^="og:"]').forEach(m=>m.content&&(m.content=T(m.content)));
  if(miss.size)console.debug('[i18n] untranslated:',[...miss]);
}
// switcher
const nav=document.querySelector('header nav');if(nav){const s=document.createElement('span');s.className='lng';s.setAttribute('role','group');s.setAttribute('aria-label','Language');
  s.innerHTML=LS.map(x=>`<a href="?lang=${x}" data-l="${x}"${x===l?' aria-current="true"':''}>${x.toUpperCase()}</a>`).join('');
  s.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();try{localStorage.setItem('lang',a.dataset.l)}catch(_){}
    try{sessionStorage.setItem('gy-scroll',String(scrollY))}catch(_){}const u=new URL(location.href);u.searchParams.set('lang',a.dataset.l);u.hash='';location.href=u.toString()});
  nav.append(s)}
// keep ?lang when moving between our own pages
if(l!=='ru')document.querySelectorAll('a[href^="/"]').forEach(a=>{const u=new URL(a.href,location.href);u.searchParams.set('lang',l);a.href=u.pathname+u.search+u.hash});
// restore scroll position after a language switch
try{const s=sessionStorage.getItem('gy-scroll');if(s!==null){sessionStorage.removeItem('gy-scroll');if('scrollRestoration'in history)history.scrollRestoration='manual';const y=+s,go=()=>scrollTo({top:y,behavior:'instant'});go();addEventListener('load',()=>{go();setTimeout(go,60)})}}catch(_){}
document.documentElement.classList.remove('i18n-wait');
})();
