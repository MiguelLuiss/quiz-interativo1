import "./CartaoPergunta.css"; // nome mais simples para o CSS

export default function CartaoPergunta({ pergunta, aoProximo }) {
  return (
    <section>
      <h2>{pergunta.texto}</h2>

      <div>
        {pergunta.opcoes.map((opcao, i) => (
          <button key={i}>{opcao}</button>
        ))}
      </div>

      <button onClick={aoProximo}>
        Próxima pergunta →
      </button>
    </section>
  );
}
