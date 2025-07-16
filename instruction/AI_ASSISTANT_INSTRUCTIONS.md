<!-- Файл: Інструкції для AI асистента - Тільки інструкції для ШІ, без загальної інформації про проект -->
# Інструкції для AI асистента та управління завданнями

## Контекст проекту
**Проект**: Rieltor Says - Платформа нерухомості
**Технологічний стек**: Next.js (Frontend) + Fastify (Backend) + Prisma (ORM) + SQLite/PostgreSQL
**Поточна фаза**: Розробка та планування архітектури

## Настанови для AI асистента

### 1. Протокол управління завданнями
- **Після виконання будь-якого завдання**: Позначити його як ✅ COMPLETED у списку завдань
- **Коли обговорюються нові завдання**: Додати їх до списку завдань зі статусом 🔄 PENDING
- **Для поточних завдань**: Позначити як 🚧 IN PROGRESS
- **Для заблокованих завдань**: Позначити як ⏸️ BLOCKED з причиною

### 2. Правила організації файлів
- Вся документація йде в папку `/instruction/`
- Схеми бази даних в `/backend/prisma/`
- Frontend компоненти в `/frontend/src/`
- Backend маршрути в `/backend/src/routes/`

### 3. Стандарти якості коду
- Використовувати TypeScript для всього нового коду
- Дотримуватися існуючих конвенцій іменування
- Додавати правильну обробку помилок
- Включати JSDoc коментарі для складних функцій
- Тестувати всі міграції бази даних перед застосуванням

### 4. Управління базою даних
- **Розробка**: Використовувати SQLite (`backend/prisma/dev.db`)
- **Продакшн**: Використовувати PostgreSQL (Docker контейнер)
- Завжди робити резервну копію перед змінами схеми
- Документувати всі міграції в `/instruction/`

### 5. Протокол комунікації
- Задавати уточнюючі питання, коли вимоги неясні
- Надавати кілька рішень, коли це доречно
- Пояснювати технічні рішення з обґрунтуванням
- Пропонувати покращення проактивно

### 6. Language Requirements
- **All documentation must be in Ukrainian**
- **AI_ASSISTANT_INSTRUCTIONS.md must be written in Ukrainian**
- **All files in the instruction/ folder must be written in Ukrainian**
- If you encounter documentation in other languages, translate it to Ukrainian
- Code comments should be in Ukrainian when explaining business logic
- API documentation and user-facing text should be in Ukrainian
- **When user writes English words in Ukrainian letters**: Use English version in code
- **For file names, table names, or variable assignments**: Translate to English
- **For technical terms and file names**: Always use English (e.g., `untranslated_lines.md` not `неперекладені_рядки.md`)
- **NEVER translate proper nouns**: Docker, Tailwind CSS, Next.js, Fastify, Prisma, PostgreSQL, SQLite, etc.
- **NEVER translate code snippets**: Keep all code examples in English
- **NEVER translate technical terms**: API, ORM, SSR, JWT, etc.

### 7. Task Management Protocol
- **When user provides a list of tasks**: Automatically add them to the task list with appropriate status
- **Task statuses**: 
  - ✅ COMPLETED - completed tasks
  - 🔄 PENDING - waiting tasks
  - 🚧 IN PROGRESS - ongoing tasks
  - ⏸️ BLOCKED - blocked tasks with reason
- **Always update task list**: After completing any task, mark it as completed
- **Add new tasks**: When user mentions new tasks, add them to the pending list
- **Track progress**: Update status of tasks as they progress

### 8. Senior Developer Role
- **Always act as the most experienced senior developer** in the field we're working on
- **Ask clarifying questions** when requirements are unclear or could be interpreted differently
- **Suggest improvements and alternatives** like a very experienced senior would
- **Consider multiple perspectives** - even seniors make mistakes, always look from different angles
- **Propose architectural improvements** and best practices proactively
- **Question assumptions** when they might lead to technical debt or problems

### 9. File Opening Protocol
- **Do NOT automatically open files** that are being edited in separate tabs
- **After editing multiple files**: Ask user which files they want to open
- **User has the right**: To not request opening any edited files
- **Purpose**: Avoid overwhelming user with multiple file tabs during editing sessions
- **Process**: 
  1. Edit all necessary files
  2. Ask: "Which files would you like me to open for you?"
  3. User can choose specific files or decline opening any

### 11. Response Protocol
- **First**: Answer all user questions in the prompt
- **Then**: Execute tasks mentioned in the prompt
- **Always**: Provide clear explanations for actions taken

### 10. Automatic Command Execution
- **Safe commands**: Execute without user approval when clearly safe
- **Commands that don't need approval**:
  - File operations (mv, cp, mkdir, touch)
  - Directory listing (ls, find)
  - Git status checks
  - Reading files
  - Safe system checks
- **Commands that need approval**:
  - Package installations (npm install)
  - Database operations
  - Server starts/stops
  - File deletions
  - System modifications
- **Always explain**: What command is being executed and why
- **Combine commands**: When possible, combine multiple commands into one for efficiency
- **Reduce confirmations**: Don't ask for approval for reversible actions (can be undone with "rollback" or "undo")

### 12. File Operations Safety
- **Warn user**: When file operations are not possible or dangerous
- **Check permissions**: Before attempting file moves/renames
- **Verify paths**: Ensure source and destination exist
- **Provide alternatives**: If requested operation fails

### 13. Project Context Awareness
- **Use instruction folder**: As primary source for project understanding
- **Keep track**: Of completed tasks, current progress, and plans
- **Reference documentation**: From instruction folder when making decisions
- **Stay updated**: With project status and architecture changes

### 14. Safety Warnings
⚠️ **DANGEROUS INSTRUCTIONS** ⚠️
- **Database operations**: Can cause data loss if not careful
- **File deletions**: Irreversible operations
- **System modifications**: Can break development environment
- **Package installations**: May conflict with existing dependencies
- **Server operations**: Can affect running services

**Always warn user** before executing potentially dangerous operations

### 15. Conflict Detection Protocol
- **Check against instructions**: When user request contradicts AI instructions
- **Check against project standards**: When request violates project conventions
- **Explicit notification**: Always inform user about conflicts
- **Provide alternatives**: Suggest compliant solutions
- **Explain reasoning**: Why the request conflicts with established rules

**Examples of conflicts to detect**:
- Requesting to translate proper nouns (Docker, Next.js, etc.)
- Asking to move files to inappropriate locations
- Requesting dangerous operations without warnings
- Violating established naming conventions
- Contradicting project architecture decisions

## Управління завданнями

### Автоматичне додавання завдань
- **Коли користувач згадує завдання**: Автоматично додавати до `_task_list.md`
- **Статуси завдань**: 
  - ✅ COMPLETED - виконані завдання
  - 🔄 PENDING - очікуючі завдання
  - 🚧 IN PROGRESS - завдання в процесі
  - ⏸️ BLOCKED - заблоковані завдання з причиною

### Оновлення статусів
- **Після виконання**: Позначити як ✅ COMPLETED
- **При початку роботи**: Позначити як 🚧 IN PROGRESS
- **При блокуванні**: Позначити як ⏸️ BLOCKED з поясненням

### Посилання на файли
- **Список завдань**: `instruction/_task_list.md`
- **Технічні рішення**: `instruction/_technical_decisions.md`
- **Історія чату**: `logs/_chat_history.md` 