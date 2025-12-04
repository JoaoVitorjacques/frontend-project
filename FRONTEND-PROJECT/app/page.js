"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [tarefas, setTarefas] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");

  async function carregar() {
    const r = await fetch("/api/tarefas");
    const dados = await r.json();
    setTarefas(dados);
  }

  async function criar(e) {
    e.preventDefault();

    await fetch("/api/tarefas", {
      method: "POST",
      body: JSON.stringify({ titulo, descricao }),
    });

    setTitulo("");
    setDescricao("");
    carregar();
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>CRUD de Tarefas</h1>

      <form onSubmit={criar}>
        <input
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
        <br />
        <textarea
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <br />
        <button type="submit">Criar</button>
      </form>

      <h2>Lista:</h2>
      <ul>
        {tarefas.map((t) => (
          <li key={t.id}>
            <b>{t.titulo}</b> – {t.descricao}
          </li>
        ))}
      </ul>
    </div>
  );
}
