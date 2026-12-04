# WooCommerce: каталог, заказ, связка с новостями

Status: user accepts WooCommerce as working. WooCommerce and order checks are out of scope; checklists below are historical notes, not active tasks.

Статус: локальная и live storefront реализации доступны; базовые API-проверки проходят, но контролируемый заказ и письма ещё не проверены.
Ветка: `feat/woocommerce`.

## Цель

1. Каталог роботов на своём домене: список, карточка, теги, категории, поиск.
2. Заказ без оплаты на сайте: имя, телефон, почта, комментарий → настоящий заказ в WooCommerce.
3. Блок «Купить робота» в статьях и на тег-страницах, связка статья ↔ товар по тегам.
4. Повторяемое добавление товаров в WooCommerce из JSON + проверка покрытия тегов
   после перевода статьи.

## Принятые решения (интервью 2026-10-24)

| Вопрос | Решение |
|---|---|
| Чтение каталога | WooCommerce Store API, без ключей, на этапе билда |
| Поиск | живой Store API из браузера + фолбэк на индекс, собранный на билде |
| Заказ | свой REST-эндпоинт на WP (`mu-plugin`) → `wc_create_order()` |
| URL | `/robots/<slug>`, `/robots/tag/<tag>`, `/robots/category/<category>` |
| Товары в контенте | блок «Купить робота»: авто по тегам + маркер в тексте поста |
| Поля заказа | имя, телефон, почта, комментарий, согласие на обработку ПД |
| Нет в наличии | показывать «под заказ», кнопка заказа работает |
| Импорт | скрипт + JSON-прайс (WC REST v3), после перевода статьи — проверка покрытия тегов |

## Ограничения среды

- Деплой — статический FTP (`dist/`), серверного рантайма нет.
- WooCommerce установлен на `hello-robot.ru`; статический каталог размещён на `hellorobot.ru`.
- Store API кросс-доменно режет CORS на запись и на PII: нужен фильтр
  `allowed_http_origins` для `https://hellorobot.ru` (входит в mu-plugin).
- Слаги русских тегов в WP закодированы в проценты → связка товар ↔ статья по
  нормализованному имени тега, карта алиасов EN↔RU в `src/shared/config/productTags.ts`.

## Потоки

### A. WP: заказ и CORS (`wp/`)

- `wp/mu-plugins/hellorobot-commerce.php`: `POST /wp-json/hellorobot/v1/order`,
  `wc_create_order()`, billing (имя, телефон, почта), позиция, комментарий,
  статус `on-hold`, письма, note со ссылкой на статью, honeypot + тайм-трап + лимит по IP.
- Разрешение origin `https://hellorobot.ru` (+ `localhost:4321`) для эндпоинта и Store API.
- Гард `class_exists( 'WooCommerce' )`: без WooCommerce сайт не падает.
- `wp/README.md`: установка, проверка curl-ом.

### B. Импорт товаров и покрытие тегов (`scripts/`, `products/`)

- `scripts/products.mjs`: `import --file`, `ensure --slug|--tags`, `list`, `--dry-run`,
  upsert по SKU через WC REST v3 (basic auth из `HELLOROBOT_WC_KEY` / `HELLOROBOT_WC_SECRET`),
  теги товара = имена тегов WP, статус `draft` по умолчанию.
- `products/catalog.json`: стартовый каталог роботов с тегами словаря.
- `docs/products.md`: как завести товар и как прогонять проверку после перевода.

### C. Данные и типы (`src/shared/`)

- `api/store.ts` (билд, Node), `api/storeClient.ts` (браузер, поиск), `lib/price.ts`,
  `lib/wooProduct.ts`, `data/products.ts`, `config/productTags.ts`.

### D. Страницы каталога (`src/pages/robots/`, `src/shared/ui/product/`)

- `/robots`, `/robots/[slug]`, `/robots/tag/[tag]`, `/robots/category/[category]`,
  `/robots/page/[n]` + JSON-эндпоинт для подгрузки.
- `ProductCard`, `ProductGrid`, `ProductPrice`, `StockBadge`, `ProductGallery`, `ProductSearch`.

### E. Форма заказа (`src/shared/ui/order/`, `src/shared/data/orders.ts`)

- Остров `OrderForm`: валидация, маска телефона, согласие, состояния, a11y.
- Фолбэк: если эндпоинт недоступен — редирект на `/checkout/?add-to-cart=<id>`.

### F. Статьи и теги (`src/shared/ui/BuyRobotBlock.astro`)

- Блок «Купить робота» в `/news/<slug>` (товары по пересечению тегов) и на `/tags/<tag>`.
- Маркер `<!-- buy-robot: <tag> -->` в HTML поста подставляет блок явно.
- Перекрёстные ссылки: товар → статьи с тем же тегом, товар → похожие товары.

## Проверка

`npm run lint`, `npm run test`, `npm run build`; после установки WooCommerce —
`curl` заказа в тестовом режиме и проверка, что заказ виден в WooCommerce.

## Живая проверка 2026-12-04

- `https://hello-robot.ru/wp-json/hellorobot/v1/health` вернул HTTP 200: плагин `hellorobot-commerce` версии 1.0.3 загружен, WooCommerce 11.2.1, валюта RUB.
- Store API вернул 42 товара. Все 42 опубликованы как simple, но поле цены у каждого равно `0` RUB. Публичный список помечает их доступными для покупки. Карточка товара не показывает цену и говорит, что стоимость сообщает менеджер; нужно подтвердить, что нулевые значения WooCommerce согласованы с этим сценарием.
- CORS чтение Store API проверено с `https://hellorobot.ru`, `https://hello-robot.ru` и их `www`-вариантами; разрешённые origins отражаются в ответе. `OPTIONS` для order endpoint ответил HTTP 200 с разрешёнными `POST` и `Content-Type`.
- В Astro-домене `https://hellorobot.ru` `/robots` и `/robots/hiwonder-spiderbot` возвращают HTTP 200 и meta description; карточки содержат рабочую форму заявки, ссылку в каталог и related story links. Старый путь `/products` не используется.
- Тестовый заказ не отправлялся: в рабочем каталоге нет выделенного безопасного тестового товара. Для закрытия нужно подтвердить, что нулевые цены ожидаемы для заявки без онлайн-оплаты, проверить COD/почтовые настройки и выполнить заказ на согласованном тестовом товаре.

## Состояние production и оставшиеся настройки

1. Установка WooCommerce и загрузка плагина подтверждены health endpoint; COD и письмо администратору ещё не проверены.
2. Цена всех опубликованных товаров в Store API равна 0 RUB. Интерфейс скрывает цену и предлагает уточнить её у менеджера; требуется подтвердить, что это ожидаемо для создаваемого заказа.
3. Импорт через `scripts/products.mjs` требует WC REST-ключей read/write (`HELLOROBOT_WC_KEY` / `HELLOROBOT_WC_SECRET`); проверка доступности этих ключей остаётся отдельной задачей.
4. Для controlled order нужен согласованный безопасный товар; текущий каталог не помечает тестовый товар.
