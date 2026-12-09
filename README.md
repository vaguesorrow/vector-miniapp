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

### Сборка для Cloudflare Pages

Подключите репозиторий к Cloudflare Pages. Укажите команду сборки `npm run build` и каталог результата `docs`. Папка создаётся из исходников при каждой сборке.

- В переменных сборки Cloudflare задайте `API_BASE_URL` как публичный HTTPS-адрес Rails, доступный после публикации. Используйте origin без пути, например `https://rails.example.com`.
- На стороне Rails задайте `MINIAPP_ORIGIN` как точный origin опубликованного Mini App, например `https://vector-miniapp.pages.dev`. Укажите его с HTTPS, без пути и завершающего слеша.

Для локальной проверки production-сборки можно использовать тестовый HTTPS-адрес:

```sh
API_BASE_URL=https://rails.example.test npm run build
```
