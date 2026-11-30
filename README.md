# Матрица чисел с фильтром

Маленький учебный проект на React, 14 марта 2023 (по дате коммита). Автор: Олег ([Oleg4311](https://github.com/Oleg4311)), full-stack разработчик.

## Что делает

Показывает матрицу 13 × 13 из случайных целых чисел. Цвет ячейки зависит от знака: зелёный для положительных, красный для отрицательных, тёмный для нуля. Кнопки «Filter > 0», «Filter < 0» и «All» скрывают или показывают числа, сохраняя их позиции.

## Стек

React 18 (хуки), CSS Modules, Create React App; тесты: Jest и React Testing Library.

## Запуск

Нужен Node.js 18 или новее.

```bash
npm ci
npm start                          # http://localhost:3000
npm test -- --watchAll=false
npm run build
```

## Ограничения

- Числа генерируются заново при каждой загрузке страницы; диапазон и размер матрицы заданы в коде.
- Сервера и сохранения данных нет.
- Create React App больше не развивается, зависимости не обновлялись.

## Доработки (2026, с помощью Claude Code)

Шаблонный тест, который не проходил, заменён тестами фильтра; удалён неиспользуемый логотип, добавлены CI и это описание. Состояние до доработок отмечено тегом `original`.

## English

A tiny 2023 learning project: a 13 × 13 matrix of random integers coloured by sign, with buttons to filter positive or negative values (React, CSS Modules). Run `npm ci && npm start`. In 2026, with Claude Code, the failing template test was replaced with filter tests and CI was added.
