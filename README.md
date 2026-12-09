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

