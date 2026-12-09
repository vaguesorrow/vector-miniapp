# Mini App «Вектора»

`vector-miniapp` — отдельный статический проект на HTML, CSS, JavaScript и Webpack. [Исходный бойлерплейт Захара](https://github.com/ZakharDay/ADC2026-Swatches-MiniApp/tree/31371d8)

В админке откройте опубликованную статью и включите «Показывать в Mini App». Отметка по умолчанию выключена. Публичные GET-запросы `/api/v1/miniapp/articles` и `/api/v1/miniapp/articles/:id` учитывают отметку, статус публикации и дату. Если статья недоступна в Mini App, запрос по ID возвращает 404.

### Локальный запуск

Запустите Rails из соседнего репозитория.

```sh
cd /home/vaguesorrow/vector
bundle install
bin/rails db:prepare
bin/rails server -b 127.0.0.1 -p 3000
```

Запустите Mini App во втором терминале.

```sh
cd /home/vaguesorrow/vector-miniapp
npm ci
API_BASE_URL=http://127.0.0.1:3000 npm start
```

Откройте [Mini App в браузере](http://localhost:8080/). Webpack проксирует запросы к публичному API на локальный Rails. Если Rails запущен на другом порту, укажите его в `API_BASE_URL`.

### Cloudflare Pages и Telegram

Создайте отдельный проект Pages `vector-miniapp` с предполагаемым адресом `https://vector-miniapp.pages.dev`. Подключите репозиторий к Cloudflare Pages через Git. В настройках сборки укажите корень репозитория, Node.js 22, команду `npm run build` и каталог результата `docs`. Каталог `docs/` создаётся сборкой и исключён из Git. CI проверяет ту же сборку на чистом checkout. Для ручной сборки выполните следующие команды.

```sh
cd /home/vaguesorrow/vector-miniapp
npm ci
API_BASE_URL=https://rails.example.com npm run build
```

Замените `https://rails.example.com` на фактический публичный HTTPS-адрес Rails, без пути `/api`. В Cloudflare Pages задайте это же значение как переменную окружения сборки `API_BASE_URL`. Готовые файлы находятся в `docs/` этого репозитория. Браузер обращается к Rails напрямую.

На сервере Rails примените миграции и задайте `MINIAPP_ORIGIN=https://vector-miniapp.pages.dev` или фактический origin проекта Pages, без завершающего слеша. Rails включает CORS для этого origin на публичных маршрутах Mini App. Относительные адреса обложек и изображений в статьях отсчитываются от корня Rails. Для внешних изображений используйте публичные HTTPS-ссылки.

Для запуска в Telegram используйте HTTPS-адрес опубликованного проекта Pages.
