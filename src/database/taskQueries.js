import dbPromise from "./db";

export const addTask = async (
  title,
  time,
  scheduledDate,
  category,
  icon,
  completed,
  completedAt,
) => {
  try {
    const db = await dbPromise;

    const result = await db.runAsync(
      `INSERT INTO tasks (
        title,
        time,
        scheduledDate,
        category,
        icon,
        completed,
        completedAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      title,
      time,
      scheduledDate,
      category,
      icon,
      completed,
      completedAt,
    );

    return result.lastInsertRowId;
  } catch (error) {
    console.log("Insert Error: ", error);
    throw error;
  }
};

const getDateKey = (date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

export const getTasksByDate = async (date) => {
  try {
    const db = await dbPromise;

    const result = await db.getAllAsync(
      `SELECT * FROM tasks
       WHERE scheduledDate = ?
       ORDER BY time ASC`,
      date,
    );

    return result;
  } catch (error) {
    console.log("Get Tasks By Date Error:", error);
    throw error;
  }
};

export const getTodayTasks = () => getTasksByDate(getDateKey(new Date()));

export const deleteAllTask = async () => {
  try {
    const db = await dbPromise;
    await db.runAsync(`DELETE FROM tasks`);
  } catch (error) {
    console.log("Delete All Tasks Error:", error);
    throw error;
  }
};

// Get daily activity for Report screen
export const getDailyActivity = async () => {
  try {
    const db = await dbPromise;
    const result = await db.getAllAsync(`
        SELECT
        scheduledDate AS date,
        COUNT(*) AS total,
        SUM(completed) AS done
      FROM tasks
      GROUP BY scheduledDate
      ORDER BY scheduledDate ASC;
        `);

    const activityData = {};

    result.forEach((item) => {
      activityData[item.date] = {
        total: item.total,
        done: item.done || 0,
      };
    });

    return activityData;
  } catch (error) {
    console.log("Daily Activity Error:", error);
    throw error;
  }
};

// Update task completion status
export const updateTaskCompletion = async (id, completed) => {
  try {
    const db = await dbPromise;

    const status = completed ? 1 : 0;

    await db.runAsync(
      `UPDATE tasks
       SET completed = ?,
           completedAt = CASE
             WHEN ? = 1 THEN CURRENT_TIMESTAMP
             ELSE NULL
           END
       WHERE id = ?`,
      status,
      status,
      id,
    );
  } catch (error) {
    console.log("Update Task Error:", error);
    throw error;
  }
};
