import * as SQLite from "expo-sqlite";

const dbPromise = SQLite.openDatabaseAsync("daybook.bd");

export default dbPromise;
