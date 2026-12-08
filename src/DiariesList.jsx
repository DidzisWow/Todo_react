import { useEffect, useState } from "react";
import Diary from "./Diary";

function getLocalDiaries() {
  const stored = localStorage.getItem("diaries");
  return stored ? JSON.parse(stored) : [];
}

function DiariesList() {
  const [diaries, setDiaries] = useState(getLocalDiaries);
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");

  useEffect(() => {
    localStorage.setItem("diaries", JSON.stringify(diaries));
  }, [diaries]);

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

  return (
    <>
      <h1>Dienasgrāmata</h1>

      {diaries.map((diary) => {
        return <Diary key={diary.id} {...diary} onDelete={handleDelete} />;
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