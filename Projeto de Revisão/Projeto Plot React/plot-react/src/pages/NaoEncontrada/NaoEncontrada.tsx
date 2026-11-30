
import { Link } from "react-router-dom";
import "./NaoEncontrada.css";

import claquete404 from "../../assets/claquete-plot.svg";

function NaoEncontrada() {
    return (
        <main className="pagina-404">
                <img src={claquete404} alt="Claquete cinematográfica com erro 404" className="imagem-404" />

                <h1>Cena não encontrada!</h1>

                <p>Parece que essa página ficou fora do roteiro. Mas calma, ainda temos muitos filmes para você descobrir!</p>

                <Link to="/home" className="botao-404">
                    <i className="fa-solid fa-clapperboard"></i>
                    Voltar ao catálogo
                </Link>
        </main>
    );
}

export default NaoEncontrada;
