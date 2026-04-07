import "./home.css";
import "./navbar.css";

export default function Home() {
  return (
    <>
      <div className="navbar">
        <a href="/">Home</a>
        <a href="/meusPlanos">Meus Planos</a>
        <a href="/sobre">Sobre</a>
      </div>

      <div className="cont">
        <h1>Inicio</h1>

        <p>
        Este site foi criado com o objetivo de me apresentar, mostrando um pouco
        sobre quem eu sou, minha rotina atual e meus planos para o futuro.
      </p>

      <p>
        Aqui você poderá conhecer mais sobre minha trajetória no SENAI, meus
        objetivos profissionais e o caminho que pretendo seguir na área de
        tecnologia.
      </p>
      </div>
    </>
  );
}