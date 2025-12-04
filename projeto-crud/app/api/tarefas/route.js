import db from "../../../../db/database";

export async function GET() {
  const tarefas = db.prepare("SELECT * FROM tarefas").all();
  return Response.json(tarefas);
}

export async function POST(req) {
  const body = await req.json();
  const { titulo, descricao } = body;

  db.prepare("INSERT INTO tarefas (titulo, descricao) VALUES (?, ?)")
    .run(titulo, descricao);

  return Response.json({ message: "Criado com sucesso" });
}
