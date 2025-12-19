# LAB10.3 - Todo Application (React + TypeScript + Vite)

A simple yet powerful Todo application built with **React**, **TypeScript**, and **Vite**.  
It demonstrates modern state management using **Context API**, persistence with **localStorage**, and theme switching.

---

## 🚀 Features

- Add, edit, delete, and toggle todos
- Filter todos by **All / Active / Completed**
- Clear all completed todos
- Light/Dark theme toggle with persistence
- Organized folder structure for scalability

---

## 📂 Folder Structure
lab10.3/
├── node_modules/
├── public/
│   └── vite.svg
├── src/
│   ├── components/        # UI blocks (TodoInput, TodoList, TodoItem, FilterButtons, ThemeToggleButton)
│   ├── contexts/          # Context API files (TodoContext, FilterContext, ThemeContext)
│   ├── providers/         # AppProviders.tsx  (wraps all contexts)
│   ├── types/             # TypeScript interfaces (todo.ts, context.ts)
│   ├── styles/            # CSS files (theme.css)
│   ├── App.tsx             # Main app component
│   └── main.tsx            # Entry point
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
