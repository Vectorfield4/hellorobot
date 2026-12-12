# Покрытие СНГ: чеклист и план

Regional editorial rule: verify the date on the publisher page, use Google News only for discovery, cite a primary source or independent confirmation, and deduplicate against the local `articles/` archive only. Unsupported items stay in observation; do not lower editorial standards to fill a country. WooCommerce, order checks, and reader/buyer interviews are out of scope.

Publication-run window: recompute one calendar month before the current date through the current date inclusive in Europe/Moscow. Older dated run notes retain the window used for those runs.

Обновлено: **2026-12-06**. Чеклист дополнен результатами CIS-прогона 13 лент, источниками для RU/KZ/UZ, повторной проверкой исходного сюжета BY на СТВ и свежим разбором источников RU. Локальные черновики не опубликованы; архивные числа относятся к дате среза ниже.
Источники правды: `scripts/sources.json`, `articles/`, `docs/article-sources.md`.

## 1. Что считаем СНГ

Рабочий список проекта — десять стран постсоветского пространства:

| Код | Страна | Примечание |
|---|---|---|
| RU | Россия | основное покрытие |
| BY | Беларусь | |
| KZ | Казахстан | также партнёр БРИКС |
| UZ | Узбекистан | также партнёр БРИКС |
| KG | Кыргызстан | |
| AZ | Азербайджан | |
| AM | Армения | ленты закрыты WAF |
| MD | Молдова | ленты отдают 404 |
| TJ | Таджикистан | только агрегатор |
| TM | Туркменистан | нет рабочих лент |

Украина в этот список не входит: проект считает её отдельным направлением, а не частью СНГ.

## 2. Базовый срез архива на 2026-11-28

| Страна | Лент в `sources.json` | Статей в архиве* | Статус | Главный пробел |
|---|---:|---:|---|---|
| RU | 4 | 3 | ✅ есть | нет отдельной ленты по промышленной робототехнике |
| BY | 2 | 0 | 🟡 слабо | нет ни одной статьи из белорусской ленты |
| KZ | 2 | 1 | ✅ есть | одна статья, нет промышленных кейсов |
| UZ | 3 | 0 | 🟡 слабо | ленты есть, статей нет |
| KG | 1 | 0 | 🟡 слабо | лента общая, робототехника редко |
| AZ | 1 | 0 | 🟡 слабо | лента общая, робототехника редко |
| AM | 0 | 0 | ❌ нет | WAF на армянских лентах |
| MD | 0 | 0 | ❌ нет | 404 на молдавских лентах |
| TJ | 0 | 0 | ❌ нет | только Google News |
| TM | 0 | 0 | ❌ нет | рабочих лент не найдено |

\* По хосту `source_url`; это приблизительный счёт, а не ручная разметка страны. Всего в архиве 111 статей, из них на российские хосты приходится 3 — это и есть главный дисбаланс: лент СНГ много, цитат из них мало.

## 3. Чеклист по странам

### Россия
- [x] Lenta.ru Наука и техника — `https://lenta.ru/rss/news/science`
- [x] iXBT.com — `https://www.ixbt.com/export/news.rss`
- [x] 3DNews — `https://3dnews.ru/news/rss/`
- [x] N+1 — `https://nplus1.ru/rss`
- [x] статьи: Сбер «Грин 2.0», «Теледроид»
- [x] источник вручную подтверждён: лента новостей Министерства инвестиций, промышленности и науки Московской области дала 0 кандидатов для штатного fetcher как по RSS `https://mii.mosreg.ru/sobytiya/novosti-ministerstva?format=rss`, так и по HTML-списку `https://mii.mosreg.ru/sobytiya/novosti-ministerstva` (2026-12-04). В `sources*.json` не добавлять до успешного извлечения; опубликованные страницы ведомства остаются пригодны для ручной проверки.
- [x] пресс-центр ТЕХНОНИКОЛЬ `https://www.tn.ru/about/press/news/` проверен как `html-list` с селектором `a[href*="/about/press/news/"]` и без селектора (2026-12-04): штатный fetcher дал 0 кандидатов в обоих вариантах. В список лент не добавлять; релевантные датированные релизы проверять вручную на сайте компании.
- [x] Локальный кейс: складской комплекс с беспилотными погрузчиками начал работу на заводе ТЕХНОНИКОЛЬ в Серпухове 2026-12-01. Первичный материал компании опубликован 2026-12-03, дата и факт запуска также подтверждены страницей министерства Московской области от 2026-12-01; frontmatter исправлен на дату публикации первичного источника — 2026-12-03. Локальный архив проверен, совпадений нет. Метрики производительности, экономии и безопасности оставлены как планы/оценки, без утверждения о достигнутом эффекте. Черновик: `articles/technonicol-serpukhov-autonomous-forklifts.ru.md`.
- [x] Фонд «Сколково», новости `https://sk.ru/news/`: 2026-12-01 опубликована запись рейтинга с конкретным кейсом текущего тестирования роботизации РЦ «Магнит» в Коломне. Проверка `html-list` штатным fetcher 2026-12-04 завершилась `fetch failed`; источник не добавлять в `scripts/sources.json`, проверять вручную до успешного прогона.
- [x] Первичный контекст «Магнита»: годовой отчёт ПАО за 2025 год, раздел «Роботизация РЦ „Коломна“», сообщает о пилоте, начатом в 2025 году, более чем 500 роботах на участке 15,5 тыс. кв. м и запланированном на 2026 год полном запуске. Это корпоративная первичная публикация для проектного масштаба; актуальный статус сверять по свежим сообщениям, отчёт сам по себе не подтверждает завершение запуска.
- [ ] отдельная лента по промышленной робототехнике (нет ни одной профильной)
- [x] GOST R 72964-2026 verified: the Rosstandart register lists order 1470-st dated 2026-11-17 and an effective date of 2027-06-01. The CSMRST publisher page is dated 2026-11-19; its 412-word body passed the source-body gate, and local archive checks found no prior story. Added the Russian draft `articles/gost-r-72964-2026-educational-robotics-safety.ru.md`.
- [ ] проверить Neiry и «голубей-биодронов» (25.11.2026) — нужен независимый источник, не только 3DNews

### Беларусь
Q1 watch: Media-Polesye's 2026-10-27 local report says two robotic BELAZ haul trucks were transporting overburden during trials at Sitnitskoye; mine-wide use is conditional on successful trials. BELAZ's official Telegram channel confirms robotic-complex tests at the site. Archive search found no match. The report is outside the seven-day window; check for a fresh test result or operating status in January/February. Do not treat the trials as completed commercial deployment.

- [x] Onliner Технологии — `https://tech.onliner.by/feed`
- [x] Dev.by — `https://dev.by/rss`
- [x] Лид для наблюдения, 2026-11-29: БЕЛТА опубликована 29 ноября и приводит данные о заявленном росте производительности на 20% при парке свыше 40 роботов, но прямо указывает эфир СТВ как источник. Текст БЕЛТА совпадает с коротким пересказом KV.by; ссылка СТВ ведёт на главную, отдельный сюжет не разрешён. Локальный архив не содержит совпадения. Независимого подтверждения и материала первоисточника объёмом от 300 слов нет; черновик не создавать.
- [x] Проверка первоисточника 2026-12-05: найдена исходная страница СТВ от 29.11.2026 17:16 — https://ctv.by/news/obshestvo/ot-umnyh-cehov-do-bespilotnyh-tramvaev-kak-roboty-i-ii-menyayut-belorusskie-zavody. Страница описывает робота-перекладчика между монтажом компонентов, тестированием и упаковкой, автоматизированный стресс-тест и заявленный рост производительности на 20%; методика и база сравнения не указаны. Совпадений в локальном архиве нет. Из-за короткого первичного материала и неподтверждённой методики показатель не представлять как измеренный эффект; оставить лид в наблюдении до независимого подтверждения или более подробного первичного материала.
- [ ] найти профильную ленту по робототехнике (Onliner и Dev.by дают IT, не роботов)
- [ ] проверить БЕЛАЗ, «Гомсельмаш», ПВТ как источники кейсов
- [ ] первая статья из белорусской ленты: сейчас ноль

### Казахстан
- [x] Kursiv Media Казахстан — `https://www.kursiv.kz/rss/`
- [x] The Astana Times — `https://astanatimes.com/feed/`
- [x] статья: правила беспилотных перевозок (27.11.2026)
- [x] Первичный источник по R&D: Комитет науки Минобрнауки РК, 2026-07-15, сообщает о программе Института механики и машиноведения им. Джолдасбекова, университета «Туран» и Allur; показаны пять мобильных/промышленных прототипов и открыт R&D-центр на площадке Allur. Утверждений о серийном внедрении или измеренных результатах нет; оставить как исследовательский Q1-лид, не как свежий декабрьский пилот.
- [ ] промышленная робототехника: QAZBOT, Astana Hub, NERO Group. Минцифры РК сообщает, что строительство комплекса QAZBOT началось 2026-08-18; Astana Times независимо описала проект 2026-08-20. На форуме QAZBOT и AgiBot обсуждали возможные отраслевые пилоты с казахстанскими компаниями, но источники не подтверждают действующий пилот, запуск производства или измеренный результат. Сюжет старше декабрьского окна; локальный архив совпадений не содержит. Проверить статус стройки и назвать оператора/площадку пилота в Q1, не создавать черновик по августовскому анонсу.
- [ ] проверить робота-проводника «Сапар» (КТЖ) как отдельный кейс

### Узбекистан
- [x] Gazeta.uz — `https://gazeta.uz/ru/rss/`
- [x] Spot.uz — `https://spot.uz/ru/rss/`
- [x] Kursiv Media Узбекистан — `https://uz.kursiv.media/feed/`
- [x] Минэкономфин Узбекистана: Eco Drip Lux использует сварочных роботов KUKA; страница опубликована 2026-12-02. Дата проверена на первоисточнике, локальный архив проверен на дубль; черновик готов. Выпуск с 20 до 70 систем в день — сообщение министерства, независимое измерение не подтверждено.
- [x] Проверка источника Минэкономфина штатным fetcher (2026-12-04): HTML-архив `/oz/imv/news/news` с селектором `a[href*='/news/view/']` вернул 0 ссылок; RSS-кандидаты `/oz/rss/news` и `/ru/rss/news` дали 0 записей. В `sources.json` не добавлять до успешного парсинга и релевантных записей; страницу Eco Drip Lux использовать как ручной первичный источник.
- [x] статус на 2026-12-04: запуск рободоставки Yandex Lavka в открытых материалах пока не подтверждён. Публикация Kursiv от 2026-11-05 со ссылкой на Yandex Uzbekistan описывает испытания и план до конца года; официальный сайт Lavka описывает обычный заказ и доставку курьерами, а newsroom Yandex Uzbekistan не содержит отдельного сообщения о запуске. Оставить наблюдением до 2026-12-31; не писать, что сервис уже запущен, без новой публикации или независимого подтверждения.
- [ ] статья: Нацгвардия испытывает ROBOPATRUL в парках Ташкента
- [ ] проверить IT Park и Центр технологий будущего в Нурафшане как источник регуляторики

### Кыргызстан
- [x] 24.kg — `https://24.kg/rss/`
- [ ] профильная лента не найдена; робототехника в общей ленте почти не появляется
- [ ] держать как watchlist, не тратить парс без сюжета

### Азербайджан
- [x] Trend.az — `https://www.trend.az/rss/`
- [ ] Caliber.az, Oxu.az, Haqqin.az закрыты WAF/403
- [ ] держать как watchlist; искать через Google News AZ

### Армения
- [ ] Itel.am, ArmInfo, Mediamax, Banks.am — 403/500, рабочий фид не найден
- [ ] Armrobotics.am жив, но последняя запись — январь 2026
- [ ] fallback: Google News AM (`q=ռոբոտ`, `hl=hy`, `gl=AM`) — 200, но выдача маленькая (3 записи)
- [ ] сюжет для фона: первая дистанционная роботизированная операция в «Славмед» (июль/сентябрь 2026) — не новость дня, только анализ
- [x] Низкая частота; страна оставлена в watchlist до появления актуального проверяемого сюжета.
- [x] Source review 2026-12-05: Armenpress High Technologies has a dated official topic page and reported the ARPI national robotics / physical-AI center launch on 2026-11-24, naming its university resources, planned laboratory and first-year enrolment. Outside the Nov 29–Dec 5 freshness window; keep as a Q1 research watch lead, not a December article. No usable topic RSS/parser was verified.

### Молдова
- [x] Moldpres RU RSS — `https://moldpres.md/config/rss.php?lang=rus` (11 items in the 2026-12-03 run)
- [ ] Moldpres sample contained no robotics story; keep feed at low weight and review only on normal CIS runs
- [ ] NOI.md — 404/403; fallback: Google News MD (`q=robotică`, `hl=ro`, `gl=MD`) — 200, but few local robotics stories
- [ ] низкий приоритет
- [x] Низкая частота; Moldova stays on the low-priority watchlist despite its working general RSS.
- [x] Source/story review 2026-12-05: the official Clasa Viitorului center page published 2026-11-30 results for four SumoBot regional finals with 218 student teams. This is educational robotics, not industrial deployment or a measured pilot. A participating school separately confirmed its teams and the Nov 24 competition date; local article archive search found no matching event. Added a caveated draft; keep Moldpres RSS low-weight because its 11-item Dec 3 sample had no robotics story.

### Таджикистан
- [ ] Sputnik TJ отдаёт 100 записей, но это общий поток с военной повесткой — в список не добавлен
- [ ] fallback: Google News TJ (`q=робот`, `hl=ru`, `gl=TJ`) — 200, но почти всё — перепечатки мировых новостей
- [ ] низкий приоритет

### Туркменистан
- [ ] рабочих лент не найдено
- [ ] низкий приоритет, только ручной поиск

## 4. Что проверено по фидам (2026-11-27)

| Издание | URL | HTTP | Записей | Робототехника в ленте |
|---|---|---:|---:|---|
| Lenta.ru Наука и техника | `https://lenta.ru/rss/news/science` | 200 | 200 | есть, но половина — военные дроны |
| iXBT.com | `https://www.ixbt.com/export/news.rss` | 200 | 50 | 1–2 на выпуск |
| 3DNews | `https://3dnews.ru/news/rss/` | 200 | 60 | самая плотная RU-лента |
| N+1 | `https://nplus1.ru/rss` | 200 | 10 | редко, зато наука и железо |
| Onliner Технологии | `https://tech.onliner.by/feed` | 200 | 18 | редко |
| Dev.by | `https://dev.by/rss` | 200 | 30 | редко, IT-повестка |
| Kursiv Media Казахстан | `https://www.kursiv.kz/rss/` | 200 | 100 | 1–2 на выпуск |
| The Astana Times | `https://astanatimes.com/feed/` | 200 | 10 | редко |
| Gazeta.uz | `https://gazeta.uz/ru/rss/` | 200 | 20 | редко |
| Spot.uz | `https://spot.uz/ru/rss/` | 200 | 20 | редко |
| Kursiv Media Узбекистан | `https://uz.kursiv.media/feed/` | 200 | 100 | редко |
| 24.kg | `https://24.kg/rss/` | 200 | 50 | редко |
| Trend.az | `https://www.trend.az/rss/` | 200 | 25 | редко |
| Moldpres RU | `https://moldpres.md/config/rss.php?lang=rus` | 200 via project fetcher | 11 | no robotics items on 2026-12-03 |

Отвалились: Kommersant (406), RoboGeek и RoboHunter (404), Hi-Tech Mail (404), Overclockers (404), BelTA (200, но 0 робототехники), Armrobotics.am (живой, но январь 2026), армянские ленты Itel.am / ArmInfo / Mediamax / Azertag / Oxu.az (403/500). Moldpres RU RSS проверен 2026-12-03 и доступен, но релевантных сюжетов в 11 записях не было. Sputnik KZ/BY/KG/TJ — общий поток, не добавлены.

## 5. Очередь статей

| # | Страна | Сюжет | Первоисточник | Статус |
|---|---|---|---|---|
| 1 | RU | Сбер: «Грин 2.0», «Юни», курьер | `https://www.ixbt.com/news/2026/11/26/roboty-vyxodiat-v-liudi-sber-predstavil-novogo-grina-akrobata-iuni-i-kurera.html` | ✅ статья в архиве |
| 2 | RU | «Теледроид» на МКС | `https://tass.ru/kosmos/28349303` | ✅ статья в архиве |
| 3 | KZ | правила беспилотных перевозок | `https://kz.kursiv.media/2026-11-27/rmnm-v-kazakhstane-zarabotali-pravila-dlya-bespilotnykh-avtomobiley` | ✅ статья в архиве |
| 4 | UZ | Eco Drip Lux: KUKA и заявленный рост выпуска с 20 до 70 систем в день | `https://gov.uz/oz/imv/news/view/255362` | готов черновик `articles/eco-drip-lux-kuka-irrigation-robots.ru.md`; цифра атрибутирована министерству, локальный архив проверен |
| 5 | UZ | Yandex Lavka: план рободоставки в Ташкенте до конца 2026 | `https://uz.kursiv.media/2026-11-05/yandex-uzbekistan` | на 2026-12-04 подтверждено только тестирование и намерение; официальный сайт услуги и newsroom не подтверждают запуск. Вернуться к проверке до 2026-12-31; черновик не создавать без факта запуска |
| 6 | UZ | Нацгвардия: ROBOPATRUL для парков | `https://uz24.uz/ru/articles/za-poryadkom-v-parkax-tashkenta-mogut-nachat-sledit-roboti` | ⬜ к проверке: итоги тендера |
| 7 | RU | ГОСТ на образовательную робототехнику | `https://ria.ru/20261119/gost-2132817173.html` | ⬜ не новость дня, только если появится продолжение |
| 8 | AM | первая дистанционная операция «Славмед» | `https://armenpress.am/ru/article/1260690` | ⬜ фон/анализ, не новость |
| 9 | BY | робототехника в Беларуси | нет свежего сюжета | ⬜ watchlist |
| 10 | KG | робототехника в Кыргызстане | нет свежего сюжета | ⬜ watchlist |
| 11 | AZ | робототехника в Азербайджане | нет свежего сюжета | ⬜ watchlist |
| 12 | BY | роботы на МПОВТ «Горизонт», заявленный рост производительности на 20% (29.11) | БЕЛТА / СТВ; публикация 1 декабря на `https://www1.ru/news/2026/12/01/bolse-pk-i-noutbukov-roboty-povysili-proizvoditelnost-minskogo-zavoda-gorizont.html` подробнее описывает перенос комплектующих и тестирование, но прямо указывает источник — СТВ; текст SB.BY также атрибутирует цифру эфиру СТВ | наблюдение; расширенный пересказ не является независимым подтверждением; первоисточник СТВ остаётся недоступным как отдельная публикация, локальный архив проверен и совпадений нет; черновик не создавать до появления первоисточника или независимой проверки |
| 13 | RU | роботизированный склад ТЕХНОНИКОЛЬ в Серпухове начал работу 1 декабря; целевые показатели отдельно атрибутированы как планы/оценки | `https://www.tn.ru/about/press/news/na-zavode-steklovolokna-tekhnonikol-v-serpukhove-zapustili-bespilotnye-pogruzchiki/`; подтверждение: `https://mii.mosreg.ru/sobytiya/novosti-ministerstva/robotizaciya-sklada-v-podmoskove-pozvolit-uvelichit-proizvoditelnost-truda-v-2-5-raza` | первичный источник датирован 2026-12-03, фронтматтер исправлен на дату публикации; запуск 2026-12-01 подтверждает министерство Московской области; локальный архив проверен |
| 14 | RU | «Магнит» тестирует роботизированный РЦ в Коломне: более 500 роботов на участке 15,5 тыс. кв. м | `https://sk.ru/news/x5-vkusvill-i-magnit-vozglavili-rejting-innovacionnosti-rossijskih-riteylerov/`; данные проекта: годовой отчёт «Магнита» | черновик `articles/magnit-kolomna-robotized-distribution-center.ru.md`; рейтинг «Сколково» датирован 2026-12-01, архивная дедупликация пройдена. Удвоение производительности оставлено как заявление компании; полный запуск по свежему источнику не подтверждён |
| 15 | MD | Четыре финала SumoBot Challenge Moldova собрали 218 школьных команд | `https://www.clasaviitorului.md/sumobot-challenge-moldova-2026-218-echipe-patru-competi-ii-regionale-robo-n-ring/` | официальный организатор опубликовал результаты 2026-11-30; участник-лицей отдельно подтверждает участие трёх своих команд и дату события 2026-11-24; архивное совпадение не найдено; черновик `articles/moldova-sumobot-challenge-2026.ru.md` трактует результат как образовательное событие, не техническое измерение или промышленный пилот |
| 16 | KZ | R&D-программа роботизации автомобильной промышленности на базе Allur | `https://www.gov.kz/org/science/press/news/details/1258303?lang=ru` | Комитет науки Минобрнауки РК, 2026-07-15: программа трёх названных организаций, пять показанных прототипов и открытие R&D-центра; вне декабрьского окна и не подтверждение серийного внедрения; оставить как Q1 research watch, без черновика сейчас |

## 6. Гейты перед статьёй

- [ ] Дедуп по сюжету, а не по URL: `triage-candidates.mjs --known-articles articles`.
- [ ] Тело источника не короче 300 слов или подтверждено вторым источником.
- [ ] Военные дроны без гражданской робототехники — не сюжет для сайта.
- [x] For publication runs, calculate the rolling one-calendar-month window inclusively in Europe/Moscow; applied on 2026-12-12 for 2026-11-12 through 2026-12-12.
- [ ] В статье есть цифра, название организации и проверяемый факт.
- [ ] Теги совпадают с `src/shared/config/productTags.ts`.
- [ ] `source_url` ведёт на первоисточник, а не на агрегатор.

## 7. Regional rerun (2026-12-05)

The 13 configured feeds across RU, BY, KZ, UZ, KG and AZ returned 702 candidates; the cap retained 60 with no retries. Story triage returned 60 clusters, all within the Nov 29–Dec 5 window, with no archive matches. Manual review of all 60 cluster titles found no fresh local robotics deployment or measured pilot. A separate source review then found the official Clasa Viitorului Nov 30 results page for SumoBot Moldova; after the participant-school corroboration and local archive check, one caveated draft was added as educational robotics coverage, not as a deployment or measured pilot. Keep the Horizont, Moldova feed-yield and other country watchlist limits explicit. Raw and triage files are local ignored artifacts (`candidates-cis-2026-12-05*`, `cis-triage-2026-12-05.json`).

### Dec 6 regional rerun

The 14 configured CIS source feeds returned 691 candidates for the Nov 30–Dec 6 window. Triage formed 673 story clusters (689 items in-window), with no local archive matches or items needing manual archive review. Manual review of the capped 60-item shortlist found no fresh local civilian robotics deployment, measured pilot or named research result that met the editorial gates; military drone headlines were excluded under the existing scope rule. No new source was validated in this run, so the source configuration remains unchanged. Raw candidates and triage JSON remain in local temporary artifacts.

## 8. Coverage reporting and closure

### Dec 5 follow-up: Severstal Robot Supermarket

IT Russia's page dated 2026-12-03 describes the test site at Cherepovets with 13 manipulators. The Ministry of Industry and Trade's CRP primary release is dated Nov 27; Vedomosti independently reported the same launch on Nov 26. The source pages corroborate the launch, but the event is outside the Nov 30–Dec 6 freshness window. The projected 12-to-8-month integration cycle and roughly RUB 80m three-year savings are company estimates, not measured outcomes. Local archive search found no matching article. Keep the lead for a later operating result or separate deployment; do not create a December draft. Sources are recorded in `docs/article-sources.md`.

### Dec 6 follow-up: Rosatom forum claims

IT Russia's Dec 1 page reports 34 industrial automation projects presented at the Russian Robotics Week forum (Nov 18–20). The company's Atommedia release for the presentation is dated Nov 23, so the underlying announcement is outside the seven-day window. The reported 0.8 million person-hours is a company figure without project-level methodology; the Petrozavodskmash example and its projected 1,500 annual norm-hour saving were already reported in September. Local archive search found no matching article, but the new report adds no fresh deployment or measured result. Keep it as context and do not draft from it. Both sources are recorded in `docs/article-sources.md`.

- [ ] Report qualifying coverage for RU, BY, KZ, UZ, KG and AZ by a stated period. A country with no qualifying article remains a documented gap/watchlist item; there is no per-country article quota.
- [x] Armenia remains on the watchlist; Moldova has a working low-priority RSS feed and also remains on the watchlist.
- [ ] The 10% CIS archive share is an indicative benchmark, not an article quota. Baseline: 3 of 111 article files for 2026-03-24–2026-11-28 (101 published, 10 drafts), classified approximately by `source_url` host. For the March 31, 2027 snapshot, use the inclusive `date` range 2026-03-24–2027-03-31; denominator is all unique `.ru.md` article files in that interval, including drafts to match the baseline, and report draft/published counts separately. Keep this host-based share distinct from qualifying story coverage by event country.
- [ ] Continue the existing source, date, archive-deduplication and editorial checks for each new candidate; do not close unsupported country items.


### Early monthly run - 2026-12-12

The CIS fetcher queried 14 sources and returned 703 items. The joint CIS/BRICS/ja-zh candidate review used the rolling window 2026-11-12 through 2026-12-12; joint counts are recorded in `docs/plans/2026-december-and-q1-2027.md` and are not attributed to an individual country.

- Added three unpublished, source-verified Russia drafts: [Istok/MIREA factory pilot](../../articles/istok-mirea-mobile-manipulator-factory-pilot.ru.md) (Dec 9 page; 877 words), [MC-21 door riveting](../../articles/yakovlev-mc21-robotic-door-riveting.ru.md) (Nov 28 AVSIM page; 726 words), and [GOST R 72964-2026 for educational robotics](../../articles/gost-r-72964-2026-educational-robotics-safety.ru.md) (Nov 19 CSMRST page; 412 words). All pass the source-body and final local draft duplicate gates. The GOST is a regulation/market story; the scorecard flagged it `no-robot`/`stale`, then manual review confirmed the new robot-specific standard and the monthly window date.
- The Uzbekistan Eco Drip Lux / KUKA story is the already existing local draft `eco-drip-lux-kuka-irrigation-robots`; it remains one story and was not drafted again.
- No feed configuration changed. Remaining countries and unsupported candidates stay on their existing watchlists; the March 31, 2027 archive-share snapshot remains the closure measure.


Country tally for new drafts in this Dec 12 batch (2026-11-12 to 2026-12-12 window): Russia 3 (GOST R 72964-2026, Istok/MIREA and MC-21); Belarus, Kazakhstan, Uzbekistan, Kyrgyzstan, Azerbaijan, Armenia, Moldova, Tajikistan and Turkmenistan 0 new drafts in this batch. This is a batch-addition count; existing drafts and earlier Q1 work remain in the archive and each country still needs a cumulative qualifying-coverage report.
