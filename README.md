## High-Performance AI Chat Interface

Одностраничное приложение, эмулирующее чат с LLM, с упором на работу с большими объёмами текста и потоковой генерацией без фризов UI.

Стек: **React 18**, **TypeScript**, **Vite**, **Zustand**, **Tailwind CSS**.

---

### Запуск проекта

```bash
npm install
npm run dev
```

Откроется на `http://localhost:5173`.

Сборка:

```bash
npm run build
npm run preview
```

---

### Функциональность

- **Чат с ИИ**  
  - Ввод промпта в многострочное поле, отправка по Enter или кнопке **Generate**.  
  - Сообщение пользователя (`You`) и потоковое сообщение ассистента (`AI`).

- **Потоковая генерация (streaming)**  
  - Мок‑генератор добавляет чанки текста каждые 10–20ms.  
  - Целевой объём — ~10 000 слов в одном сообщении.  
  - Кнопка **Stop** мгновенно останавливает генерацию.

- **Управление историей и производительность**  
  - Все сообщения живут в **Zustand store**.  
  - Window‑виртуализация: в DOM рендерятся только последние `WINDOW_SIZE` сообщений (по умолчанию 200), история при этом может быть намного больше.  
  - UI остаётся отзывчивым при длинных лонгридах и активном стриминге.

- **Автоскролл**  
  - Тумблер **Автоскролл** в хедере.  
  - При включённом автоскролле окно автоматически держится внизу во время генерации.

- **Markdown для ответов ассистента**  
  - Поддержка `**bold**` и тройных кавычек ``` ```code``` ```.  
  - Рендер выделен в отдельный компонент `MarkdownMessage`.

---

### Архитектура и принципы

Проект построен с учётом **Clean Architecture**, **DRY / KISS / SOLID**:

- **Доменный слой / состояние**
  - `src/store/chatStore.ts` — Zustand‑store, описывающий сущность `Message` и всё состояние чата:  
    - `messages`, `isGenerating`, `autoScroll`, `currentStreamingMessageId`, параметры генерации.  
    - Методы: `addUserMessage`, `startAssistantMessage`, `appendToMessage`, `stopGeneration`, `toggleAutoScroll` и т.д.

- **Бизнес‑логика**
  - `src/utils/textGenerator.ts` — чистый генератор текста (мок LLM), ничего не знает про React/Zustand.  
  - `src/hooks/useStreaming.ts` — связывает генератор и store, инкапсулирует запуск/остановку стриминга.

- **Презентационный слой (UI)**
  - `src/App.tsx` — композиция layout: `Header` + `MessageList` + `ChatInput`.  
  - `src/components/Header.tsx` — хедер, тумблер автоскролла, индикатор статуса генерации.  
  - `src/components/MessageList.tsx` — список сообщений с window‑виртуализацией.  
  - `src/components/MessageItem.tsx` — один пузырь чата (user / AI).  
  - `src/components/MarkdownMessage.tsx` — рендер Markdown.  
  - `src/components/ChatInput.tsx` — поле ввода и кнопки Generate/Stop.

- **Инфраструктурные хуки**
  - `src/hooks/useAutoScroll.ts` — логика автоскролла.  
  - За счёт хуков и utils UI остаётся тонким, а доменная логика — переиспользуемой и легко тестируемой.

---

### Что можно улучшить дальше

- Вынести парсинг Markdown в Web Worker или делать его батчами через `requestIdleCallback`.  
- Заменить ручную window‑виртуализацию на `react-virtuoso` или `react-window`, когда потребуется более тонкий контроль.  
- Добавить сохранение истории в localStorage / IndexedDB.  
- Подключить реальный бэкенд с LLM и заменить `textGenerator` на HTTP/WebSocket‑клиент.


