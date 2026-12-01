import Diary from "./Diary";

function DiariesList() {
  const diaries = [
    {
      id: 1,
      title: "",
      body: ".",
      date: "",
    },
    {
      id: 2,
      title: "",
      body: "",
      date: "",
    },
    {
      id: 3,
      title: "",
      body: "",
      date: "",
    },
  ];

  return (
    <>
      <h1>Dienasgrāmata</h1>

      {diaries.map((diary) => {
        return <Diary key={diary.id} {...diary} />;
      })}
    </>
  );
}

export default DiariesList;