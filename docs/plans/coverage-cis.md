# Покрытие СНГ: чеклист и план

Regional editorial rule: verify the date on the publisher page, use Google News only for discovery, cite a primary source or independent confirmation, and deduplicate against the local `articles/` archive only. Unsupported items stay in observation; do not lower editorial standards to fill a country. WooCommerce, order checks, and reader/buyer interviews are out of scope.

Обновлено: **2026-12-04**. Чеклист дополнен результатами CIS-прогона и проверкой первоисточника Eco Drip Lux. Локальные черновики не опубликованы; архивные числа относятся к дате среза ниже.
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
- [ ] отдельная лента по промышленной робототехнике (нет ни одной профильной)
- [ ] проверить ГОСТ на образовательную робототехнику (19.11.2026) как отдельный сюжет
- [ ] проверить Neiry и «голубей-биодронов» (25.11.2026) — нужен независимый источник, не только 3DNews

### Беларусь
- [x] Onliner Технологии — `https://tech.onliner.by/feed`
- [x] Dev.by — `https://dev.by/rss`
- [ ] найти профильную ленту по робототехнике (Onliner и Dev.by дают IT, не роботов)
- [ ] проверить БЕЛАЗ, «Гомсельмаш», ПВТ как источники кейсов
- [ ] первая статья из белорусской ленты: сейчас ноль

### Казахстан
- [x] Kursiv Media Казахстан — `https://www.kursiv.kz/rss/`
- [x] The Astana Times — `https://astanatimes.com/feed/`
- [x] статья: правила беспилотных перевозок (27.11.2026)
- [ ] промышленная робототехника: QAZBOT, Astana Hub, NERO Group
- [ ] проверить робота-проводника «Сапар» (КТЖ) как отдельный кейс

### Узбекистан
- [x] Gazeta.uz — `https://gazeta.uz/ru/rss/`
- [x] Spot.uz — `https://spot.uz/ru/rss/`
- [x] Kursiv Media Узбекистан — `https://uz.kursiv.media/feed/`
- [x] Минэкономфин Узбекистана: Eco Drip Lux использует сварочных роботов KUKA; страница опубликована 2026-12-02. Дата проверена на первоисточнике, локальный архив проверен на дубль; черновик готов. Выпуск с 20 до 70 систем в день — сообщение министерства, независимое измерение не подтверждено.
- [ ] статья: Yandex Lavka запускает рободоставку в Ташкенте до конца 2026 года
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

### Молдова
- [x] Moldpres RU RSS — `https://moldpres.md/config/rss.php?lang=rus` (11 items in the 2026-12-03 run)
- [ ] Moldpres sample contained no robotics story; keep feed at low weight and review only on normal CIS runs
- [ ] NOI.md — 404/403; fallback: Google News MD (`q=robotică`, `hl=ro`, `gl=MD`) — 200, but few local robotics stories
- [ ] низкий приоритет
- [x] Низкая частота; Moldova stays on the low-priority watchlist despite its working general RSS.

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
| 5 | UZ | Yandex Lavka: рободоставка в Ташкенте до конца 2026 | `https://uz.kursiv.media/2026-11-05/yandex-uzbekistan` | ⬜ к проверке: вышла ли доставка |
| 6 | UZ | Нацгвардия: ROBOPATRUL для парков | `https://uz24.uz/ru/articles/za-poryadkom-v-parkax-tashkenta-mogut-nachat-sledit-roboti` | ⬜ к проверке: итоги тендера |
| 7 | RU | ГОСТ на образовательную робототехнику | `https://ria.ru/20261119/gost-2132817173.html` | ⬜ не новость дня, только если появится продолжение |
| 8 | AM | первая дистанционная операция «Славмед» | `https://armenpress.am/ru/article/1260690` | ⬜ фон/анализ, не новость |
| 9 | BY | робототехника в Беларуси | нет свежего сюжета | ⬜ watchlist |
| 10 | KG | робототехника в Кыргызстане | нет свежего сюжета | ⬜ watchlist |
| 11 | AZ | робототехника в Азербайджане | нет свежего сюжета | ⬜ watchlist |

## 6. Гейты перед статьёй

- [ ] Дедуп по сюжету, а не по URL: `triage-candidates.mjs --known-articles articles`.
- [ ] Тело источника не короче 300 слов или подтверждено вторым источником.
- [ ] Военные дроны без гражданской робототехники — не сюжет для сайта.
- [ ] Дата не старше 7 дней; политика и регуляторика — до 14 дней.
- [ ] В статье есть цифра, название организации и проверяемый факт.
- [ ] Теги совпадают с `src/shared/config/productTags.ts`.
- [ ] `source_url` ведёт на первоисточник, а не на агрегатор.

## 7. Definition of done для недели

- [ ] у каждой из шести стран с лентами (RU, BY, KZ, UZ, KG, AZ) есть хотя бы одна статья за месяц;
- [x] Армения остаётся watchlist; Молдова имеет рабочую низкоприоритетную RSS-ленту и также остаётся watchlist;
- [ ] доля статей из СНГ в архиве выше 10% (сейчас 3 из 111);
- [ ] `npm run lint`, `npm run test`, `npm run build` проходят после каждой партии.
