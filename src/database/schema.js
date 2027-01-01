import dbPromise from "./db";

export const initDatabase = async () => {
  const db = await dbPromise;
  await db.execAsync("PRAGMA foreign_keys = ON;");

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      time TEXT,
      scheduledDate TEXT NOT NULL,
      category TEXT,
      icon TEXT,
      completed INTEGER DEFAULT 0,
      completedAt TEXT,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      totalLectures INTEGER NOT NULL,
      dailyLectures INTEGER NOT NULL,
      startDate TEXT NOT NULL,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS courseProgress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      courseId INTEGER NOT NULL,
      lectureNumber INTEGER NOT NULL,
      completed INTEGER DEFAULT 0,
      completedAt TEXT,
      FOREIGN KEY (courseId)
      REFERENCES courses(id)
      ON DELETE CASCADE,
      UNIQUE (courseId, lectureNumber)
    );
  `);
};
