function Diary({ id, title, body, date, onDelete }) {
  return (
    <article>
      <h2>{title}</h2>
      <p>{body}</p>
      <small>{date}</small>
      <div>
        <button onClick={() => onDelete(id)}>❌</button>
      </div>
    </article>
  );
}

export default Diary;