import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseAsync("daybook.bd");

export default db;
