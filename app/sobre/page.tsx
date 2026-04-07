import "../home.css";
import "../navbar.css";

export default function Sobre() {
  return (
    <>
      <div className="navbar">
        <a href="/">Home</a>
        <a href="/meusPlanos">Meus Planos</a>
        <a href="/sobre">Sobre</a>
      </div>

      <div className="cont">
        <h1>Sobre</h1>

        <p>
          Este site foi criado a partir de um exercício em aula do professor Wellington.
        </p>
      </div>
    </>
  );
}