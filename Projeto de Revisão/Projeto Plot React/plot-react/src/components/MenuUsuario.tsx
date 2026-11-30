import { Link, useNavigate } from "react-router-dom";
import avatar from "../assets/avatar.png";
import { useEffect, useState } from "react";
import { encerrarSessao, obterUsuario } from "../services/sessaoService";


function MenuUsuario() {

    const navigate = useNavigate();
    const [menuAberto, setMenuAberto] = useState(false);

    // Armazena os dados do usuário autenticado
    const [usuario, setUsuario] = useState(obterUsuario);

    function gerenciarLogout() {
        encerrarSessao();
        navigate("/", { replace: true })
    }

    // Atualiza os dados do usuário quando o perfil é alterado
    useEffect(() => {
        function atualizarUsuario() {
            setUsuario(obterUsuario());
        }

        window.addEventListener("usuarioAtualizado", atualizarUsuario);

        return () => {
            window.removeEventListener("usuarioAtualizado", atualizarUsuario);
        }
    }, [])

    return (
        <div className="menu-usuario">
            <button className="usuario" type="button" onClick={() => setMenuAberto(!menuAberto)}>
                <img src={usuario?.fotoPerfil || avatar} alt="Foto de perfil" />
                <span>Olá, {usuario?.nome}!</span>
                <i className="fa-solid fa-chevron-down"></i>
            </button>

            <div id="opcoes-usuario" 
                className={`opcoes-usuario ${menuAberto ? "aberto" : ""}`}>
                <Link to="/perfil" onClick={() => setMenuAberto(false)}>
                    <i className="fa-solid fa-user"></i>
                    Meu Perfil
                </Link>

                <button type="button" onClick={gerenciarLogout}>
                    <i className="fa-solid fa-right-from-bracket"></i>
                    Sair
                </button>
            </div>
        </div>
    );
}

export default MenuUsuario;