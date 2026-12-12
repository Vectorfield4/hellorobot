# Покрытие Азии: чеклист и план по робототехнике

Regional editorial rule: verify dates on publisher pages, use Google News only for discovery, cite a primary source or independent confirmation, and deduplicate against the local articles/ archive only. Unsupported items stay in observation; do not lower editorial standards to fill a country. WooCommerce, order checks, and reader/buyer interviews are out of scope.

Publication-run window: recompute one calendar month before the current date through the current date inclusive in Europe/Moscow. Older dated run notes retain the window used for those runs.

Обновлено: **2026-12-06**. Чеклисты учитывают два региональных прогона 9 стран, японско-китайский baseline и последующие проверки, включая India follow-up. Локальные черновики не опубликованы; дата среза архивной таблицы указана отдельно.
Источники правды: `scripts/sources.json`, `articles/`, `docs/article-sources.md`.

## 1. Что считаем Азией

Широкий контур: Восточная, Южная, Юго-Восточная, Западная и Центральная Азия. Пересечения с другими планами нормальны: Китай есть и в БРИКС, Казахстан — в СНГ, Индия — в БРИКС.

| Регион | Страны |
|---|---|
| Восточная Азия | CN, JP, KR, TW, HK, MN |
| Юго-Восточная Азия | VN, TH, MY, ID, PH, SG, MM, KH, LA, BN |
| Южная Азия | IN, PK, BD, LK, NP |
| Западная Азия | TR, IL, SA, AE, QA, KW, IR, JO, LB |
| Центральная Азия | KZ, UZ, KG, TJ, TM |

## 2. Базовый срез архива на 2026-11-28

| Страна | Лент в `sources.json` | Статей в архиве* | Статус | Главный пробел |
|---|---:|---:|---|---|
| CN | 8 | 18 | ✅ есть | много анонсов, мало внедрений |
| JP | 4 | 10 | ✅ есть | нет свежих научных сюжетов |
| KR | 2 | 2 | ✅ есть | нет промышленных кейсов |
| VN | 1 | 2 | ✅ есть | одна компания (EVS) |
| KZ | 2 | 1 | ✅ есть | см. план СНГ |
| AZ | 1 | 0 | 🟡 слабо | см. план СНГ |
| IN | 0 | 0 | ❌ нет | нет ни ленты, ни статьи |
| SG | 0 | 0 | ❌ нет | нет ленты |
| TW | 0 | 0 | ❌ нет | нет ленты |
| TH | 0 | 0 | ❌ нет | нет ленты |
| MY | 0 | 0 | ❌ нет | есть свежий сюжет |
| ID | 0 | 0 | ❌ нет | нет ленты |
| PH | 0 | 0 | ❌ нет | нет ленты |
| IL | 0 | 0 | ❌ нет | нет ленты |
| TR | 0 | 0 | ❌ нет | нет ленты |
| SA, AE | 0 | 0 | ❌ нет | см. план БРИКС |
| PK, BD, LK, NP | 0 | 0 | ❌ нет | вне фокуса |
| HK, MN | 0 | 0 | ❌ нет | вне фокуса |

\* По хосту `source_url`; приблизительно. Азия даёт 32 статьи из 111 — больше, чем СНГ или БРИКС вне Китая, но почти вся эта доля приходится на Китай и Японию.

## 3. Чеклист по странам

### Китай
- [x] 8 лент: 中国机器人网, 智东西, 雷锋网, 量子位, 中国AGV网 + Google News zh
- [x] 18 статей
- [ ] не дублировать AgiBot, Unitree, XPeng, China Post
- [ ] следующий сюжет: промышленное внедрение, а не очередной анонс
- [ ] проверять дату у HTML-лент позиционно (top 20)

### Япония
- [x] MONOist ロボット, ロボスタ, デンソーウェーブ + Google News ja
- [x] 10 статей
- [x] сюжет: лицо робота с 65 искусственными мышцами, Университет Токио (26.11.2026)
- [x] Первичная работа найдена: статья авторов на arXiv от 2026-11-24, `https://arxiv.org/abs/2611.32413`. Это исследовательский прототип: из 47 целевых FACS action units авторы воспроизвели 40 без силиконовой кожи и 30 после её установки. 65 — число wire-driven TPU muscle components, а не клиническая/эксплуатационная метрика. Дата старше окна 2026-11-30—12-06; оставить как Q1 research watch, без декабрьского черновика.
- [ ] следующий сюжет: Donut Robotics cinnamon 1 — только если есть новый факт
- [x] JA/ZH глоссарий проверен 2026-12-06: китайское 具身智能 в японском тексте передавать как エンボディドAI (объяснение: ИИ с физическим телом, взаимодействующий со средой); не переносить китайский термин без пометы. Для японской статистики роботов использовать 出荷台数, если речь о количестве машин, и 出荷額 — о денежной стоимости; китайское 出货量 оставлять для китайских источников и сверять единицы по таблице. Проверены [японское объяснение термина](https://mypage.otsuka-shokai.co.jp/contents/business-oyakudachi/words/embodied-ai.html), [японский разбор китайского термина](https://www.world-economic-review.jp/impact/article4348.html) и [статистика JARA с отдельными показателями количества и стоимости](https://www.jara.jp/data/press/2026/260601.html).
- [x] 2026-12-06: Ina Valley Net and abn dated their reports on 2026-12-01 and independently confirm two Kawasaki FORRO robots at Ina Central Hospital. Added Ina Valley Net to manual discovery sources and an archive-cleared draft/queue row 29; measured operating results remain unavailable.
- [x] 2026-12-06: UEC's primary release dated 2026-12-04 reports a water-hydraulic, electronics-free remote hand tested through a 50 m tube; arXiv confirms the paper and Humanoids 2026 acceptance. Archive search found no matching article. Added the primary source and draft/queue row 31; 144 N was measured above the intended 5 MPa operating pressure, and the egg demonstration was qualitative rather than a controlled comparison.

### Южная Корея
- [x] Google News ko, Rainbow Robotics
- [x] 2 статьи
- [x] Источники корейских кейсов перепроверены 2026-12-06: официальный newsroom Hyundai опубликовал 2026-11-30 первичный материал о передаче MobED агентству KORAD; The Korea Times независимо подтвердил церемонию и пилот. Лента Rainbow Robotics уже настроена, но заявления её блога по клиентским результатам требуют атрибуции/подтверждения. На сайте Doosan есть dated success stories, но один кейс анонимизирован, а RSS не найден; использовать для ручного поиска, не добавлять автоматическую ленту.
- [ ] следующий сюжет: внедрение, а не демонстрация
- [x] 2026-12-03/04: черновик `articles/seoul-hanyang-ai-snow-removal-robot-research.ru.md` по официальному сообщению Сеульской корпорации и подтверждению Yonhap/Newsis. Совместный R&D-проект получил 900 млн вон; площадки только рассматриваются, прототипа, полевого пилота и измеренных результатов пока нет. Статус deployment-coverage не закрывает; после заявленного на 7 декабря соглашения проверить, состоялось ли оно.
- [x] 2026-12-05, отдельный диагностический прогон KR на уже настроенных Google News ko и Rainbow Robotics: 111 получено, cap 60, 51 отброшен; 41 кластер, 50 сюжетов в семидневном окне, 0 точных совпадений с архивом, 3 совпадения только по компании оставлены на ручную проверку. В shortlist 41 сюжет; новую ленту не добавляли.
- [x] По ручной проверке KR: эксплуатация Dilly у Baemin B Mart подтверждена выездным материалом News1 от 2026-12-02; метрики приписаны Woowa Brothers, доставка сейчас заканчивается на первом этаже, door-to-door остаётся планом на 2027 год. Локальный архив не содержит совпадения; черновик `articles/baemin-dilly-seoul-delivery-robot-operations.ru.md`.
- [x] Mubin и Robotis объявили 2026-12-04 о совместном наборе данных и будущей проверке обучения на гуманоидных платформах. Edaily и beSUCCESS подтверждают названных участников и план работ; завершённых тестов или измеренных результатов нет. Архивное событие-поиск совпадений не дал; черновик `articles/mubin-robotis-humanoid-training-data.ru.md`. Это исследовательский проект, не внедрение или состоявшийся пилот.
- [x] MXON / MX Robotics (2026-12-04) оставлены в наблюдении: публикация описывает стратегию автономного производства и объединение компетенций, но не называет действующую площадку, внедрённую систему или измеренный пилот.
- [x] Daegyeong University / Yeonghyeon Robotics: показ кофейного и мороженого роботов на фестивале подтверждён публикацией 2026-12-03, но это демонстрация; не считать промышленным внедрением. Более ранний ноябрьский MOU не даёт нового результата за декабрьское окно.

### Вьетнам
- [x] EVS Robot — `https://www.evsint.com/feed`
- [x] 2 статьи
- [x] Источники проверены 2026-12-06 для ручного поиска: VinRobotics публикует сведения о собственных роботах, показах и партнёрствах; FPT рассказывает о NextAMR и разработчике Next Robotics; Viettel Post документирует сортировочные AGV, а Viettel AI — платформы VOR/VMR. Эти каналы показывают, что EVS не единственная местная робототехническая организация, но найденные внедрения/показы датированы 2022–2024 годами, а новости VinRobotics описывают демонстрации и планы, не подтверждённую эксплуатацию у клиента. Для декабрьского покрытия не засчитывать; перед добавлением любой автоматической ленты отдельно проверить endpoint и yield. RSS/probe этих трёх источников не выполнялся.

### Индия
- [ ] Inc42 — 200, 24 записи, 0 роботов в окне
- [ ] Analytics India Magazine — 200, 50 записей, 1 робот
- [ ] The Hindu Tech, Economic Times — 200, 0 роботов в окне
- [x] Google News IN: `q=robotics+India`, `hl=en-IN`, `gl=IN` — 200, 100 записей в первичном probe; 100 кандидатов в сыром прогоне 2026-12-05.
- [x] сюжет: Humyn Labs — $47 млн на данные для роботов (18.11.2026)
- [x] сюжет проверен 2026-12-04: Mehta Family Foundation и несколько IIT планируют нарастить академическую вместимость примерно на 6 000 студентов за 8–10 лет; около 5 000 мест относятся к Robotics / Physical AI, 1 000 — к космическим технологиям. Первые наборы ожидаются в 2027 году. Не выдавать план за уже открытые места или действующую программу конкретного IIT.
- [x] 2026-12-05: AIIMS Delhi performed robot-guided DBS for Parkinson's on Nov 25. Indian Express (Nov 29), PTI/ThePrint (Nov 28) and The Tribune (Nov 29) report the procedure and workshop; local archive search found no matching event. Draft `articles/aiims-robotic-guided-dbs-parkinsons-india.ru.md` keeps the "first in India" wording attributed to PTI and makes no claim of improved long-term outcomes.
- [x] Article gate resolved 2026-12-05: do not draft Humyn Labs from this lead. TechCrunch's publisher page is dated Nov 18, outside the 7-day freshness window; the story covers fundraising and data collection, not a robot deployment or measured pilot. Keep the company on observation for a fresh operating result; use one shared BRICS/Asia record only.

### Малайзия
- [x] сюжет: Telekom Malaysia + AGIBOT + Swancor (27.11.2026)
- [x] Google News MY discovery run completed; The Star's direct RSS is unavailable, so the article uses Telekom Malaysia's primary release.
- [x] Черновик `articles/telekom-malaysia-agibot-swancor-robotics.ru.md` готов; локальный story-dedupe gate пройден.
- [x] Offline product audit found no suitable published item; do not attach the unrelated draft Spot listing or add a purchase block.
- [x] Chin Hin robot-elevator deployment reported 2026-12-04; primary Mitsubishi release and two local reports agree on the operating installation. Local archive dedupe gate passes; the Russian draft remains for final editorial review. No matching product exists, so do not add a purchase block.
- [x] MEIHA checked 2026-12-05: its dated specialist news page can surface Malaysia humanoid/embodied-AI leads, but articles summarize other sources. Keep it for manual discovery only; verify claims against linked originals. No RSS/Atom feed was verified, so it was not added to automated sources.

### Сингапур
- [x] Tech in Asia — 403; CNA — 200, 0 записей в RSS
- [x] Google News SG — 200, 100 записей; региональный прогон 2026-12-04 выполнен
- [x] Свежий локальный поиск выполнен 2026-12-04; ни один результат не прошёл одновременно проверку даты, содержания и качества источника. Подробности: `docs/research/asia-singapore-2026-12-04.json`.
- [x] LTA опубликовало 2026-12-04 первый AV Pulse Report: 30 одобренных машин прошли 189 300 км автономного режима за январь–сентябрь. Пять логистических машин Zelos (в партнёрстве с SingPost, Grocery Logistics of Singapore и DHL) прошли 5 100 км; дорожная уборочная машина Chye Tiam — 600 км. Отчёт также описывает семь инцидентов, два из которых LTA не отнесло к вине AV; после инцидентов на тестах Grab и ComfortDelGro вводили ограничения на участках. Дата проверена на странице LTA, CNA независимо осветило отчёт; локальный архив не содержит этого события. Черновик `articles/singapore-autonomous-vehicle-pulse-report-2026.ru.md` атрибутирует пробег операторам и не выводит отсутствие травм/гибели за отсутствие инцидентов или риска. LTA добавлено как ручной первичный источник; RSS/парсер не подтверждён. Подробности: `docs/research/asia-singapore-2026-12-05.md`.
- [ ] Следующий отчёт LTA ожидается к февралю 2027; проверить новые измерения и изменение инцидентов, не экстраполировать результаты текущего среза.

### Тайвань
- [x] DigiTimes — 403
- [x] Google News TW: `q=機器人`, `hl=zh-TW`, `gl=TW` — 200, 100 записей; региональный прогон 2026-12-04 выполнен
- [x] Свежий локальный поиск выполнен 2026-12-04; ASUS сообщает о робот-координации только в симуляции выставочной виртуальной больницы, а материал о больничном роботе помечен как sponsored и не извлёкся. Отчёт и ссылки: `docs/research/asia-taiwan-2026-12-04.json`.
- [ ] искать Foxconn, Quanta, Delta как производителей компонентов и роботов
- [ ] низкий приоритет: много образовательных и спортивных сюжетов

### Таиланд
- [x] Bangkok Post — 200, 0 записей в RSS; проверить профильную ленту позже, общий RSS пустой.
- [x] Google News TH — 200, 100 записей; региональный прогон 2026-12-04 выполнен.
- [x] DEEP Robotics сообщила 2026-11-29 о ежедневных обходах X30 на 200 контрольных точках фабрики Nestlé в Районге. Страница издателя подтверждает дату; frontmatter исправлен на 2026-11-29. Черновик `articles/deep-robotics-x30-nestle-rayong-inspection.ru.md` проходит локальный story-dedupe gate. Внедрение, клиент и эффект атрибутированы компании; Nestlé не подтверждала проект публично, измеренного результата нет. Дата вне окна 2026-11-30—2026-12-06, поэтому в свежую тайскую выборку не включать.
- [ ] низкий приоритет

### Индонезия
- [x] Katadata — 200, 25 записей, 0 роботов; Tek.id — 200, 0 записей.
- [x] Google News ID: `q=robotik`, `hl=id`, `gl=ID` — 200, 100 записей; региональный прогон 2026-12-04 выполнен.
- [x] Primaya сообщила о применении SHURUI у шести пациентов; Warta Ekonomi подтверждает число и разбивку случаев, а октябрьский релиз Primaya — установку системы. Черновик проходит локальный story-dedupe gate; клиническое превосходство не заявляется.
- [x] Срез 2026-12-04: Минздрав Индонезии сообщил, что da Vinci 5 установлена в центре Harapan Kita и стала первой установкой этой модели в Юго-Восточной Азии; Секретариат кабинета министров подтверждает использование системы в новом корпусе. Даты сообщений проверены на страницах источников; локальный архив не содержит совпадения. Черновик `articles/indonesia-harapan-kita-da-vinci-5.ru.md` фиксирует именно установку и не утверждает, что операции на da Vinci 5 уже проводились.
- [ ] низкий приоритет для новых запусков до появления свежего промышленного кейса (пересечение с БРИКС)

### Филиппины
- [ ] Rappler — 200, 10 записей, 0 роботов
- [x] Google News PH — 200, 100 записей в первичном probe; 17 кандидатов в сыром прогоне 2026-12-05.
- [x] свежий первичный источник найден 2026-12-04: DOST-PCHRD опубликовал 3 декабря policy brief о LISA, логистическом роботе для больниц. Результаты 98% / 95% относятся только к симулированным сценариям; документ рекомендует контролируемые пилоты и прямо не подтверждает работу в обычных условиях больницы.
- [x] Источник обновлён 2026-12-05: архив публикаций DOST-PCHRD содержит два документа о LISA от 3 декабря; оставить для ручного поиска и проверки первоисточников. Рабочий RSS/Atom не подтверждён, в автоматический список не добавлять.
- [x] Local archive dedupe found no matching story. Keep the LISA brief in observation because its performance figures are simulated and no routine deployment is established.

### Израиль
- [x] Calcalist Tech — 404; прямой RSS недоступен.
- [x] Google News IL — 200, 100 записей; региональный прогон и отдельный поиск выполнены 2026-12-04.
- [x] Новее источника Gix от 2026-11-17 с сообщением о роботе Ottonomy в Sheba свежего внедрения не найдено. Локальный черновик сохранён как исторический лид, но он старше семидневного окна и не засчитывается в декабрьское покрытие.
- [ ] средний приоритет: сильная робототехническая сцена

### Турция
- [x] Daily Sabah — 200, 0 записей в RSS.
- [x] Google News TR: `q=robotik`, `hl=tr`, `gl=TR` — 200, 100 записей; региональный прогон 2026-12-04 выполнен.
- [x] Hafsa Sultan Hastanesi: источник Haberler / İhlas Haber Ajansı от 2026-12-04 сообщает о 100-й роботической операции примерно через 8 месяцев после запуска установки в четырёх клинических направлениях. Архивная дедупликация пройдена; черновик не трактует 100 случаев как доказательство сравнительного клинического эффекта.
- [x] İHA: публичный экспорт RSS не подтверждён; собственные материалы агентства указывают на XML/RSS-сервисы для издателей и B2B-подписчиков. Не добавлять закрытый/подписной поток; найденный материал получен через Haberler с атрибуцией İHA.
- [x] Проверен призыв министерства от 2026-11-23 о грантах для гуманоидов: это программа разработки, не внедрение; по дате он также вне семидневного окна. Оставить в наблюдении, не создавать новостной черновик.
- [ ] средний приоритет

### Саудовская Арабия и ОАЭ
- [ ] см. план БРИКС: Google News SA/AE, GITEX, Dubai Police, Lunate
- [ ] не дублировать сюжеты между планами

### Пакистан, Бангладеш, Шри-Ланка, Непал
- [ ] вне фокуса до появления проверяемого сюжета
- [ ] держать только как watchlist

## 4. Что проверено по фидам (2026-11-27/28)

| Издание | Страна | URL | HTTP | Записей | Роботы |
|---|---|---|---:|---:|---|
| Tech in Asia | SG | `https://www.techinasia.com/feed` | 403 | 0 | — |
| CNA | SG | `https://www.channelnewsasia.com/rss` | 200 | 0 | — |
| Bangkok Post | TH | `https://www.bangkokpost.com/rss` | 200 | 0 | — |
| The Star | MY | `https://www.thestar.com.my/rss` | 404 | 0 | — |
| Rappler | PH | `https://www.rappler.com/feed/` | 200 | 10 | 0 |
| DigiTimes | TW | `https://www.digitimes.com/rss` | 403 | 0 | — |
| Calcalist Tech | IL | `https://www.calcalistech.com/ctechnews/rss` | 404 | 0 | — |
| Daily Sabah | TR | `https://www.dailysabah.com/rss` | 200 | 0 | — |

Проверенные запросы Google News (все 200):

| Страна | Запрос | Записей |
|---|---|---:|
| IN | `q=robotics+India`, `hl=en-IN` | 100 |
| SG | `q=robotics`, `hl=en-SG` | 100 |
| TW | `q=機器人`, `hl=zh-TW` | 100 |
| TH | `q=robotics`, `hl=en-TH` | 100 |
| MY | `q=robotics`, `hl=en-MY` | 100 |
| ID | `q=robotik`, `hl=id` | 100 |
| PH | `q=robotics`, `hl=en-PH` | 100 |
| IL | `q=robotics`, `hl=en-IL` | 100 |
| TR | `q=robotik`, `hl=tr` | 100 |

**Вывод:** нативные ленты Юго-Восточной и Западной Азии почти не отдают робототехнику: либо 403/404, либо пустой канал. Google News по стране даёт поток, но его нужно фильтровать и раскрывать до издателя.

## 5. Очередь статей

| # | Страна | Сюжет | Первоисточник | Статус |
|---|---|---|---|---|
| 1 | MY | Telekom Malaysia + AGIBOT + Swancor | `https://www.businesstoday.com.my/2026/11/27/tm-may-soon-offer-robotic-solutions-for-homes-and-businesses` | 🟨 черновик написан |
| 2 | JP | лицевой робот с анатомической системой мышц | `https://arxiv.org/abs/2611.32413` | первичная статья от 2026-11-24; 40/47 FACS action units без кожи и 30/47 с силиконовой кожей; 65 wire-driven TPU muscle components; вне декабрьского семидневного окна, оставить в Q1 research watch без черновика |
| 3 | IN | Humyn Labs: $47 млн | `https://techcrunch.com/2026/11/18/accel-backs-indias-humyn-labs-to-supply-training-data-needed-by-u-s-robotics-ai-developers/` | наблюдение: материал от 18.11 старше 7-дневного окна; финансирование и сбор данных не являются внедрением робота |
| 4 | TW | Foxconn/Quanta/Delta: роботы и компоненты | Google News TW, ссылки раскрыты | поиск 2026-12-04 завершён; годного внедрения не найдено, продолжить в следующем прогоне |
| 5 | SG | складская и портовая робототехника | Google News SG | поиск 2026-12-04 завершён; годного внедрения не найдено, продолжить в следующем прогоне |
| 6 | IL | робот Ottonomy в Sheba | `https://www.sec.gov/Archives/edgar/data/1782265/000149315226052829/ex99-1.htm` | черновик с датой источника 2026-11-17; старше семидневного окна, в декабрьское покрытие не засчитывать |
| 7 | TR | промышленные кейсы | Google News TR | поиск завершён; грантовый призыв 2026-11-23 — не внедрение и вне окна, новых квалифицирующих сюжетов не найдено |
| 8 | TH | X30: обход 200 точек на фабрике Nestlé в Районге | `https://www.accessnewswire.com/newsroom/en/industrial-and-manufacturing/deep-robotics-robot-dog-automates-200-inspection-points-at-nestle-fact-1522614` | источник датирован 2026-11-29, frontmatter исправлен; вне окна 2026-11-30—2026-12-06, не считать свежим покрытием; локальный dedupe gate пройден, внедрение и эффект атрибутированы DEEP Robotics |
| 9 | ID | SHURUI применили у шести пациентов Primaya | `https://www.marketeers.com/primaya-hospital-hadirkan-teknologi-bedah-robotik-satu-sayatan-sudah-digunakan-pada-6-pasien/` | черновик готов, локальный dedupe gate пройден; данные об исходах лечения не заявлены |
| 10 | PH | дополнительное локальное внедрение, если появится | Google News PH | продолжить поиск в следующем прогоне; LISA brief в строке 12 не подтверждает рутинное внедрение |
| 11 | IN | IIT / Mehta Family Foundation: план Robotics и Physical AI | `https://mehtafamilyfoundation.org/mehta-family-foundation-announces-initiative-to-build-indias-next-generation-of-talent-in-robotics-physical-ai-and-space-technology/` | local archive has no match; keep the multi-year education plan in observation, not as an operating deployment
| 12 | PH | DOST-PCHRD: исследование LISA и рекомендации по пилотам в больницах | `https://www.pchrd.dost.gov.ph/wp-content/uploads/2026/12/GUIDING-THE-USE-OF-SERVICE-ROBOTS-IN-PHILIPPINE-HOSPITALS-POLICY-RECOMMENDATIONS-FROM-THE-LISA-ROBOT-PROJECT.pdf` | local archive has no match; keep simulated results in observation, not as routine hospital performance
| 13 | MY | робот Keenon вызывает лифты Menara Chin Hin | `https://www.thestar.com.my/business/business-news/2026/12/04/chin-hin-group-property-deploys-autonomous-delivery-robot-at-headquarters` | черновик готов, локальный dedupe gate пройден; Mitsubishi подтверждает установку, широкая услуга планируется на апрель 2027 |
| 14 | ID | установка da Vinci 5 в центре Harapan Kita, первая в Юго-Восточной Азии | `https://www.kemkes.go.id/eng/presiden-prabowo-resmikan-gedung-harapan-kitatokushukai-perkuat-layanan-jantung-berteknologi-modern`; подтверждение: `https://setkab.go.id/en/president-prabowo-inaugurates-harapan-kita-tokushukai-building-strengthening-national-cardiac-healthcare-services/` | черновик `articles/indonesia-harapan-kita-da-vinci-5.ru.md`; два правительственных источника подтверждают установку, операции на этой системе не заявлены |
| 15 | TR | MCBÜ Hafsa Sultan Hospital: 100 роботических операций за восемь месяцев | `https://www.haberler.com/saglik/hafsa-sultan-hastanesi-robotik-cerrahide-8-ayda-20491324-haberi/` | Haberler / İHA, 2026-12-04; четыре клинических направления, план добавить торакальную хирургию. Черновик `articles/turkey-hafsa-sultan-100-robotic-operations.ru.md` прошёл архивную дедупликацию; клинический эффект не выводится из числа случаев |
| 16 | IN | AIIMS Delhi: робот-ассистированная DBS при болезни Паркинсона | `https://indianexpress.com/article/cities/delhi/parkinsons-handbrake-how-aiims-surgeons-used-ai-to-map-the-brains-faulty-signals-10982941/` | 2026-11-29; PTI / ThePrint (Nov 28) и The Tribune (Nov 29) corroborate. Local event dedupe passed; draft `articles/aiims-robotic-guided-dbs-parkinsons-india.ru.md` attributes the national-first claim and does not infer better outcomes |

| 17 | SG | HF Helios AI: заказ на данные для обучения строительных роботов | `https://www.prnewswire.com/news-releases/fofo-enters-embodied-ai-and-robotics-market-with-up-to-us3-0-million-robot-training-data-agreement-302957906.html` | черновик `articles/hf-helios-construction-robot-training-data-order-singapore.ru.md`; первый этап $1 млн зависит от поставки и приёмки, последующие $2 млн не гарантированы; внедрение роботов не заявлено |
| 18 | CN | PUDU D5 в научной экспедиции на леднике | `https://www.pudurobotics.com/en/news/2026-pudu-d5-scientific-expedition-china-glacier` | черновик `articles/pudu-d5-china-glacier-expedition.ru.md`; ручной event-level dedupe снял ложное совпадение с `pudu-tomo-s-mower` (другая модель и событие); в конце октября D5 перевозил оборудование и ледяные керны, снимал ледяные пещеры; роль описана компанией, метрик нет |
| 19 | CN | Распоряжение №63: экспортные лицензии на часть шагающих роботов и профильные технологии | `https://www.mofcom.gov.cn/zcfb/blgg/gg/2026/art/2026/art_c1ff61da60e54900b03d5f80359d4e50.html` | источник датирован 2026-11-30; AP независимо описывает критерии и позиции Unitree/UBTech; черновик `articles/china-legged-robot-export-controls.ru.md` уточняет, что это лицензирование определённых категорий, а не общий запрет; вступает в силу 2026-12-29 |
| 20 | JP | Проверка гуманоидов AGIBOT для офисных и будущих логистических задач Mitsubishi Estate | `https://www.mec.co.jp/news/detail/2026/12/02_mec261202_humanoidrobot` | дата источника 2026-12-02; черновик `articles/mitsubishi-estate-agibot-humanoid-cargo-pilot.ru.md`; текущий этап идёт в офисе, складская фаза запланирована, измеренных результатов пока нет |
| 21 | CN | Совместное предприятие CNPC и Unitree для R&D в области роботов и нефтегазовых применений | `https://www.xiongan.gov.cn/20261202/8bcdc6fa225e41b8ac030b4adc55f86c.html` | регистрация подтверждается SAMR и Beijing News; черновик `articles/cnpc-unitree-xiongan-joint-venture.ru.md`; публикация фиксирует план исследований, не действующее внедрение или измеренный пилот. Локальный draft gate направил статью на ручную проверку из-за опубликованного плана Hongshan/Unitree; это отдельное событие, дубля нет |
| 22 | KR | Seoul Facilities Corporation и Hanyang University: совместная разработка AI-робота для уборки снега | `https://www.sisul.or.kr/open_content/main/bbs/bbsMsgDetail.do?bcd=report&msg_seq=1017` | страница учреждения датирована 2026-12-03, текст и Yonhap — 2026-12-04; 900 млн вон господдержки подтверждены Newsis; черновик отмечает, что площадки лишь рассматриваются и результатов пилота нет; подписать соглашение планировали 7 декабря |
| 23 | KR | Коммерческая эксплуатация роботов Dilly для доставки Baemin B Mart в Сеуле | `https://www.news1.kr/industry/distribution/6372400` | публикация News1 датирована 2026-12-02 и описывает работу роботов на месте; эксплуатационные цифры — со слов Woowa Brothers, 99,2% относится к дистанции без удалённого вмешательства, а не к доле автономно выполненных заказов; доставка до дверей пока планируется; архивный поиск без совпадений; черновик `articles/baemin-dilly-seoul-delivery-robot-operations.ru.md` |
| 24 | KR | Mubin и Robotis: набор данных движений для обучения гуманоидов | `https://en.edaily.co.kr/news/eda202612045188/` | Edaily и beSUCCESS датированы 2026-12-04; описан план собрать данные и проверить обучение, завершённых тестов и измеренных результатов нет; архивный поиск без совпадений; черновик `articles/mubin-robotis-humanoid-training-data.ru.md` |
| 25 | JP | Shimizu Construction и XNOVA разработали Robo Buddy Crew для обхода стройплощадок | `https://www.shimz.co.jp/company/about/news-release/2026/2026050.html` | Shimizu, 2026-12-01, сообщает о разработке четвероногого автономного робота и планируемом первом внедрении до конца года; XNOVA отдельно подтверждает совместную работу и описание задач. Архивная дедупликация пройдена по событию; черновик `articles/shimizu-xnova-robo-buddy-construction-patrol.ru.md` не выдаёт запланированное внедрение или заявленные возможности за измеренный результат |
| 26 | SG | YYForce: гуманоид-консьерж Six Seven для Novotel Singapore on Stevens | `https://ir.yyforce.ai/news-releases/news-release-details/yyforce-nasdaq-yfor-launches-trained-humanoid-robot-hotel` | официальный релиз датирован 2026-11-24 и говорит, что Six Seven будет внедрён в Novotel, но не указывает дату запуска и не сообщает о фактической эксплуатации или результатах. Дата вне текущего семидневного окна; оставить в наблюдении и проверять запуск по новому источнику, черновик сейчас не создавать. Отличать от отдельной коммерческой флотилии 11 сервисных роботов YYForce, а не сливать события по имени отеля |
| 27 | TW | 和技精密: роботизированная загрузка бумажных рулонов для оборудования печати и тиснения | `https://www.pmc.org.tw/tw/news/show.aspx?kind=15&num=2662` | PMC опубликовал материал 2026-12-03 о проекте, представленном 25 ноября. Экстракт страницы прошёл локальный парсер: 2 734 слова, дата проверена на странице. PMC как исполнитель проекта сообщает о проданной европейскому клиенту первой системе и переходе с двух операторов на одного; разгрузка ещё тестировалась, замеры производительности и безопасности не приведены. Сверка локального архива по событию прошла; черновик `articles/heji-precision-robotic-roll-loading-taiwan.ru.md` сохраняет атрибуцию и ограничения источника |
| 28 | SG | Первый отчёт LTA об эксплуатации и безопасности автономных автомобилей | `https://www.lta.gov.sg/content/ltagov/en/newsroom/2026/12/news-releases/launch-of-autonomous-vehicle-pulse-report-to--track-deployment-a.html` | LTA датировало релиз 2026-12-04: 30 одобренных AV прошли около 189 300 км автономно за январь–сентябрь. В первичном AV Pulse Report пять логистических машин Zelos (SingPost, Grocery Logistics of Singapore, DHL) прошли 5 100 км, а уборочная машина Chye Tiam — 600 км; LTA отмечает, что данные предоставлены операторами и актуальны на 30 сентября. Отчёт описывает семь инцидентов; после тестовых эпизодов Grab и ComfortDelGro вводили ограничения на отдельных участках. CNA независимо подтверждает публикацию и общие данные. Локальная event-level проверка не нашла дубля; черновик `articles/singapore-autonomous-vehicle-pulse-report-2026.ru.md` не трактует пробег как доказательство производительности и различает отсутствие травм/гибели от наличия инцидентов |
| 29 | JP | Два робота Kawasaki FORRO перевозят лекарства и образцы в больнице Ина | `https://ina-dani.net/Topics/detail/?id=69712` | Ina Valley Net датировала материал 2026-12-01; независимый региональный телеканал abn подтвердил два FORRO, грузоподъёмность 30 кг и начало полной эксплуатации 2 декабря. До марта 2027 года запланирован полный переход с устаревшей рельсовой системы; фактические показатели эксплуатации и эффекта не опубликованы. Поиск по локальному архиву совпадений не дал; черновик `articles/ina-central-hospital-forro-robots.ru.md` отделяет план от достигнутого результата и не использует неподтверждённые оценки экономии |
| 30 | KR | Первый серийный MobED передан KORAD для пилота на объекте радиоактивных отходов | `https://org.hyundai.com/worldwide/en/newsroom/detail/0000001312` | Hyundai датировала первичный материал 2026-11-30; The Korea Times независимо подтверждает передачу и пилот. Робот с тепловизором и датчиками воздуха должен проверять объект в Кёнджу в программе много-роботной эксплуатации, поддержанной KIRIA и возглавляемой Clobot. Архив события не содержит; черновик `articles/hyundai-mobed-korad-radioactive-waste-site.ru.md` не заявляет измеренную эффективность или уже достигнутый эффект безопасности |
| 31 | JP | UEC, Chugai Technos и ATR испытали водяную гидравлическую руку для дистанционного захвата | `https://www.uec.ac.jp/about/publicity/news_release/2026/pdf/20261204_8137.pdf` | UEC датировала первичный релиз 2026-12-04; arXiv подтверждает доклад, принятый на Humanoids 2026. Архивная сверка не нашла совпадения; черновик `articles/uec-water-hydraulic-remote-robot-hand.ru.md` отделяет демонстрации от эксплуатации, указывает, что 144 Н измерены при 7,5 МПа выше проектных 5 МПа, а тест с яйцом не был контролируемым сравнением |

## 6. Что улучшить в `asia-lane`

The base language lane in `scripts/asia-lane.mjs` uses `lang: ja|zh` for Japan and China. The separate country-scoped regional lane is implemented and its current status is recorded below:

- [x] Separate country-scoped Google News queries in `scripts/sources-regional.json`.
- [x] Cap 60 with round-robin selection; baseline run retained 6–7 candidates per country.
- [x] Resolve Google News discovery URLs to publisher URLs before article extraction; record resolved publisher URLs in the run report.
- [x] Triage candidates against the archive by story, across regional and language lanes.
- [x] Record retry metadata; all nine feeds succeeded on the first attempt in the 2026-12-04 run.

The regional discovery lane is now implemented. Candidate relevance, publisher resolution, story deduplication and article quality remain review steps for each run.

## 7. Гейты

- [x] Japanese/Chinese language feed is isolated from other languages and country runs: `asia-lane.mjs` selects only `ja`/`zh`; date-stamped output stems include the lane and selected country codes so same-day runs cannot overwrite one another.
- [ ] Дата у HTML-лент подтверждается на странице статьи, а не по позиции.
- [ ] Для Google News сначала раскрывается издатель, потом парсится тело.
- [ ] Не писать статью из выставочного анонса без работающего продукта.
- [ ] Для Индии, Индонезии и Филиппин проверять локальность сюжета.
- [ ] Теги — из `src/shared/config/productTags.ts`.

## 8. Coverage reporting and closure

- [ ] Report qualifying stories by country with a stated date range; zero qualifying stories remains a coverage gap/watchlist item, not a reason to lower the editorial bar or manufacture an article quota.
- [x] `asia-lane` covers both ja/zh and country-scoped queries through the separate regional feed file.
- [ ] The 40% archive share is an indicative portfolio benchmark, not an article or country acceptance quota. Baseline: 32 of 111 article files for 2026-03-24–2026-11-28 (101 published, 10 drafts), classified approximately by `source_url` host. For the March 31, 2027 snapshot, use the inclusive `date` range 2026-03-24–2027-03-31; denominator is all unique `.ru.md` article files in that interval, including drafts to match the baseline, and report draft/published counts separately. Keep this host-based share distinct from qualifying story coverage by event country.
- [x] Archive `source_url` scan found no articles sourced directly from `news.google.com`; discovery links are not used as article sources.

## 9. Свежий прогон регионального lane (2026-12-04)

- [x] Добавлен отдельный набор country-scoped Google News запросов в `scripts/sources-regional.json`; основной `scripts/sources.json` не изменён.
- [x] Прогнаны IN, MY, SG, TW, TH, ID, PH, IL и TR: 563 кандидата до общего cap 60; все девять лент ответили с первого прохода.
- [x] Story triage оставил 58 сюжетов из 60 кандидатов; ссылка на Google News сама по себе не стала источником статьи.
- [x] Для Индонезии подготовлен локальный черновик об операциях с SHURUI у шести пациентов Primaya Hospital Kelapa Gading. Warta Ekonomi подтверждает число пациентов и разбивку случаев; установка системы сверена с сообщением Primaya.
- [x] Offline product audit completed: `медицина`, `Индонезия` and `хирургические роботы` have no match; the only broad `робототехника` match is an unrelated draft Spot listing. Do not attach it or add a purchase block.
- [ ] Проверить остальные страновые сюжеты по первоисточникам и локальности; список рассмотренных кандидатов и URL — `docs/research/asia-lane-2026-12-04.md`.

Подробности измеренного прогона и пределы проверки записаны в `docs/research/asia-lane-2026-12-04.md`.

## 10. Taiwan follow-up (2026-12-04)

The focused discovery and extraction run is recorded in `docs/research/asia-taiwan-2026-12-04.json`. ASUS's December 3 release says its robot collaboration will be shown through an NVIDIA Isaac Sim virtual hospital at Healthcare+ Expo; it does not establish a live robot deployment. The release's statement that its healthcare applications reach 100+ hospitals and clinics is not a robotics deployment figure. The other same-day hospital-companion-robot article is explicitly Brand Lab/sponsored coverage and extraction returned an interstitial. No candidate met the local deployment and source-quality gates, so no Taiwan draft was created.

## 11. Malaysia follow-up (2026-12-04)

The Chin Hin Group Property deployment is a fresh local lead: a delivery robot at Menara Chin Hin operates with the building elevators. Mitsubishi dates the advance installation to September; the broader packaged service is planned for April 2027. The local archive has no matching story and the local draft remains for editorial review. Duplicate checks use the local archive only; unpublished WordPress status is not a gate.

## 12. India follow-up (2026-12-04)

The Bhupat and Jyoti Mehta Family Foundation's announcement dated 2026-11-24 says it plans to develop capacity for about 6,000 students across programmes at multiple IITs over eight to ten years, with first cohorts expected in 2027. Its breakdown is 5,000 places in Robotics and Physical AI (2,500 BTech, 1,200 master's, 1,300 PhD) and 1,000 in Space Engineering and Technology. The foundation does not name participating IITs or give institute-level seat allocations. Treat these as planned academic opportunities, not seats already open or robotics deployments.

Indian Express (2026-11-26) independently reported the plan and the missing institute allocations. India Today (2026-12-02) added that discussions over participating institutions and allocations were still ongoing. Sources: [Foundation announcement](https://mehtafamilyfoundation.org/mehta-family-foundation-announces-initiative-to-build-indias-next-generation-of-talent-in-robotics-physical-ai-and-space-technology/), [Indian Express](https://indianexpress.com/article/education/mehta-family-foundation-iits-6000-seats-robotics-physical-ai-space-technology-2027-jee-main-advanced-10976380/), [India Today](https://www.indiatoday.in/education-today/news/story/iit-look-beyond-placements-deep-tech-push-mehta-foundation-6000-robotics-ai-space-opportunities-jeemain-3051887-2026-12-02).

The local archive has no matching event. This is a plan rather than an operating deployment, so keep it in observation and do not start an article draft. Duplicate checks use the local archive only.

## 13. Philippines follow-up (2026-12-04)

The DOST-PCHRD publications archive lists the LISA hospital-service-robot policy brief on 2026-12-03. The four-page primary document is by University of Santo Tomas / DOST-PCHRD-affiliated authors and reports simulated work-sampling/time-study scenarios: 98% productivity in the one-patient scenario and 95% in the two-patient scenario. It explicitly says the results are preliminary and not established performance under routine hospital operations; manual interventions and technical adjustments occurred. Its policy recommendation is to establish controlled pilot sites with hospital agreements, not to announce a new live deployment. Source: [DOST-PCHRD policy brief](https://www.pchrd.dost.gov.ph/wp-content/uploads/2026/12/GUIDING-THE-USE-OF-SERVICE-ROBOTS-IN-PHILIPPINE-HOSPITALS-POLICY-RECOMMENDATIONS-FROM-THE-LISA-ROBOT-PROJECT.pdf).

The local archive has no matching article. The LISA performance figures are simulated and authors recommend controlled pilots; keep the candidate in observation and do not report the scores as real-world deployment performance. Duplicate checks use the local archive only.


## 14. Thailand and Türkiye follow-up (2026-12-04)

Thailand: DEEP Robotics announced on 2026-11-29 that an X30 quadruped performs daily inspections at 200 checkpoints in Filling Area 3 of Nestlé's Rayong factory. The company-released account describes gauge reading, thermal scans, acoustic leak detection and timestamped checkpoint records. It also claims reduced staff time, but gives no measured reduction or independently verified maintenance/safety outcome. The named source is a DEEP Robotics release distributed through ACCESS Newswire; no Nestlé statement was located. Treat the customer, deployment and performance details as company-reported. Source: [DEEP Robotics release via ACCESS Newswire](https://www.accessnewswire.com/newsroom/en/industrial-and-manufacturing/deep-robotics-robot-dog-automates-200-inspection-points-at-nestle-fact-1522614).

The published-check script found no local archive match (`fresh`, no covered pair). A local Russian draft is saved as `articles/deep-robotics-x30-nestle-rayong-inspection.ru.md`. The release provides no Nestlé statement or measured outcome, so keep labor-time and safety benefits attributed to the company.

Türkiye: the Nov 23 ministry call reported by Anadolu Agency offers 50% grant support for industrial humanoid development, with applications through Dec 31, 2026. This is a current policy/program announcement, not a robot deployment or demonstrated factory result. Keep Türkiye open for deployment reporting; do not treat the grant call as a qualifying implementation story. Source: [Anadolu Agency](https://www.aa.com.tr/en/turkiye/turkiye-opens-grant-call-to-develop-humanoid-robots-for-industry/4134335).

## 15. Israel follow-up (2026-12-04)

The latest qualifying deployment found in this focused search is Gix Internet's 2026-11-17 report that an Ottonomy autonomous delivery robot entered operational service at Sheba Medical Center. The release was filed with the U.S. SEC and includes a quote from Sheba's Head of Innovation. It describes a multi-vendor fleet coordinated by deliverz.ai, but does not state how many robots are in the fleet, which tasks the new Ottonomy unit performs, or provide measured delivery/productivity outcomes. Treat the deployment and operational details as company-reported; do not claim independent performance results. Source: [Gix Internet SEC filing](https://www.sec.gov/Archives/edgar/data/1782265/000149315226052829/ex99-1.htm).

The deployment is 17 days old as of this search. Focused searches found no newer article-grade Israel deployment; a Nov 30 AI-factory infrastructure announcement mentions robotics as one area of future support but does not describe a robot deployment. The published-check script matched no local article by source URL, slug or title (`fresh`, no archive match). A local draft is saved as `articles/ottonomy-sheba-medical-center-israel.ru.md`; it remains unpublished.

## Product check for the 2026-12-04 Primaya draft

The offline product audit found no suitable published product for this story. `медицина`, `Индонезия` and `хирургические роботы` have no product match; the only match for broad `робототехника` is a draft Boston Dynamics Spot listing, which is unrelated to surgical robotics. Do not attach that product or add a purchase block. Keep the article as a draft for editorial review.

## Second regional rerun (2026-12-05)

All nine country feeds (IN, MY, SG, TW, TH, ID, PH, IL, TR) returned 595 items; cap 60, no retries. Triage left 53 story clusters, 59 dated within Nov 29–Dec 5, 3 archive matches, and 40 shortlisted. Manual cross-run/event checks confirmed that the Turkish report of 100 MCBÜ robot-assisted operations repeats the Dec 4 Hafsa Sultan draft, and the AIIMS result repeats the Dec 5 India draft. The fresh ARDIA/WEGO MoU reports planned training centres for 2027 and local manufacturing for 2028; it describes plans, not an active deployment, so keep it on watch. Sidrap's award report mentions a school robotics programme but gives no deployment detail or outcomes. No new draft passed the local-event and evidence gates. No source-list change was warranted by this run. The previous tool invocation used a future date argument by mistake; local artifacts have been renamed and triage recomputed with the actual Dec 5 run date under `docs/research/candidates-asia-country-rerun-2026-12-05*` and `docs/research/asia-triage-country-rerun-2026-12-05.json`.

## Japanese / Chinese language-lane baseline (2026-12-05)

The separate `ja`/`zh` run fetched 558 items, retained 60 under the cap, and needed no retries. Triage produced 58 story clusters; 10 matched the local published archive and 40 entered the shortlist. No new draft was selected. A raw-pool Iris Ohyama / NTT West joint-validation lead resolves to the [NTT West primary release](https://www.ntt-west.co.jp/news/2611/261116a.html), dated Nov 16 on the source page. Its date is outside the Nov 29–Dec 5 freshness window, so keep it as a watch lead only. This baseline does not close the January repeat-run item. Local run data is ignored under `docs/research/candidates-ja-zh-2026-12-05*` and `docs/research/ja-zh-triage-2026-12-05.json`.

After correcting entity-only cross-language archive matches, the same capped set re-triaged to 58 stories: three strong archive matches, seven manual-review leads retained in the pool, and 55 shortlisted stories. The two multi-source clusters were both same-event retellings (PUDU D5 and the robotics expo). Manual review found Tesla to be a genuine repeat among the seven leads; the other leads were false matches, stale, or outside regional scope. Qiyuan OneModel, the China robotics-trends item and Vicarious Surgical remain the three confirmed archive matches. These updated counts supersede the initial automated archive-match count above; no candidate was suppressed solely because it shared a company name.

## Japan and China story review (2026-12-05)

The first archive matcher treated a shared company name as a duplicate even when the underlying event differed. The Dec 5 manual review separated same-company events and same-event retellings. A Mitsubishi Estate / TMIP pilot with AGIBOT A3 Ultra and G2 began in the company's Tokyo office; warehouse work is a planned later stage, and no measured results have been published. The Russian draft `articles/mitsubishi-estate-agibot-humanoid-cargo-pilot.ru.md` is ready for editorial review.

CNPC Kunlun Manufacturing, Unitree and Beijing Fanjie registered a joint venture in Xiong'an for embodied-AI development with oil-and-gas applications. The registration and named organizations are corroborated by the Xiong'an portal, SAMR and Beijing News. Sources describe intended R&D, not an operating deployment or measured pilot; draft `articles/cnpc-unitree-xiongan-joint-venture.ru.md` preserves that distinction. The local archive gate flagged the published Hongshan/Unitree investment program for manual review because the stories share Unitree; the program and the Xiong'an joint-venture registration are different events, so the review is cleared as a false positive.

Qualcomm's Japan Robotics Center opening event drew named partners, but the physical facility was still expected in early 2027; watch for operating research results. KDDI's 2030 target of 1,000 robots is an ambition, not deployment evidence. A Unitree retail roundup lacked a primary source. None of these passed the current article gate. Keep the candidate classifier's entity-only cross-language matches in manual review rather than marking them covered automatically.

The separate Shimizu Construction / XNOVA item is a distinct event from Mitsubishi Estate / AGIBOT: Shimizu's own Dec 1 release describes a purpose-built four-legged site patrol robot and a planned first site introduction before year-end. XNOVA's same-day release corroborates the development partnership. A local archive search found no matching event. Draft `articles/shimizu-xnova-robo-buddy-construction-patrol.ru.md` attributes system capabilities and gives no unreported field-performance results.

## Third country-scoped rerun (2026-12-06)

All nine feeds (IN, MY, SG, TW, TH, ID, PH, IL, TR) returned 595 items in the recovered, lane-specific run; all answered on the first pass. The round-robin cap retained 60. Triage for Nov 30–Dec 6 produced 53 story clusters, 58 in-window entries, no exact archive matches and no archive-review cases; the shortlist contains 40.

No new candidate passed the combined regional, freshness, source and editorial gates. The India Continental Controls / Micropolis UGV deal is the same planned prototype contract already on BRICS watch row 23, with no delivery or commissioning result. The Indonesia ARDIA / WEGO item repeats the Dec 4 MoU for future centres and manufacturing. The Turkish KOÜ item focuses on a future ship-based telesurgery goal; the research paper it references is dated Nov 25 on Springer, outside this run's seven-day window, and describes dockside simulations rather than patient surgery. Other prominent results were funding, product pricing, competitions, demonstrations or non-local stories. No source was validated for addition to the feed configuration. Country candidates are in `docs/research/candidates-asia-2026-12-06-country-id-il-in-my-ph-sg-th-tr-tw.json`; country triage is `docs/research/asia-triage-country-rerun-2026-12-06.json`.

## Separate Japanese / Chinese rerun (2026-12-06)

The 10 `ja`/`zh` feeds returned 556 items; the lane cap retained 60. Triage for Nov 30–Dec 6 produced 59 story clusters, all 60 candidates in-window, three published-archive matches and eight entity-only archive reviews; the shortlist contains 40. The three published matches are Qiyuan OneModel, the China robotics-trends article and the Da Vinci robotics startup bankruptcy report. Manual review resolved PUDU D5 as the same glacier-expedition story already in the local draft and Tesla's Q3/Optimus item as the same Q3 report already published. The other six matches are entity-only collisions or out-of-scope/stale results: an unrelated U.S. Asylon contract, an unresolved Google News Gemini retelling, unrelated OpenAI/Anthropic items, an undated 2025 Quasi delivery report, and a broad Science Robotics anniversary review. No fresh local deployment or measured pilot passed the gates; Yaskawa and NSK product announcements do not establish operating results. No source-list changes were warranted. Raw candidates and metadata: `docs/research/candidates-asia-2026-12-06-ja-zh*`; triage: `docs/research/asia-triage-ja-zh-rerun-2026-12-06.json`.

## 17. India follow-up (2026-12-06)

Tamil Nadu DIPR press release No. 1144 is dated Nov 30 and confirms an MoU with Intuitive for a proposed manufacturing facility at SIPCOT Medical Devices Park in Oragadam. The release states proposed investment above ₹820 crore over five years and planned initial production of da Vinci 5 systems; it does not give a construction schedule or commissioning date. Business Standard independently reports the agreement and says operation is expected in 2028; Reuters also reports the MoU and cautions that investment agreements do not prove capital spending. Local archive search found one da Vinci 5 result, the unrelated Nov 28 installation at Jakarta's Harapan Kita hospital. Draft `articles/intuitive-tamil-nadu-da-vinci-manufacturing-mou.ru.md` passed local event dedupe and is explicitly about a plan, not an operating plant or clinical deployment. DIPR is recorded for manual discovery; no automated feed/parser was tested.

## 16. Taiwan follow-up (2026-12-05)

PMC's Dec 3 report on 和技精密's paper-roll loading system is fresh within the seven-day window and comes from the center that executed the government-supported development project. The on-page account says a European customer bought the first machine and the loading task now takes one worker instead of two. It also says unloading remains under test and gives no measured productivity or safety results. The parser extracted 2,734 words and confirmed the page date. Local event-level archive dedupe found no match. Draft `articles/heji-precision-robotic-roll-loading-taiwan.ru.md` keeps the project details attributed to PMC and distinguishes reported operation from measured outcome. No additional feed source was needed from this single case.


## Early ja/zh and regional cross-list - 2026-12-12

The 10 Japanese/Chinese publishers returned 554 candidates; the lane cap retained 60 and no publisher retry was needed. Review used the rolling window 2026-11-12 through 2026-12-12. The joint regional candidate and archive counts are in `docs/plans/2026-december-and-q1-2027.md`; they are not assigned to a single country.

- Added three unpublished Japan drafts: [NSK QDD actuators](../../articles/nsk-humanoid-qdd-actuators-2026.ru.md) (Nov 26; 796-word primary body; market launch remains a target), [Yaskawa MOTOMAN NEXT](../../articles/yaskawa-motoman-next-dual-arm-ai-robot.ru.md) (Dec 1; 740-word primary body; sales have begun), and [Mitsui Fudosan / SEQSENSE SQ-2](../../articles/iris-ohyama-sq2-security-deployment-mitsui-fudosan.ru.md) (Dec 10; 1,677-word primary body; deployment is planned across eight sites). Each passes the local draft duplicate gate.
- China Guohua and Indonesia Mitra Keluarga are cross-listed from the BRICS pool, not counted as separate stories.
- No generic product tags were added: none of these exact story subjects matched a published catalog item. No source-list change or product slot influenced selection.


Country tally for new drafts in this Dec 12 batch (2026-11-12 to 2026-12-12 window): Japan 3 (NSK, Yaskawa, Mitsui Fudosan/SEQSENSE); China 1 (Guohua, cross-listed); Indonesia 1 (Mitra Keluarga, cross-listed); no other new country drafts were added in this batch. Counts are by event country and count shared stories once; they do not replace the cumulative qualifying-coverage report.
