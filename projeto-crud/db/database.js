import Database from "better-sqlite3";

const db = new Database("banco.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS tarefas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    descricao TEXT,
    criado_em TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

export default db;
