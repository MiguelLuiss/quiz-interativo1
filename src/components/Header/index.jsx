import styles from "./Header.module.css";

export default function Header({ current, total }) {
  return (
    <header>
      <h1>Quiz Interativo</h1>
      <h2>Questão {current} de {total}</h2>
      <span>Tempo: --</span>
    </header>
  );
}
