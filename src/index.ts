import promptSync from "prompt-sync";
import { db } from "./db";
import { uf, cidade, regiao } from "./schema";
import { v4 as uuid } from "uuid";

const prompt = promptSync();

function criarUF() {
  const nome = prompt("Nome: ");
  const sigla = prompt("Sigla: ");

  db.insert(uf).values({
    id: uuid(),
    nome,
    sigla,
  }).run();
}

function listarUF() {
  const lista = db.select().from(uf).all();
  console.log(lista);
}

function criarCidade() {
  const ufs = db.select().from(uf).all();
  console.log("UFs disponíveis:");
  console.log(ufs);

  const nome = prompt("Cidade: ");
  const ufId = prompt("ID da UF: ");

  db.insert(cidade).values({
  id: uuid(),
  nome,
  ufId,
}).run();
}

function criarRegiao() {
  const cidades = db.select().from(cidade).all();
  console.log("Cidades disponíveis:");
  console.log(cidades);

  const nome = prompt("Regiao: ");
  const cidadeId = prompt("ID da Cidade: ");

  db.insert(regiao).values({
  id: uuid(),
  nome,
  cidadeId,
}).run();
}

function listarCompleto() {
  const ufs = db.select().from(uf).all();
  const cidades = db.select().from(cidade).all();
  const regioes = db.select().from(regiao).all();

  for (const u of ufs) {
    const cidadesDaUf = cidades.filter((c: any) => c.ufId === u.id);

    if (cidadesDaUf.length === 0) {
      console.log(`${u.sigla} - sem cidades`);
    }

    for (const c of cidadesDaUf) {
      const regioesDaCidade = regioes.filter((r: any) => r.cidadeId === c.id);

      if (regioesDaCidade.length === 0) {
        console.log(`${u.sigla} - ${c.nome} - sem região`);
      }

      for (const r of regioesDaCidade) {
        console.log(`${u.sigla} - ${c.nome} - ${r.nome}`);
      }
    }
  }
}

function menu() {
  console.log("\n1 - Criar UF");
  console.log("2 - Listar UFs");
  console.log("3 - Criar Cidade");
  console.log("4 - Criar Regiao");
  console.log("5 - Listar Tudo");
  console.log("0 - Sair");

  const op = prompt("Escolha: ");

  switch (op) {
    case "1":
      criarUF();
      break;
    case "2":
      listarUF();
      break;
    case "3":
      criarCidade();
      break;
    case "4":
      criarRegiao();
      break;
    case "5":
      listarCompleto();
      break;
  }

  menu();
}

menu();

