import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";

const sqlite = new Database("db.sqlite");

sqlite.exec(`
  CREATE TABLE IF NOT EXISTS uf (
    id TEXT PRIMARY KEY,
    nome TEXT,
    sigla TEXT
  );

  CREATE TABLE IF NOT EXISTS cidade (
    id TEXT PRIMARY KEY,
    nome TEXT,
    uf_id TEXT
  );

  CREATE TABLE IF NOT EXISTS regiao (
    id TEXT PRIMARY KEY,
    nome TEXT,
    cidade_id TEXT
  );
`);

export const db = drizzle(sqlite);