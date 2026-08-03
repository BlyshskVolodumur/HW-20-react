# HW-19-react — Image Search App

React-застосунок пошуку зображень за ключовим словом (Pixabay API), написаний
на функціональних компонентах, хуках, включно з власними хуками та
`useReducer`.

## Компоненти

- `Searchbar` — форма пошуку з інпутом і кнопкою "Search".
- `ImageGallery` — список карток зображень (`ImageGalleryItem`).
- `ImageGalleryItem` — одна картка зображення, клік по ній відкриває `Modal`.
- `Button` — кнопка "Load more", рендериться лише коли є завантажені
  зображення і є ще сторінки для довантаження.
- `Loader` — спінер, що показується під час завантаження.
- `Modal` — модальне вікно з великою версією зображення, закривається по
  `Esc` або кліку на оверлей.

## Власні хуки (`src/hooks`)

- **`useImageSearch`** — основний хук стану застосунку. Всередині
  використовує **`useReducer`**, що керує станом
  `{ query, page, images, totalHits, isLoading, error }` через action-и
  `SEARCH`, `LOAD_MORE`, `FETCH_START`, `FETCH_SUCCESS`, `FETCH_ERROR`.
  Хук інкапсулює й побічний ефект (запит до Pixabay API при зміні `query`
  або `page`) і повертає готові дані та функції `search(query)` і
  `loadMore()`.
- **`useModal`** — інкапсулює стан вибраного зображення (`selectedImage`) і
  функції `openModal(image)` / `closeModal()` для керування модальним вікном.
- **`useKeydown`** — універсальний хук, що підписується на `keydown` для
  конкретної клавіші (`useKeydown('Escape', onClose)`), і використовується
  в `Modal` для закриття по `Esc`.

Завдяки цим хукам компонент `App.jsx` залишається дуже простим — він лише
викликає хуки і рендерить UI, вся логіка стану винесена окремо і може бути
перевикористана в інших компонентах.

## Запуск локально

1. Встановіть залежності:

   ```bash
   npm install
   ```

2. Скопіюйте `.env.example` в `.env` і вставте свій приватний ключ Pixabay:

   ```bash
   cp .env.example .env
   ```

   ```
   VITE_PIXABAY_API_KEY=ВАШ_КЛЮЧ
   ```

   Ключ отримується після реєстрації на https://pixabay.com/api/docs/

3. Запустіть дев-сервер:

   ```bash
   npm run dev
   ```

## Деплой на GitHub Pages через GitHub Actions

У проєкті вже є файл `.github/workflows/deploy.yml`, який автоматично збирає
і публікує застосунок при кожному пуші в гілку `main`.

1. Перевірте, що поле `base` у `vite.config.js` збігається з назвою вашого
   репозиторію.
2. Запуште код у GitHub.
3. **Settings → Pages → Source** → **GitHub Actions**.
4. Додайте секрет **Settings → Secrets and variables → Actions**:
   - Name: `VITE_PIXABAY_API_KEY`
   - Value: ваш ключ
5. У вкладці **Actions** дочекайтесь зелених галочок у workflow
   "Deploy to GitHub Pages".
6. Посилання на сайт з'явиться в **Settings → Pages**.

## Мемоізація (Завдання 2)

- `useCallback` використовується всередині `useImageSearch` (`search`,
  `loadMore`) і `useModal` (`openModal`, `closeModal`), щоб не створювати
  нові функції на кожен рендер і не ламати `React.memo` дочірніх
  компонентів.
- `React.memo` обгортає `ImageGalleryItem`, `Button`, `Loader`, `Modal`, щоб
  уникнути зайвих ре-рендерів карток галереї, які не змінились.
- `useMemo` використовується в `App.jsx` для похідного значення
  `showLoadMoreButton`, а також у `Modal` для обчислення `alt`-тексту
  великого зображення.
