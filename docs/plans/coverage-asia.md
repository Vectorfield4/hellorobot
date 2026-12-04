# Покрытие Азии: чеклист и план по робототехнике

Срез: **2026-11-28**. Режим: только файлы — без `git commit` и без публикации в WordPress.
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

## 2. Текущее состояние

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
- [ ] проверить первоисточник (статья/пресс-релиз университета), а не пересказ
- [ ] следующий сюжет: Donut Robotics cinnamon 1 — только если есть новый факт
- [ ] вести глоссарий ja: 具身智能, 出货量

### Южная Корея
- [x] Google News ko, Rainbow Robotics
- [x] 2 статьи
- [ ] проверить Hyundai/Atlas, Rainbow Robotics, Doosan как источники кейсов
- [ ] следующий сюжет: внедрение, а не демонстрация

### Вьетнам
- [x] EVS Robot — `https://www.evsint.com/feed`
- [x] 2 статьи
- [ ] проверить VinRobotics, FPT, Viettel как локальные источники
- [ ] не считать EVS единственным лицом вьетнамской робототехники

### Индия
- [ ] Inc42 — 200, 24 записи, 0 роботов в окне
- [ ] Analytics India Magazine — 200, 50 записей, 1 робот
- [ ] The Hindu Tech, Economic Times — 200, 0 роботов в окне
- [ ] Google News IN: `q=robotics+India`, `hl=en-IN`, `gl=IN` — 200, 100 записей
- [x] сюжет: Humyn Labs — $47 млн на данные для роботов (18.11.2026)
- [x] сюжет проверен 2026-12-04: Mehta Family Foundation и несколько IIT планируют нарастить академическую вместимость примерно на 6 000 студентов за 8–10 лет; около 5 000 мест относятся к Robotics / Physical AI, 1 000 — к космическим технологиям. Первые наборы ожидаются в 2027 году. Не выдавать план за уже открытые места или действующую программу конкретного IIT.
- [ ] статья: Humyn Labs — в очереди (пересечение с БРИКС)

### Малайзия
- [x] сюжет: Telekom Malaysia + AGIBOT + Swancor (27.11.2026)
- [x] Google News MY discovery run completed; The Star's direct RSS is unavailable, so the article uses Telekom Malaysia's primary release.
- [x] Черновик `articles/telekom-malaysia-agibot-swancor-robotics.ru.md` готов; локальный story-dedupe gate пройден.
- [x] Offline product audit found no suitable published item; do not attach the unrelated draft Spot listing or add a purchase block.
- [ ] Chin Hin robot-elevator deployment reported 2026-12-04; local archive and public WordPress searches found no published match, but `status=any` is forbidden (401), so unpublished drafts/private posts remain unchecked. Local draft `articles/chin-hin-keenon-robot-elevator-malaysia.ru.md` is saved; complete authenticated event dedupe before publication. No matching product exists, so do not add a purchase block.
- [ ] проверить MEIHA (Malaysia Embodied Intelligence & Humanoid Association) как источник

### Сингапур
- [x] Tech in Asia — 403; CNA — 200, 0 записей в RSS
- [x] Google News SG — 200, 100 записей; региональный прогон 2026-12-04 выполнен
- [x] Свежий локальный поиск выполнен 2026-12-04; ни один результат не прошёл одновременно проверку даты, содержания и качества источника. Подробности: `docs/research/asia-singapore-2026-12-04.json`.
- [ ] низкий приоритет до появления сюжета

### Тайвань
- [x] DigiTimes — 403
- [x] Google News TW: `q=機器人`, `hl=zh-TW`, `gl=TW` — 200, 100 записей; региональный прогон 2026-12-04 выполнен
- [x] Свежий локальный поиск выполнен 2026-12-04; ASUS сообщает о робот-координации только в симуляции выставочной виртуальной больницы, а материал о больничном роботе помечен как sponsored и не извлёкся. Отчёт и ссылки: `docs/research/asia-taiwan-2026-12-04.json`.
- [ ] искать Foxconn, Quanta, Delta как производителей компонентов и роботов
- [ ] низкий приоритет: много образовательных и спортивных сюжетов

### Таиланд
- [ ] Bangkok Post — 200, 0 записей в RSS
- [ ] Google News TH — 200, 100 записей
- [ ] искать BOI, промышленные парки, автопром
- [ ] низкий приоритет

### Индонезия
- [ ] Katadata — 200, 25 записей, 0 роботов; Tek.id — 200, 0 записей
- [ ] Google News ID: `q=robotik`, `hl=id`, `gl=ID` — 200, 100 записей
- [ ] сюжеты пока образовательные; ждать фабрику или внедрение
- [ ] низкий приоритет (пересечение с БРИКС)

### Филиппины
- [ ] Rappler — 200, 10 записей, 0 роботов
- [ ] Google News PH — 200, 100 записей
- [x] свежий первичный источник найден 2026-12-04: DOST-PCHRD опубликовал 3 декабря policy brief о LISA, логистическом роботе для больниц. Результаты 98% / 95% относятся только к симулированным сценариям; документ рекомендует контролируемые пилоты и прямо не подтверждает работу в обычных условиях больницы.
- [ ] authenticated event dedupe unpublished WordPress posts; не создавать черновик до проверки.

### Израиль
- [ ] Calcalist Tech — 404
- [ ] Google News IL — 200, 100 записей
- [ ] искать локальные стартапы: хирургия, дроны, сельское хозяйство
- [ ] средний приоритет: сильная робототехническая сцена

### Турция
- [ ] Daily Sabah — 200, 0 записей в RSS
- [ ] Google News TR: `q=robotik`, `hl=tr`, `gl=TR` — 200, 100 записей
- [ ] искать промышленные и оборонные кейсы, но без военной повестки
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
| 2 | JP | лицо робота с 65 искусственными мышцами | `https://xab.info/en/posts/university-of-tokyo-robot-human-face-65-muscles` | ⬜ к проверке первоисточника |
| 3 | IN | Humyn Labs: $47 млн | `https://techcrunch.com/2026/11/18/accel-backs-indias-humyn-labs-to-supply-training-data-needed-by-u-s-robotics-ai-developers/` | ⬜ к статье |
| 4 | TW | Foxconn/Quanta/Delta: роботы и компоненты | Google News TW, ссылку раскрыть | ⬜ искать |
| 5 | SG | складская и портовая робототехника | Google News SG | ⬜ искать |
| 6 | IL | хирургия, дроны, агро | Google News IL | ⬜ искать |
| 7 | TR | промышленные кейсы | Google News TR | ⬜ искать |
| 8 | TH | автопром и BOI | Google News TH | ⬜ искать |
| 9 | ID | фабрика или внедрение | Google News ID | ⬜ искать |
| 10 | PH | дополнительное локальное внедрение, если появится | Google News PH | ⬜ искать; LISA brief в строке 12 |
| 11 | IN | IIT / Mehta Family Foundation: план Robotics и Physical AI | `https://mehtafamilyfoundation.org/mehta-family-foundation-announces-initiative-to-build-indias-next-generation-of-talent-in-robotics-physical-ai-and-space-technology/` | 🟨 источники проверены; event dedupe по непубличным WP статусам перед локальным черновиком |
| 12 | PH | DOST-PCHRD: исследование LISA и рекомендации по пилотам в больницах | `https://www.pchrd.dost.gov.ph/wp-content/uploads/2026/12/GUIDING-THE-USE-OF-SERVICE-ROBOTS-IN-PHILIPPINE-HOSPITALS-POLICY-RECOMMENDATIONS-FROM-THE-LISA-ROBOT-PROJECT.pdf` | 🟨 первичный документ и дата проверены; event dedupe по непубличным WP статусам до черновика |

## 6. Что улучшить в `asia-lane`

The base language lane in `scripts/asia-lane.mjs` uses `lang: ja|zh` for Japan and China. The separate country-scoped regional lane is implemented and its current status is recorded below:

- [x] Separate country-scoped Google News queries in `scripts/sources-regional.json`.
- [x] Cap 60 with round-robin selection; baseline run retained 6–7 candidates per country.
- [x] Resolve Google News discovery URLs to publisher URLs before article extraction; record resolved publisher URLs in the run report.
- [x] Triage candidates against the archive by story, across regional and language lanes.
- [x] Record retry metadata; all nine feeds succeeded on the first attempt in the 2026-12-04 run.

The regional discovery lane is now implemented. Candidate relevance, publisher resolution, story deduplication and article quality remain review steps for each run.

## 7. Гейты

- [ ] Японские и китайские ленты не конкурируют с англоязычными за один cap.
- [ ] Дата у HTML-лент подтверждается на странице статьи, а не по позиции.
- [ ] Для Google News сначала раскрывается издатель, потом парсится тело.
- [ ] Не писать статью из выставочного анонса без работающего продукта.
- [ ] Для Индии, Индонезии и Филиппин проверять локальность сюжета.
- [ ] Теги — из `src/shared/config/productTags.ts`.

## 8. Definition of done

- [ ] у каждой из пяти стран «второго эшелона» (IN, MY, SG, TW, IL) есть хотя бы одна статья;
- [x] `asia-lane` покрывает не только ja/zh, но и страновые запросы through the separate regional feed file;
- [ ] доля Азии в архиве выше 40% (сейчас 32 из 111);
- [x] Архивный `source_url` scan found no articles sourced directly from `news.google.com`; discovery links are not used as article sources.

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

The Chin Hin Group Property deployment is a fresh, locally reported lead: a delivery robot at Menara Chin Hin operates with the building's elevators. Mitsubishi's release dates the advance installation to September; the broader packaged service is planned for April 2027. Local archive and public WordPress searches by exact slug, Keenon, Menara Chin Hin and One Beat Unit found no published match. A `status=any` query returned 401, leaving unpublished WordPress drafts/private posts unchecked. The local draft remains unpublished until authenticated event dedupe is complete; the catalog contains no Keenon/Butlerbot product, so it has no purchase block. Research details and source links are in `docs/research/asia-lane-2026-12-04.md`.

## 12. India follow-up (2026-12-04)

The Bhupat and Jyoti Mehta Family Foundation's announcement dated 2026-11-24 says it plans to develop capacity for about 6,000 students across programmes at multiple IITs over eight to ten years, with first cohorts expected in 2027. Its breakdown is 5,000 places in Robotics and Physical AI (2,500 BTech, 1,200 master's, 1,300 PhD) and 1,000 in Space Engineering and Technology. The foundation does not name participating IITs or give institute-level seat allocations. Treat these as planned academic opportunities, not seats already open or robotics deployments.

Indian Express (2026-11-26) independently reported the plan and the missing institute allocations. India Today (2026-12-02) added that discussions over participating institutions and allocations were still ongoing. Sources: [Foundation announcement](https://mehtafamilyfoundation.org/mehta-family-foundation-announces-initiative-to-build-indias-next-generation-of-talent-in-robotics-physical-ai-and-space-technology/), [Indian Express](https://indianexpress.com/article/education/mehta-family-foundation-iits-6000-seats-robotics-physical-ai-space-technology-2027-jee-main-advanced-10976380/), [India Today](https://www.indiatoday.in/education-today/news/story/iit-look-beyond-placements-deep-tech-push-mehta-foundation-6000-robotics-ai-space-opportunities-jeemain-3051887-2026-12-02).

Local archive search found no matching event. Public WordPress search for `Mehta IIT robotics` returned no published post; the REST `status=any` gate remains unauthorized, so drafts and private posts are not checked. Do not start a local article draft until authenticated event dedupe is complete. This candidate may serve both the Asia and BRICS queues as one story, without duplicate publication.

## 13. Philippines follow-up (2026-12-04)

The DOST-PCHRD publications archive lists the LISA hospital-service-robot policy brief on 2026-12-03. The four-page primary document is by University of Santo Tomas / DOST-PCHRD-affiliated authors and reports simulated work-sampling/time-study scenarios: 98% productivity in the one-patient scenario and 95% in the two-patient scenario. It explicitly says the results are preliminary and not established performance under routine hospital operations; manual interventions and technical adjustments occurred. Its policy recommendation is to establish controlled pilot sites with hospital agreements, not to announce a new live deployment. Source: [DOST-PCHRD policy brief](https://www.pchrd.dost.gov.ph/wp-content/uploads/2026/12/GUIDING-THE-USE-OF-SERVICE-ROBOTS-IN-PHILIPPINE-HOSPITALS-POLICY-RECOMMENDATIONS-FROM-THE-LISA-ROBOT-PROJECT.pdf).

No matching local article was found under `articles/`; public WordPress REST search for `LISA robot Philippines` returned no published post. The `status=any` endpoint remains unauthorized, so unpublished drafts/private posts are unchecked. Keep the candidate in the research queue until authenticated event dedupe is complete. Do not write the simulation scores as real-world deployment performance.


## 14. Thailand and Türkiye follow-up (2026-12-04)

Thailand: DEEP Robotics announced on 2026-11-29 that an X30 quadruped performs daily inspections at 200 checkpoints in Filling Area 3 of Nestlé's Rayong factory. The company-released account describes gauge reading, thermal scans, acoustic leak detection and timestamped checkpoint records. It also claims reduced staff time, but gives no measured reduction or independently verified maintenance/safety outcome. The named source is a DEEP Robotics release distributed through ACCESS Newswire; no Nestlé statement was located. Treat the customer, deployment and performance details as company-reported. Source: [DEEP Robotics release via ACCESS Newswire](https://www.accessnewswire.com/newsroom/en/industrial-and-manufacturing/deep-robotics-robot-dog-automates-200-inspection-points-at-nestle-fact-1522614).

The published-check script found no local archive match (`fresh`, no covered pair). A local Russian draft is saved as `articles/deep-robotics-x30-nestle-rayong-inspection.ru.md`. The release provides no Nestlé statement or measured outcome, so keep labor-time and safety benefits attributed to the company.

Türkiye: the Nov 23 ministry call reported by Anadolu Agency offers 50% grant support for industrial humanoid development, with applications through Dec 31, 2026. This is a current policy/program announcement, not a robot deployment or demonstrated factory result. Keep Türkiye open for deployment reporting; do not treat the grant call as a qualifying implementation story. Source: [Anadolu Agency](https://www.aa.com.tr/en/turkiye/turkiye-opens-grant-call-to-develop-humanoid-robots-for-industry/4134335).

## 15. Israel follow-up (2026-12-04)

The latest qualifying deployment found in this focused search is Gix Internet's 2026-11-17 report that an Ottonomy autonomous delivery robot entered operational service at Sheba Medical Center. The release was filed with the U.S. SEC and includes a quote from Sheba's Head of Innovation. It describes a multi-vendor fleet coordinated by deliverz.ai, but does not state how many robots are in the fleet, which tasks the new Ottonomy unit performs, or provide measured delivery/productivity outcomes. Treat the deployment and operational details as company-reported; do not claim independent performance results. Source: [Gix Internet SEC filing](https://www.sec.gov/Archives/edgar/data/1782265/000149315226052829/ex99-1.htm).

The deployment is 17 days old as of this search. Focused searches found no newer article-grade Israel deployment; a Nov 30 AI-factory infrastructure announcement mentions robotics as one area of future support but does not describe a robot deployment. The published-check script matched no local article by source URL, slug or title (`fresh`, no archive match). A local draft is saved as `articles/ottonomy-sheba-medical-center-israel.ru.md`; it remains unpublished.

## Product check for the 2026-12-04 Primaya draft

The offline product audit found no suitable published product for this story. `медицина`, `Индонезия` and `хирургические роботы` have no product match; the only match for broad `робототехника` is a draft Boston Dynamics Spot listing, which is unrelated to surgical robotics. Do not attach that product or add a purchase block. Keep the article as a draft for editorial review.
