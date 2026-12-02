import { useState } from "react";

function ToDo({ id, task, completed, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task);

  function handleSave(event) {
    event.preventDefault();

    if (draft.trim() === "") return;

    onEdit(id, draft);
    setIsEditing(false);
  }

  function handleCancel() {
    setDraft(task);
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <article>
        <form onSubmit={handleSave}>
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            autoFocus
          />
          <button type="submit">Save</button>
          <button type="button" onClick={handleCancel}>Reset</button>
        </form>
      </article>
    );
  }

  return (
    <article>
      <label>
        <input
          type="checkbox"
          checked={completed}
          onChange={() => onToggle(id)}
        />
        {task}
      </label>
      <button onClick={() => setIsEditing(true)}>✏️</button>
      <button onClick={() => onDelete(id)}>❌</button>
    </article>
  );
}

export default ToDo;