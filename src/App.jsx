import { useState } from "react";
import { questions } from "./data/questions.js";
import Header from "./components/Header/index.jsx";
import QuestionCard from "./components/QuestionCard/index.jsx";

export default function App() {
  const [index, setIndex] = useState(0);
  const current = questions[index];

  function next() {
    if (index < questions.length - 1) {
      setIndex(index + 1);
    } else {
      alert("Quiz finalizado!");
    }
  }

  return (
    <div>
      <Header atual={index + 1} total={questions.length} />
      <QuestionCard pergunta={current} aoProximo={next} />
    </div>
  );
}
