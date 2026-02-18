// Simple universal logger for frontend (browser + SSR)
// Пише логи у frontend/logs/ з розділенням по категоріях

// Імпортуємо fs та path тільки в Node.js середовищі
let fs: any;
let path: any;

if (typeof window === 'undefined') {
  // Тільки для SSR/Node.js
  fs = require('fs');
  path = require('path');
}

export type FrontendLogLevel = 'info' | 'warn' | 'error' | 'debug';
export type FrontendLogCategory = 'ui' | 'api' | 'system' | 'errors';

export interface FrontendLogEntry {
  timestamp: string;
  level: FrontendLogLevel;
  category: FrontendLogCategory;
  message: string;
  context?: Record<string, any>;
}

function getLogFilePath(level: FrontendLogLevel, category: FrontendLogCategory) {
  const date = new Date().toISOString().split('T')[0];
  if (level === 'error' || category === 'errors') return path.join('logs', 'error.log');
  if (category === 'ui') return path.join('logs', 'ui.log');
  if (category === 'api') return path.join('logs', 'api.log');
  if (category === 'system') return path.join('logs', 'system.log');
  return path.join('logs', `${category}.log`);
}

export function logFrontend(
  level: FrontendLogLevel,
  category: FrontendLogCategory,
  message: string,
  context?: Record<string, any>,
) {
  const entry: FrontendLogEntry = {
    timestamp: new Date().toISOString(),
    level,
    category,
    message,
    context,
  };

  // Для SSR/Node — пишемо у файл
  if (typeof window === 'undefined' && fs && path) {
    try {
      const logPath = getLogFilePath(level, category);
      const logLine =
        `[${entry.timestamp}] [${entry.level.toUpperCase()}] [${entry.category.toUpperCase()}] ${entry.message}` +
        (context ? ` | Context: ${JSON.stringify(context)}` : '') +
        '\n';
      fs.appendFileSync(path.join(process.cwd(), 'frontend', logPath), logLine);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('Failed to write frontend log:', e);
    }
  }

  // Для браузера — пишемо у консоль
  if (typeof window !== 'undefined') {
    const logLine =
      `[${entry.timestamp}] [${entry.level.toUpperCase()}] [${entry.category.toUpperCase()}] ${entry.message}` +
      (context ? ` | Context: ${JSON.stringify(context)}` : '');
    switch (level) {
      case 'error':
        // eslint-disable-next-line no-console
        console.error(logLine);
        break;
      case 'warn':
        // eslint-disable-next-line no-console
        console.warn(logLine);
        break;
      case 'info':
        // eslint-disable-next-line no-console
        console.info(logLine);
        break;
      case 'debug':
        // eslint-disable-next-line no-console
        console.debug(logLine);
        break;
      default:
        // eslint-disable-next-line no-console
        console.log(logLine);
    }
  }
}
