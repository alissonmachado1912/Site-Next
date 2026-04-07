import "../home.css";
import "../navbar.css";

export default function MeusPlanos() {
  return (
    <>
      <div className="navbar">
        <a href="/">Home</a>
        <a href="/meusPlanos">Meus Planos</a>
        <a href="/sobre">Sobre</a>
      </div>

      <div className="cont">
        <h1>Meus Planos</h1>

        <p>
          Após concluir o SENAI, pretendo seguir carreira na área, buscando
        uma oportunidade de estágio para ganhar experiência prática no
        mercado de trabalho. Além disso, também quero ingressar em uma
        faculdade para continuar meus estudos e me
        especializar ainda mais.
        </p>
      </div>
    </>
  );
}