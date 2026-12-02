import { useState } from "react";

function Diary({ id, title, body, date, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(title);
  const [draftBody, setDraftBody] = useState(body);

  function handleSave(event) {
    event.preventDefault();

    if (draftTitle.trim() === "" || draftBody.trim() === "") return;

    onEdit(id, draftTitle, draftBody);
    setIsEditing(false);
  }

  function handleCancel() {
    setDraftTitle(title);
    setDraftBody(body);
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <article>
        <form onSubmit={handleSave}>
          <input
            value={draftTitle}
            onChange={(event) => setDraftTitle(event.target.value)}
            autoFocus
          />
          <textarea
            value={draftBody}
            onChange={(event) => setDraftBody(event.target.value)}
          />
          <button type="submit">Save</button>
          <button type="button" onClick={handleCancel}></button>
        </form>
      </article>
    );
  }

  return (
    <article>
      <h2>{title}</h2>
      <p>{body}</p>
      <small>{date}</small>
      <div>
        <button onClick={() => setIsEditing(true)}>Edit</button>
        <button onClick={() => onDelete(id)}>❌</button>
      </div>
    </article>
  );
}

export default Diary;