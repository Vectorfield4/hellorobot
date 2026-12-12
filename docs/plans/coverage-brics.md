# Покрытие БРИКС: чеклист и план по робототехнике

Regional editorial rule: verify the date on the publisher page, use Google News only for discovery, cite a primary source or independent confirmation, and deduplicate against the local `articles/` archive only. Unsupported items stay in observation; do not lower editorial standards to fill a country. WooCommerce, order checks, and reader/buyer interviews are out of scope.

Publication-run window: recompute one calendar month before the current date through the current date inclusive in Europe/Moscow. Older dated run notes retain the window used for those runs.

Обновлено: **2026-12-06**. Чеклист учитывает девятистрановой прогон, проверку очереди и событийный backlog review. Локальные черновики не опубликованы; архивные числа относятся к дате среза ниже.
Источники правды: `scripts/sources.json`, `articles/`, `docs/article-sources.md`.

## 1. Состав БРИКС в 2026 году

Официальная страница председательства Индии (`brics2026.gov.in`) перечисляет **11 полноправных членов**:

| Код | Страна | Регион | Статус в плане |
|---|---|---|---|
| BR | Бразилия | Южная Америка | ❌ нет покрытия |
| RU | Россия | Европа/Азия | ✅ есть |
| IN | Индия | Азия | 🟡 слабо |
| CN | Китай | Азия | ✅ есть |
| ZA | ЮАР | Африка | ❌ нет |
| EG | Египет | Африка | ❌ нет |
| ET | Эфиопия | Африка | ❌ нет |
| IR | Иран | Азия | ❌ нет |
| SA | Саудовская Аравия | Азия | ❌ нет |
| AE | ОАЭ | Азия | ❌ нет |
| ID | Индонезия | Азия | ❌ нет |

Саудовская Аравия указана как член официальным председательством, хотя её статус иногда описывают иначе; в плане считаем её членом.

**10 стран-партнёров** (2025): Беларусь, Боливия, Куба, Казахстан, Малайзия, Нигерия, Таиланд, Уганда, Узбекистан, Вьетнам. Партнёры не голосуют, но дают сюжеты и источники; в этом плане они идут отдельным блоком.

## 2. Базовый срез архива на 2026-11-28

| Страна | Лент в `sources.json` | Статей в архиве* | Статус | Главный пробел |
|---|---:|---:|---|---|
| RU | 4 | 3 | ✅ есть | мало собственных сюжетов |
| CN | 8 | 18 | ✅ есть | нет Индии и Бразилии |
| IN | 0 | 0 | ❌ нет | нет ни ленты, ни статьи |
| BR | 0 | 0 | ❌ нет | нет ни ленты, ни статьи |
| ZA | 0 | 0 | ❌ нет | есть сюжет, нет ленты |
| EG | 0 | 0 | ❌ нет | только агрегатор |
| ET | 0 | 0 | ❌ нет | только агрегатор |
| IR | 0 | 0 | ❌ нет | лента есть, роботов почти нет |
| SA | 0 | 0 | ❌ нет | только агрегатор |
| AE | 0 | 0 | ❌ нет | есть сюжеты, нет ленты |
| ID | 0 | 0 | ❌ нет | лента общая, роботов мало |

\* По хосту `source_url`; приблизительно. Всего 111 статей, БРИКС кроме России и Китая почти не представлен.

### Партнёры

| Страна | Лент | Статей | Статус |
|---|---:|---:|---|
| BY | 2 | 0 | 🟡 ленты есть, статей нет |
| KZ | 2 | 1 | ✅ есть |
| UZ | 3 | 0 | 🟡 ленты есть; подготовлен черновик по партнёру BRICS, в опубликованное покрытие не засчитан |
| MY | 0 | 0 | 🟡 есть черновики свежих сюжетов, локальный dedupe пройден |
| TH | 0 | 0 | 🟡 есть черновик внедрения, эффект атрибутирован компании |
| VN | 1 | 2 | ✅ есть |
| Остальные (BO, CU, NG, UG) | 0 | 0 | ❌ вне фокуса |

## 3. Чеклист по странам

### Бразилия
- [x] проверить Exame, InfoMoney, Startups.com.br как ленты (все 200, но 0 роботов в проверенном окне)
- [x] добавить Google News BR: `q=robótica`, `hl=pt-BR`, `gl=BR` — 200, 100 записей; региональный прогон 2026-12-04 выполнен
- [x] Q1 research watchlist: Diário Oficial do Amazonas от 2026-10-26 публикует соглашение от 2026-10-21 между Universidade do Estado do Amazonas и AMZ AI Robotics об учреждении лаборатории Avancus для исследования, разработки, экспериментирования и валидации гуманоидных и четвероногих роботов и образовательного ИИ. Поиск по локальному `articles/` совпадений не дал. Это подтверждает договор о сотрудничестве, но не завершённое исследование или измеренный пилот; к февралю проверить запуск лаборатории и наличие опубликованных результатов, черновик до этого не создавать.
- [ ] найти локальный сюжет: робототехника в агро, логистике или образовании
- [ ] статья: пока нет проверенного первоисточника

### Россия
- [x] 4 ленты, 3 статьи
- [x] локальное внедрение: роботизированный склад ТЕХНОНИКОЛЬ в Серпухове запущен 2026-12-01; единый черновик ведётся в CIS-очереди, отдельную копию для БРИКС не создавать
- [ ] проверить «Корпорацию Робототехники» и НПО «Андроидная техника» как постоянные источники

### Индия
- [x] Inc42 — 200, 24 записи, 0 роботов в окне
- [x] Analytics India Magazine — 200, 50 записей, 1 робот
- [x] The Hindu Tech, Economic Times — 200, но 0 роботов в окне
- [x] Google News IN: `q=robotics+India`, `hl=en-IN`, `gl=IN` — 200, 100 записей; региональный прогон 2026-12-04 выполнен
- [x] сюжет: Humyn Labs привлекла $47 млн на данные для роботов (18.11.2026)
- [x] сюжет проверен: Mehta Family Foundation и несколько IIT планируют около 6 000 мест на горизонте 8–10 лет (5 000 Robotics / Physical AI, 1 000 space tech), с первыми наборами с 2027 года; institute-level allocations пока не названы. Общая заметка и источники — `docs/plans/coverage-asia.md`, раздел India follow-up (2026-12-04). Не создавать отдельную копию статьи для БРИКС.
- [x] наблюдение, 2026-12-02: NSE filing Patil Automation сообщает о заказе дочерней MII Robotics на ₹9.40 crore за автоматические роботизированные линии, включая сварку наконечника артиллерийского снаряда; исполнение до марта 2027. Покупатель указан только как Indian Mid-Size Company. Локальный архив не содержит совпадения. Это заказ с будущей поставкой, не внедрение или измеренный пилот; черновик не создавать до подтверждения поставки и раскрытия достаточного контекста заказчика.
- [x] Q1 watch, 2026-12-06: NSE filing Affordable Robotic & Automation от 2026-11-04 сообщает о заказе на US$5.47 млн за 103 автономных погрузчика у Humro — MAIA, ATLAS и HERMES — со сроком поставки в текущем финансовом году. Клиент, страна и площадки не названы; факт поставки и эксплуатации пока не подтверждён. Дата вне декабрьского окна; локальный архив не содержит события. Проверить в Q1 поставку, названных заказчиков и работу парка; до этого не создавать черновик и не приписывать заказ Индии или конкретному рынку.
- [x] Article gate resolved 2026-12-05: do not draft Humyn Labs from this lead. TechCrunch's publisher page is dated Nov 18, outside the 7-day freshness window; it covers fundraising and data collection, not a robot deployment or measured pilot. Keep the company on observation for a fresh operating result; this is one shared India lead with the Asia checklist.

### Китай
- [x] 8 лент, 18 статей
- [ ] не дублировать AgiBot/Unitree: проверять новые факты, а не новые пересказы
- [ ] следующий сюжет: промышленное внедрение, а не очередной анонс человекоподобного
- [x] 2026-12-06: Horizon Robotics Lab опубликовала результаты HoloMotion-2 на реальном Unitree G1. Два бытовых задания проверили по 20 раз: 80% успеха при доставке воды из холодильника и 85% при переносе и передаче одежды; результаты остаются сообщением авторов, выборка мала и коммерческая эксплуатация не показана. Технический отчёт датирован 30 ноября; локальный архив не содержит этого события. Черновик `articles/horizon-holomotion-2-unitree-g1-tests.ru.md` не смешивает телоуправляемое задание с автономными и отделяет бенчмарки от тестов на роботе.

### ЮАР
- [x] сюжет: Lupa Robotics привлекла $1,67 млн (23.11.2026)
- [x] TechCabal — 200, 10 записей, 0 роботов в проверенном окне; ITWeb — 200, 37 записей, 0
- [x] Google News ZA: `q=robotics`, `hl=en-ZA`, `gl=ZA` — 200, 100 записей; региональный прогон 2026-12-04 выполнен
- [x] черновик `articles/lupa-robotics-south-africa-seed.ru.md` существует; сюжет устарел для декабрьского окна и не засчитывается как покрытие южноафриканской компании/внедрения
- [ ] проверить AfROB и State of Robotics in Africa как источник статистики

### Египет
- [x] Enterprise — 200, 10 записей, 0 роботов; Egypt Independent — 403
- [x] Google News EG: `q=robotics`, `hl=en-EG`, `gl=EG` — 200, 100 записей; восстановлен при повторе в региональном прогоне 2026-12-04
- [ ] низкий приоритет: искать локальный кейс, а не перепечатку

### Эфиопия
- [x] Addis Standard — 403
- [x] Google News ET — 200, 100 записей; региональный прогон проверен, выдача преимущественно мировые перепечатки
- [ ] низкий приоритет

### Иран
- [x] Tehran Times — 200, 30 записей, 0 роботов; Financial Tribune — 200, 0 записей
- [x] Google News IR: `q=رباتیک`, `hl=fa`, `gl=IR` — 200, всего 18 записей; региональный прогон 2026-12-04 выполнен
- [ ] низкий приоритет: нет плотного потока

### Саудовская Аравия
- [x] Arab News — 403
- [x] Google News SA: `q=robotics+Saudi`, `hl=en-SA`, `gl=SA` — 200, но выдача общая; региональный прогон 2026-12-04 выполнен
- [ ] искать через LEAP и государственные программы, а не через общую ленту

### ОАЭ
- [x] Gulf News, The National, Khaleej Times — 404 на прямых RSS
- [x] Google News AE: `q=robotics`, `hl=en-AE`, `gl=AE` — 200, 100 записей; региональный прогон 2026-12-04 выполнен
- [x] сюжет: Dubai Police показала роботизированные патрули (20.11.2026)
- [x] сюжет: Lunate запустила ETF на 41 компанию по робототехнике (19.11.2026)
- [x] календарь проверен 2026-12-05 по официальной странице GITEX World RobotiX: 8–11 декабря 2026; до выставки не писать анонс, после неё проверять только подтверждённые новые внедрения и результаты.
- [x] статья Dubai Police не готовится по текущему лиду: Gulf News датирует показ 20 ноября и описывает робот-патруль DPR02 как связанный с оперативным центром; сюжет старше семидневного окна, поэтому оставить в наблюдении и искать свежую первичную публикацию.
- [x] Lunate ROBOTS ETF: первичный анонс от 17 ноября и ADX указывают запланированный листинг 8 декабря; до фактической даты оставить в календарном наблюдении, не считать внедрением робота и не готовить статью по анонсу.

### Индонезия
- [x] Katadata — 200, 25 записей, 0 роботов; Tek.id — 200, 0 записей
- [x] Google News ID: `q=robotik`, `hl=id`, `gl=ID` — 200, 100 записей; региональный прогон 2026-12-04 выполнен
- [x] свежий hospital robotics lead drafted in the Asia lane; it remains unpublished and does not yet satisfy the BRICS published-article count
- [ ] сюжеты в выдаче пока образовательные, не индустриальные
- [ ] низкий приоритет до появления фабрики или внедрения

## 4. Что проверено по фидам (2026-11-27/28)

| Издание | Страна | URL | HTTP | Записей | Роботы |
|---|---|---|---:|---:|---|
| Inc42 | IN | `https://inc42.com/feed/` | 200 | 24 | 0 |
| Analytics India | IN | `https://analyticsindiamag.com/feed/` | 200 | 50 | 1 |
| The Hindu Tech | IN | `https://www.thehindu.com/sci-tech/technology/feeder/default.rss` | 200 | 60 | 0 |
| Economic Times | IN | `https://economictimes.indiatimes.com/rssfeedstopstories.cms` | 200 | 52 | 0 |
| Exame | BR | `https://exame.com/feed/` | 200 | 25 | 0 |
| InfoMoney | BR | `https://www.infomoney.com.br/feed/` | 200 | 10 | 0 |
| Startups.com.br | BR | `https://startups.com.br/feed/` | 200 | 10 | 0 |
| TechCabal | ZA/NG | `https://techcabal.com/feed/` | 200 | 10 | 0* |
| ITWeb | ZA | `https://www.itweb.co.za/rss` | 200 | 37 | 0 |
| Ventureburn | ZA | `https://ventureburn.com/feed/` | 415 | 0 | — |
| Gulf News | AE | `https://gulfnews.com/rss` | 404 | 0 | — |
| The National | AE | `https://www.thenationalnews.com/rss` | 404 | 0 | — |
| Khaleej Times | AE | `https://www.khaleejtimes.com/rss` | 404 | 0 | — |
| Arab News | SA | `https://www.arabnews.com/rss` | 403 | 0 | — |
| Katadata | ID | `https://katadata.co.id/rss` | 200 | 25 | 0 |
| Tehran Times | IR | `https://www.tehrantimes.com/rss` | 200 | 30 | 0 |
| Enterprise | EG | `https://enterprise.news/feed/` | 200 | 10 | 0 |
| Addis Standard | ET | `https://addisstandard.com/feed/` | 403 | 0 | — |

\* TechCabal даёт сюжет о Lupa Robotics, но он не попал в текущее окно ленты; проверять ленту повторно.

**Вывод:** нативные ленты БРИКС вне России и Китая почти не несут робототехнику. Для них нужен отдельный lane на Google News по стране с обязательным переходом на URL издателя; агрегатор — только разведка.

Проверенные запросы Google News (все 200):

| Страна | Запрос | Записей |
|---|---|---:|
| IN | `q=robotics+India`, `hl=en-IN` | 100 |
| BR | `q=robótica`, `hl=pt-BR` | 100 |
| ZA | `q=robotics`, `hl=en-ZA` | 100 |
| AE | `q=robotics`, `hl=en-AE` | 100 |
| SA | `q=robotics`, `hl=en-SA` | 100 |
| ID | `q=robotik`, `hl=id` | 100 |
| IR | `q=رباتیک`, `hl=fa` | 18 |
| EG | `q=robotics`, `hl=en-EG` | 100 |
| ET | `q=robotics`, `hl=en-ET` | 100 |

## 5. Очередь статей

| # | Страна | Сюжет | Первоисточник | Статус |
|---|---|---|---|---|
| 1 | ZA | Lupa Robotics: $1,67 млн на данные о ловкости | `https://techcabal.com/2026/11/23/lupa-robotics-1-67-million-seed-raise` | ⚠ черновик устарел; вне 7-дневного окна и не засчитывается в покрытие; остаются открытыми проверки географии и ведущего инвестора |
| 2 | IN | Humyn Labs: $47 млн на данные для роботов | `https://techcrunch.com/2026/11/18/accel-backs-indias-humyn-labs-to-supply-training-data-needed-by-u-s-robotics-ai-developers/` | наблюдение: материал от 18.11 старше 7-дневного окна; финансирование и сбор данных не являются внедрением робота |
| 3 | AE | Dubai Police: роботизированные патрули | `https://gulfnews.com/uae/dubai/dubai-police-showcases-smart-traffic-and-robotic-patrol-technology-1.500754923` | наблюдение: Gulf News, 20.11.2026; DPR02 описан как связанный с оперативным центром, но сюжет вне 7-дневного окна; нужен свежий первичный факт |
| 4 | AE | Lunate: ETF на робототехнику | `https://en.aletihad.ae/news/business/4707113/lunate-s-latest-etf-offers-exposure-to-41-companies-relevant` | календарное наблюдение: листинг назначен на 08.12.2026 по данным ADX; проверить факт после даты, не считать внедрением робота |
| 5 | AE | GITEX World RobotiX, 8–11 декабря | `https://www.gitex.com/robotix` | календарь подтверждён официальной страницей; после события проверить реальные демонстрации и внедрения, не писать по анонсу |
| 6 | IN | IIT / Mehta Family Foundation: план 6 000 мест в робототехнике и смежных программах | `https://mehtafamilyfoundation.org/mehta-family-foundation-announces-initiative-to-build-indias-next-generation-of-talent-in-robotics-physical-ai-and-space-technology/` | 🟨 подтверждено; local archive dedupe перед локальным черновиком |
| 7 | BR | робототехника в Бразилии | нет проверенного первоисточника | ⬜ искать |
| 8 | ID | робототехника в Индонезии | нет проверенного первоисточника | ⬜ искать |
| 9 | SA | робототехника в Саудовской Аравии | нет проверенного первоисточника | ⬜ искать |
| 10 | EG/ET/IR | локальные кейсы | нет | ⬜ watchlist |
| 11 | UZ (партнёр) | Eco Drip Lux: сварочные роботы KUKA и рост выпуска систем полива по данным министерства | `https://gov.uz/oz/imv/news/view/255362` | готов черновик в CIS-очереди; цифра атрибутирована источнику, отдельную копию для БРИКС не создавать |
| 12 | RU | роботизированный склад ТЕХНОНИКОЛЬ в Серпухове начал работу 1 декабря; целевые метрики компании не представлены как достигнутые | `https://www.tn.ru/about/press/news/na-zavode-steklovolokna-tekhnonikol-v-serpukhove-zapustili-bespilotnye-pogruzchiki/`; подтверждение: `https://mii.mosreg.ru/sobytiya/novosti-ministerstva/robotizaciya-sklada-v-podmoskove-pozvolit-uvelichit-proizvoditelnost-truda-v-2-5-raza` | единый черновик в CIS-очереди; обе даты страницы и локальный архив проверены, отдельную копию не создавать |
| 13 | IN | Patil Automation / MII Robotics: заказ на роботизированную линию сварки артиллерийского снаряда, ₹9.40 crore, срок до марта 2027 | `https://nsearchives.nseindia.com/corporate/PAL_02122026133340_PO_order_Intimation_PAL.pdf` | наблюдение; buyer назван только как Indian Mid-Size Company, поставка ещё впереди, черновик не создавать |
| 14 | BR | UEA / AMZ AI Robotics: лаборатория Avancus и планируемая фабрика AMZ S1 в Манаусе | `https://diario.imprensaoficial.am.gov.br/portal/edicoes/download/18256#page=47`; `https://exame.com/negocios/brasil-tera-fabrica-de-robos-humanoides-com-primeiras-entregas-previstas-para-2027/`; `https://oconvergente.com.br/2026/12/03/omar-aziz-destaca-educacao-e-inovacao-em-projeto-de-fabrica-de-robos-humanoides-no-amazonas/` | Diário Oficial от 2026-10-26 подтверждает соглашение UEA–AMZ о лаборатории для исследований и валидации; Exame от 2026-11-19 (интервью с основателем) и O Convergente от 2026-12-03 описывают план фабрики за US$2.5 млн и первые 50 роботов в июле 2027. По Exame помещение арендовано, адаптация ждёт муниципального разрешения; действующей фабрики или измеренного пилота источники не подтверждают. Архив `articles/` проверен, совпадений нет; оставить единым Q1 watchlist без черновика, в феврале проверить запуск лаборатории и опубликованные результаты |
| 15 | BR | B+P Smart Factory / FINEP: второй период, 43 проекта, R$21,4 млн и 720 планируемых валидаций | `https://noticias.portaldaindustria.com.br/noticias/inovacao-e-tecnologia/smart-factory-aprova-mais-43-projetos-de-industria-40/`; schedule/results: `https://www.portaldaindustria.com.br/canais/plataforma-inovacao-para-industria/categoria/smart-factory-finep-senai/` | CNI от 2026-12-04 перечисляет общие направления (AI/vision, training, emissions/gas scrubbing), но не называет компании-поставщики, пилотные заводы или робототехнический проект. Страница программы указывает срок публикации результатов второго периода 2026-12-07, хотя пресс-релиз говорит, что результаты уже объявлены 2026-12-04. Оставить наблюдением; перепроверить официальный список после 2026-12-07, без черновика до названного робототехнического внедрения/пилота |
| 16 | BR | первый полностью роботический трансплантат печени с органом умершего донора в Бразилии | `https://www.bp.org.br/noticias/cirurgia/bp-realiza-primeiro-transplante-hepatico-totalmente-robotico-com-doador-falecido-do-brasil` | BP опубликовала подробный первичный отчёт 2026-12-04; операция прошла 2026-11-17, пациент выписан на девятый день. Архивная дедупликация пройдена; черновик фиксирует больничное описание, не приписывает неуказанную модель робота и не заявляет сравнительный клинический эффект |
| 17 | BR | Aliança Metalúrgica установила первый коллаборативный робот на производственной линии | `https://www.portalvarejo.com.br/noticia/prestes-a-completar-100-anos-alianca-metalurgica-instala-o-primeiro-robo-na-fabrica` | Portal Varejo датирует публикацию 2026-12-03; в материале приведена прямая цитата директора операций. Черновик `articles/alianca-metalurgica-first-factory-cobot.ru.md` прошёл архивную дедупликацию; экономические эффекты обозначены как ожидания, модель робота не указана |
| 18 | IN | AIIMS Delhi: робот-ассистированная DBS при болезни Паркинсона | `https://indianexpress.com/article/cities/delhi/parkinsons-handbrake-how-aiims-surgeons-used-ai-to-map-the-brains-faulty-signals-10982941/` | один общий черновик Азии: `articles/aiims-robotic-guided-dbs-parkinsons-india.ru.md`; публикации Indian Express, PTI/ThePrint и The Tribune подтверждают операцию. Не создавать копию; national-first атрибутировано PTI, долгосрочное клиническое превосходство не заявлено |
| 19 | BR | Ferraz Máquinas ввела роботизированный паллетайзер на площадке Leitepéu | `https://pt.allpetfood.net/entrada/ferraz-maquinas-implanta-rob-paletizador-na-leitepeu-56984` | All Pet Food, 2026-12-03, и сама Leitepéu подтверждают внедрение; черновик `articles/ferraz-leitepeu-robotic-palletizer.ru.md` прошёл архивную дедупликацию. Темп 12–14 мешков/мин атрибутирован компаниям; число одновременно формируемых палет исключено из-за расхождения источников |
| 20 | IN | Vedanta Lanjigarh: сообщается об установке уборочного робота PUDU в здании O&M электростанции | `https://odishanewslens.com/english/webpage/detailnews/6123/9` | страница Odisha News Lens датирована 2026-11-28; поиск обнаружил схожий материал Sambad с датой в индексе 2026-12-01, но прямое открытие Sambad недоступно и дата не проверена на странице. Два доступных текста почти дословно повторяют корпоративную формулировку. Отдельная первичная публикация Vedanta и независимое описание эксплуатации не найдены; в локальном архиве совпадения нет, оставить watch item, черновик пока не создавать |
| 21 | BR | ABDI / Indústria 5.0: выставочная экспозиция семи роботов, включая WEG WMR | `https://www.abdi.com.br/ilhas-roboticas-do-industria-5-0-o-encontro-da-nova-industria-brasil/`; WEG model reference: `https://digitalesistemas.weg.net/wmr-contato` | на официальной странице ABDI дата публикации — 2026-12-02; пресс-показ назначен на 6 декабря, 15:00 по времени Бразилиа (18:00 UTC), конференция — 7–9 декабря. WEG сообщает о двух выставочных моделях грузоподъёмностью 150 и 500 кг, но ABDI не называет их модельные обозначения. Каталог WEG (проверен 6 декабря) обозначает модели WMR 150 и WMR 500 с соответствующими грузоподъёмностями; использовать его только для идентификации, а не как подтверждение того, какие варианты выставлены. Демонстрация не подтверждает внедрение. После 9 декабря проверить результаты события и искать только отдельные подтверждённые внедрения/измеренные пилоты |
| 22 | IN | Intuitive: соглашение с Тамилнадом о заводе da Vinci 5 в Орагадаме | `https://dipr.tn.gov.in/dipr_api/v1/uploads/tn_govt_press_release/DIPR-PR_No.1144-Hon_ble_CM_Press_Release_-_Industries_Dept_-_Intuitive_Company_MoU_-English__Date_30.11.2026.pdf`; подтверждение: `https://www.business-standard.com/companies/news/intuitive-surgical-to-invest-820-crore-in-tamil-nadu-robotics-unit-126113000468_1.html`; Reuters: `https://kelo.com/2026/11/30/intuitive-to-invest-88-million-to-build-first-india-factory-tamil-nadu-state-government-says/` | черновик `articles/intuitive-tamil-nadu-da-vinci-manufacturing-mou.ru.md` прошёл локальную дедупликацию. Это план по MoU, не работающий завод; 820+ крор — заявленные инвестиции на пять лет, не уже вложенные средства. Срок ввода 2028 приводит Business Standard, официальный релиз графика не задаёт |

| 23 | IN | Continental Controls / Micropolis: соглашение о двух прототипах UGV и передаче технологии | `https://www.bseindia.com/xml-data/corpfiling/AttachLive/082a1387-2550-4141-84f0-50edc27f6fff.pdf` | BSE filing dated 2026-12-05; agreement signed 2026-12-04. It specifies two prototypes (M2 patrol/surveillance and road sweeper), technology transfer, India manufacturing rights and delivery within three months after remittance, subject to acceptance tests. No delivery or operating pilot is reported; local archive search found no event match. Keep watch-only; revisit for delivery, commissioning or measured results in Q1, no draft yet. |
| 24 | CN | Horizon Robotics Lab: HoloMotion-2 на Unitree G1 | `https://www.horizon.auto/news/technology/490` | Страница Horizon датирована 2026-12-02; технический отчёт опубликован на arXiv 2026-11-30. Авторы сообщают о 80% успеха для доставки воды из холодильника и 85% для переноса одежды (по 20 попыток), а также о других лабораторных демонстрациях. Черновик `articles/horizon-holomotion-2-unitree-g1-tests.ru.md` атрибутирует результаты исследователям и отмечает размер выборки, отсутствие независимой репликации и коммерческого внедрения. Локальный draft gate пометил опубликованный план Hongshan/Unitree для ручной проверки по общей сущности Unitree; это отдельные событие, источник и дата, дубля нет. Не дублировать статью о HoloBoxing: это отдельное исследование и набор результатов. |
| 25 | IN | Humro: заказ на 103 автономных погрузчика (MAIA, ATLAS, HERMES) | `https://nsearchives.nseindia.com/corporate/AFFORDABLE_04112026114038_Reg30RaaSorder_intimation_Press_Release.pdf` | Affordable Robotic & Automation сообщила 2026-11-04 о заказе на US$5.47 млн и поставке в течение текущего финансового года. Клиент и география не раскрыты; нет подтверждения поставки, ввода в эксплуатацию или измеренного результата. В локальном архиве совпадений нет. Вне декабрьского окна: только Q1 watch, без черновика; вернуться за поставкой, оператором, площадкой и фактическими задачами. |

| 26 | BR | WEG Physical AI: proof of concept цифрового двойника роботизированных ячеек; постоянная лаборатория Physical AI Lab | `https://www.abdi.com.br/projeto-apoiado-pela-abdi-leva-weg-ao-1o-lugar-em-premio-nacional-de-inovacao/`; `https://developers.weg.net/institutional/BR/pt/news/premios/weg-e-destaque-no-premio-inovativos-1` | ABDI, 2026-11-12, и WEG, 2026-10-23, описывают proof of concept для виртуального моделирования и проверки роботизированных ячеек до физической установки; после проекта WEG создала постоянную лабораторию. Измеренных результатов, клиентского внедрения или физической установки источники не подтверждают. Вне декабрьского окна; Q1 watch на именованную площадку и измеримый результат. В локальном архиве совпадения нет; черновик и автоматическая лента не добавлены. |

| 27 | BR | UEA / AMZ AI Robotics: humanoid AMZ S1, представленный как EduBot и включённый в работу EST/UEA | `https://uea.edu.br/index.php/2026/11/06/est-uea-promove-workshop-de-robotica-humanoide-e-inteligencia-artificial/` | UEA, 2026-11-06, сообщает, что EduBot (AMZ S1) представлен на I Workshop Robotech-In и стал частью повседневной работы EST/UEA. Источник говорит о будущем внедрении лаборатории Avancus, а не о её запуске; измеренных учебных результатов нет. Событие отличается от соглашения и фабричного плана в row 14. Дата вне декабрьского окна; локальный архив не содержит совпадения. Q1 watch: проверить конкретное использование робота и результаты в учебной работе; не делать вывод об эффективности без измерений, черновик не создавать. |

## 6. Гейты

- [ ] Сюжет, а не пресс-релиз: есть факт, цифра и название организации.
- [ ] Не дублировать уже опубликованное про AgiBot, Unitree, Tesla, Figure.
- [ ] Для Индии и Бразилии проверять, что сюжет локальный, а не перепечатка США.
- [ ] Для ОАЭ отделять выставку/ETF от работающего робота: деньги — не робот.
- [ ] `source_url` — первоисточник; Google News только для поиска.
- [ ] Тело источника не короче 300 слов или подтверждено вторым источником.

## 7. Coverage reporting and closure


- [ ] Report qualifying coverage for IN, BR, ZA, AE and ID by a stated period. A country with no qualifying article remains a documented gap/watchlist item; there is no per-country article quota.
- [x] Google News discovery queries or native feeds are configured for IN, BR, ZA, AE, ID, SA and EG.
- [ ] The 25% BRICS archive share is an indicative benchmark, not an article quota. Baseline: 21 of 111 article files for 2026-03-24–2026-11-28 (101 published, 10 drafts), classified approximately by `source_url` host (RU and CN). For the March 31, 2027 snapshot, use the inclusive `date` range 2026-03-24–2027-03-31; denominator is all unique `.ru.md` article files in that interval, including drafts to match the baseline, and report draft/published counts separately. Keep this host-based share distinct from qualifying story coverage by event country.
- [ ] Keep source URLs on publishers or primary sources; Google News remains discovery only. Verify each new article against the local archive and editorial gates.

Upcoming event watch (verified on the publisher page 2026-12-06): ABDI's Dec 2 release schedules a press demonstration at Centro de Convenções Brasil 21 in Brasília for Dec 6 at 15:00 Brasília time (18:00 UTC) and the Indústria 5.0 / Nova Indústria Brasil event for Dec 7–9. It says the exhibit contains seven robots across humanoid, cargo, quadruped and robotic-arm categories, and names WEG's WMR and the Mornine humanoid; it does not identify all seven models. The page also says two robot dogs will be displayed. Treat this as a demonstration only. After Dec 9, look for separate, named deployments or measured pilots and exclude demonstrations from deployment coverage.

## 8. Свежий прогон регионального lane (2026-12-04)

### Dec 6 India follow-up: Vedanta Lanjigarh PUDU robot

Odisha News Lens and Pragativadi both date their reports Nov 28 and reproduce the same company-style statement. AlCircle's Dec 1 report adds no operating evidence. A targeted search of Vedanta's official releases found no matching announcement, and PUDU's public material does not identify this customer. No local archive match. Keep queue row 20 watch-only; do not draft without a primary operator statement or independent on-site reporting.

### Dec 6 India follow-up: Intuitive / Tamil Nadu manufacturing MoU

Tamil Nadu DIPR press release No. 1144 is dated Nov 30 and says the state and Intuitive signed an MoU for a proposed facility at SIPCOT Medical Devices Park in Oragadam. It specifies proposed investment above ₹820 crore over five years and planned initial production of da Vinci 5 systems. Business Standard independently reports the agreement and says operation is expected in 2028; Reuters also reports the MoU and cautions that investment agreements do not prove capital spending. Local archive search found only the unrelated Nov 28 da Vinci 5 installation at Jakarta's Harapan Kita hospital. Draft `articles/intuitive-tamil-nadu-da-vinci-manufacturing-mou.ru.md` covers the agreement as a plan, attributes the 2028 expectation, and makes no claim that construction, investment, hiring or production has started. DIPR's one-off release is added for manual discovery; no automated feed or parser was tested.

- [x] Добавлены country-scoped Google News запросы в `scripts/sources-regional.json` для IN, BR, ZA, AE, SA, EG, ET, IR и ID.
- [x] 566 кандидатов за первый проход; лента Египта восстановилась на одном повторе; в общий cap вошли 60 кандидатов.
- [x] Story triage оставил 47 сюжетов за семидневное окно и исключил 13 кандидатов.
- [x] Срез 2026-12-04: сюжет Aliança Metalúrgica подтверждён подробной публикацией Portal Varejo от 2026-12-03 с прямой цитатой директора операций; черновик `articles/alianca-metalurgica-first-factory-cobot.ru.md` прошёл архивную дедупликацию. Ранее найденная ссылка Sala da Notícia блокировалась и не использовалась как источник.
- [x] Срез 2026-12-04: первичная публикация BP подтвердила роботический трансплантат печени с органом умершего донора; черновик `articles/brazil-robotic-liver-transplant-deceased-donor.ru.md` прошёл архивную дедупликацию.
- [ ] Продолжать искать первоисточники и локальные внедрения. Подробный результат: `docs/research/brics-lane-2026-12-04.md`.

### Региональный прогон 2026-12-05

Nine BRICS country feeds returned 589 items on the first pass; Egypt recovered after one retry. The cap retained 60; triage produced 44 story clusters, 47 entries in the seven-day window, one local archive match and 40 shortlisted leads. No new candidate cleared the local-source and deployment gates. The Brazilian Kit Candango lead is not a confirmed distribution: [UnB's Nov 11 report](https://noticias.unb.br/pesquisas-estudos-e-projetos/8901-robos-desenvolvidos-na-unb-sao-exibidos-em-missao-academica-na-china) described 200 kits as a planned goal, and [Cientificar's Dec 1 agenda](https://cientificar.com.br/agenda/entrega-kit-candango-robotica-unb/) announced a scheduled ceremony, but no post-event delivery confirmation was found. Keep it on observation; do not draft or count it as deployed. The AIIMS DBS story is cross-listed in row 18 and has one shared Asia draft.

Manual shortlist review later on Dec 5 found a qualifying Brazilian deployment: Ferraz Máquinas and Leitepéu confirm the robotic palletizer installation at Leitepéu's Pompéu facility. The All Pet Food page is dated Dec 3; its stated rate of 12–14 sacks per minute is attributed to the companies. Local archive search found no matching article. The new draft is row 19; simultaneous pallet capacity is omitted because the two sources disagree. No before/after productivity or safety measurement was reported.

### Региональный прогон 2026-12-06

Nine country feeds (IN, BR, ZA, AE, SA, EG, ET, IR and ID) returned 603 items on the first pass; Egypt recovered with 102 items on one retry. The cap retained 60; triage produced 45 story clusters, 48 entries in the seven-day window, 12 excluded candidates, no archive matches and 40 shortlisted leads. Manual review confirmed the Horizon HoloMotion-2 research result for China from the publisher's Dec 2 page and the Nov 30 technical report. The draft is row 24. Results are small-sample lab trials on one Unitree G1 and are attributed to the authors; no independent replication or commercial deployment was found. No feed configuration changes were needed.

### Backlog review (2026-12-05)

Dubai Police's DPR02 patrol story is dated Nov 20 and describes an exhibition/showcase, so it remains outside the seven-day window even though Gulf News says the robot is linked to police operations rooms. Lunate's primary announcement and ADX listing page place the ETF first trading day on Dec 8; keep it as a dated watch item, not an operating robot story. The [official GITEX World RobotiX page](https://www.gitex.com/ROBOTIX) confirms the Dec 8–11 expo at Dubai Exhibition Centre, Expo City Dubai. The organizer's [pre-event release](https://www.gitex.com/News/gitex-world-robotix-2026-brings-humanoid-debuts-and-nextgen-embodied-ai-to-dubai) names Unitree, UBTECH, AiMOGA, DEEP Robotics, Micropolis, MANGObot, Lootah Robotics, Lumos Robotics, Light Origins, Raydiculous, Besomi, JWIPC, Songying and Vecow. It reports demos, launches and company claims, including Lumos's claim of more than 1,000 hours of operation at Mitsubishi Electric's Changshu factory; these are leads, not independent evidence of a current UAE deployment or a new measured result. After the expo, check for named operator confirmation, the actual task and operating status, source-page dates, and measured outcomes; do not write from the preview or count demonstrations and Dubai's 2032 target as deployments. Lupa Robotics remains a stale draft and does not count as South African coverage while company geography and lead investor are unresolved.

Manual India search on Dec 5 found local reports that Vedanta Aluminium had deployed a PUDU cleaning robot in the O&M building of its Lanjigarh power plant. Odisha News Lens dates its page Nov 28. Search indexing surfaced a similar Sambad item dated Dec 1, but direct opening failed, so that date was not verified on the publisher page. The available reports reproduce substantially the same company-style wording and CEO statement. A search of Vedanta's official newsroom did not surface a matching announcement, and PUDU's public material does not confirm this customer installation. The local article archive has no event match. Keep the report on observation; seek a direct operator source or independent on-site account during the Dec 14–23 rerun before drafting. Do not treat stated hygiene/safety aims as measured results.

### Проверка статуса черновика Lupa

Черновик от 23.11 старше семидневного окна на дату прогона 04.12. MassRobotics указывает Lupa Robotics как компанию из Сан-Франциско, поэтому происхождение основателя из ЮАР само по себе не закрывает показатель местной компании или внедрения ([MassRobotics](https://www.massrobotics.org/massrobotics-announces-5th-cohort-of-healthcare-robotics-startup-catalyst-program/)). В тексте также указано, что раунд возглавил Long Journey Ventures; обзор AT Pulse утверждает, что TechCabal и более ранний материал не называют ведущего инвестора ([AT Pulse](https://www.at-pulse.com/stories/10214/)). До проверки исходной публикации TechCabal и отчёта AfROB не публиковать черновик и не учитывать его как покрытие ЮАР.


### Early monthly run - 2026-12-12

The nine-country fetch returned 599 items on its first pass. Egypt was retried once and returned 104 items, adding no unique candidate; the pool was capped at 60. The joint regional review used 2026-11-12 through 2026-12-12. Its combined counts are recorded in `docs/plans/2026-december-and-q1-2027.md` and are not BRICS-only yield.

- Added the unpublished China [Guohua embodied-robotics pilot platform](../../articles/china-guohua-embodied-robotics-pilot-platform.ru.md), a Dec 7 government page with an 817-word body. The stated capacity is 5,000 units/year, not reported production; the 20,000 sq m and three-phase figures remain project plans.
- Cross-listed the Indonesia [Mitra Keluarga ROSA Knee report](../../articles/mitra-keluarga-rosa-50-knee-operations.ru.md) once. Tek.id is dated Dec 10 and reports more than 50 procedures since Dec 2025; the same hospital-reported count appeared in two earlier retellings and is one story, not three independent confirmations. No clinical outcome or comparison claim is made.
- Both drafts pass the local archive story-deduplication gate. No source was added to the automated feed configuration; unsupported country gaps remain open, with no quota-based selection.


Country tally for new drafts in this Dec 12 batch (2026-11-12 to 2026-12-12 window): Indonesia 1 (Mitra Keluarga ROSA Knee); China 1 (Guohua pilot platform, cross-listed); India, Brazil, South Africa and the UAE 0 new drafts in this batch. This is not a cumulative country-coverage or archive-share result. Stories are counted once across regional plans.
