import { sqliteTable, text } from "drizzle-orm/sqlite-core";

export const uf = sqliteTable("uf", {
  id: text("id").primaryKey(),
  nome: text("nome"),
  sigla: text("sigla"),
});

export const cidade = sqliteTable("cidade", {
  id: text("id").primaryKey(),
  nome: text("nome"),
  ufId: text("uf_id"),
});

export const regiao = sqliteTable("regiao", {
  id: text("id").primaryKey(),
  nome: text("nome"),
  cidadeId: text("cidade_id"),
});