# Сибирские газоны — цифровая экосистема

Многостраничный сайт производственного холдинга: рулонный газон, питомник, садовые центры, озеленение B2C/B2B, экспертный центр, каталог растений. Связка с CRM и контент-заводом.

## Стек

- **Backend:** Django 4.2, Django REST Framework, PostgreSQL
- **Frontend:** Next.js 14, React, TailwindCSS, TypeScript
- **Админка:** Django Admin

## Структура

```
sib_gazons/
├── backend/          # Django API и админка
│   ├── sib_gazons/   # настройки проекта
│   ├── pages/        # разделы сайта (для CTA статей)
│   ├── leads/        # лиды, умная форма B2C, калькулятор, CRM
│   ├── catalog/      # каталог растений
│   ├── expert/       # экспертный центр (статьи)
│   └── client_cards/ # цифровая карта клиента
└── frontend/         # Next.js
```

## Маршруты (фронтенд)

| Путь | Описание |
|------|----------|
| `/` | Главная |
| `/gazon` | Рулонный газон (калькулятор, формы) |
| `/ozelenenie-b2c` | Озеленение частных участков (многошаговая форма) |
| `/b2b` | Для бизнеса |
| `/pitomnik` | Питомник и теплицы |
| `/sadovye-centry` | Садовые центры (карта клиента) |
| `/sluzhba-zaboty` | Служба заботы |
| `/expert` | Экспертный центр (база знаний) |
| `/expert/articles` | Список статей (фильтр по теме) |
| `/expert/articles/[slug]` | Статья + CTA-блок |
| `/catalog` | Каталог растений |

## Запуск

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env       # настройте БД и при необходимости CRM
# PostgreSQL должен быть запущен
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

API: http://localhost:8000  
Админка: http://localhost:8000/admin/

### Frontend

```bash
cd frontend
npm install
# В .env.local задайте NEXT_PUBLIC_API_URL=http://localhost:8000 при необходимости
npm run dev
```

Сайт: http://localhost:3000

### Переменные окружения

- **Backend:** см. `backend/.env.example` (PostgreSQL, `CRM_API_URL`, `CRM_API_KEY`).
- **Frontend:** `NEXT_PUBLIC_API_URL` — URL бекенда (по умолчанию используется прокси `/api-backend` в dev).
- **Видео на главной:** в `frontend/.env.local` можно задать:
  - `NEXT_PUBLIC_HERO_VIDEO_URL` — ссылка на mp4 для фона героя.
  - `NEXT_PUBLIC_TRANSFORMATION_VIDEO_ID` — ID видео YouTube для блока «Преображение участка» (из ссылки `?v=XXX`).
  - или `NEXT_PUBLIC_TRANSFORMATION_VIDEO_URL` — прямая ссылка на mp4 вашего видео «до и после».

### Видео с зелёным газоном на главной

Чтобы на фоне героя показывалось **видео с газоном** (а не статичный зелёный фон):

1. Скачайте ролик с таймлапсом травы/газона, например с [Mixkit — Grass growing in time lapse](https://mixkit.co/free-stock-video/grass-growing-in-time-lapse-15959/) (кнопка **Download Free**).
2. Сохраните файл как **`frontend/public/hero-video.mp4`** (имя обязательно `hero-video.mp4`).
3. Перезапустите или обновите главную страницу — фон героя будет из этого видео.

Либо задайте в `frontend/.env.local` переменную **`NEXT_PUBLIC_HERO_VIDEO_URL`** с прямой ссылкой на ваш mp4.

## Ключевые функции

1. **Умная форма B2C** (`/ozelenenie-b2c`): площадь, стадия, грунт, срок, телефон. Бекенд считает потенциал бюджета, приоритет лида, вероятность продажи рулона, нужен ли выезд.
2. **Калькулятор** (`/gazon`): расчёт стоимости по площади и региону; форма «Межрегиональная поставка».
3. **Каталог** (`/catalog`): разделы (Хвойные, Лиственные, Кустарники, Многолетники), карточки с форматами и ценами, кнопка «Уточнить наличие» → лид в CRM с тегом `catalog`.
4. **Цифровая карта**: заявка «Получить карту» создаёт лид и запись карты в БД (номер карты, скидка, бонусы).
5. **Экспертный центр**: статьи с полем «Связанная страница»; внизу статьи — CTA на соответствующий лендинг. Фильтр по темам.
6. **CRM:** все формы отправляют данные в БД; при заданных `CRM_API_URL` и `CRM_API_KEY` — дублирование в CRM. В каждом лиде: `page_tag`, UTM, пользовательские поля.

## Тесты

Без PostgreSQL можно запустить тесты с SQLite:

```bash
cd backend
pip install -r requirements.txt
DJANGO_SETTINGS_MODULE=sib_gazons.test_settings python manage.py test leads
```

С PostgreSQL: `python manage.py test leads`

## Типизация и качество

- В бекенде используется типизация (type hints) в ключевой логике (`leads/logic.py`, `leads/calculator.py`, `leads/crm.py`).
- Фронтенд на TypeScript; типы для API в `lib/api.ts`.
