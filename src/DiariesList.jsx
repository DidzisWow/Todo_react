import { useState } from "react";
import Diary from "./Diary";

function DiariesList() {
  const [diaries, setDiaries] = useState([
    {
      id: 1,
      title: "Pirmā diena kursos",
      body: "Šodien sāku mācīties React un uztaisīju savu pirmo komponenti.",
      date: "2026-11-28",
    },
    {
      id: 2,
      title: "Props un state",
      body: "Šodien sapratu, kā komponentes saņem datus un kā darbojas useState.",
      date: "2026-11-29",
    },
    {
      id: 3,
      title: "Saraksti ar map",
      body: "Šodien iemācījos izmantot map un key, lai attēlotu sarakstus.",
      date: "2026-11-30",
    },
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");

  function handleAdd(event) {
    event.preventDefault();

    if (newTitle.trim() === "" || newBody.trim() === "") return;

    const newDiary = {
      id: crypto.randomUUID(),
      title: newTitle,
      body: newBody,
      date: new Date().toISOString().slice(0, 10),
    };

    setDiaries([...diaries, newDiary]);
    setNewTitle("");
    setNewBody("");
  }

  function handleDelete(id) {
    setDiaries((prevDiaries) =>
      prevDiaries.filter((diary) => diary.id !== id)
    );
  }

  function handleEdit(id, newTitle, newBody) {
    setDiaries((prevDiaries) =>
      prevDiaries.map((diary) =>
        diary.id === id
          ? { ...diary, title: newTitle, body: newBody }
          : diary
      )
    );
  }

  return (
    <>
      <h1>Dienasgrāmata</h1>

      {diaries.map((diary) => {
        return (
          <Diary
            key={diary.id}
            {...diary}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        );
      })}

      <form onSubmit={handleAdd}>
        <label>
          Virsraksts
          <input
            value={newTitle}
            onChange={(event) => setNewTitle(event.target.value)}
          />
        </label>
        <label>
          Ieraksts
          <textarea
            value={newBody}
            onChange={(event) => setNewBody(event.target.value)}
          />
        </label>
        <button type="submit">Pievienot</button>
      </form>
    </>
  );
}

export default DiariesList;