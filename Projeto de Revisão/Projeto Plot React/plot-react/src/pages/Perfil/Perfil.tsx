
import MenuLateral from "../../components/MenuLateral";
import MenuUsuario from "../../components/MenuUsuario";

import avatar from "../../assets/avatar.png";

import "./Perfil.css";
import { obterUsuario } from "../../services/sessaoService";
import { useEffect, useState, type FormEvent } from "react";
import { buscarUsuarioPorId, editarUsuario } from "../../api/usuarios";

function Perfil() {
    // Recupera os dados do usuário armazenados na sessão
    const usuarioLogado = obterUsuario();

    // Armazena os dados pessoais do usuário
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [fotoPerfil, setFotoPerfil] = useState("");

    // Armazena a nova senha digitada pelo usuário
    const [senha, setSenha] = useState("");

    //Controla o carregamento de dados
    const [carregando, setCarregando] = useState(true);

    // Armazena o arquivo de imagem selecionado pelo usuário
    const [arquivoImagem, setArquivoImagem] = useState<File | null>(null);

    // Armazena o endereço da imagem que será exibida na tela
    const [visualizacaoFoto, setVisualizacaoFoto] = useState("");

    // Controla se os dados estão sendo enviados para API
    const [salvando, setSalvando] = useState(false);

    // Carrega os dados do perfil quando a página é aberta
    useEffect(() => {
        async function carregarPerfil() {
            if (!usuarioLogado) {
                setCarregando(false);
                return;
            }

            try {
                console.log(usuarioLogado)
                const usuario = await buscarUsuarioPorId(usuarioLogado.idUsuario);

                setNome(usuario.nome);
                setEmail(usuario.email)
                setFotoPerfil(usuario.fotoPerfil || "");
                setVisualizacaoFoto(usuario.fotoPerfil || "");

            } catch (error) {
                console.error("Erro ao carregar o perfil:", error);
                alert("Não foi possível carregar o perfil");
            } finally {
                setCarregando(false);
            }
        }
        carregarPerfil();
    }, [usuarioLogado?.idUsuario]);

    // Armazena a nova foto selecionada pelo usuário
    function selecionarFoto(arquivo: File | null) {
        setArquivoImagem(arquivo);
    }

    // Restaura os dados do usuário cadastrados na API
    async function limparFormulario() {
        if (!usuarioLogado) return;

        try {
            const usuario = await buscarUsuarioPorId(usuarioLogado.idUsuario);

            setNome(usuario.nome);
            setEmail(usuario.email);
            setSenha("");
            setFotoPerfil(usuario.fotoPerfil || "");
            setVisualizacaoFoto(usuario.fotoPerfil || "");
            setArquivoImagem(null);

            const campoFoto = document.getElementById("arquivo-foto") as HTMLInputElement;

            if (campoFoto) {
                campoFoto.value = "";
            }
        } catch (error) {
            console.error("Erro ao restaurar dados:", error);
        }
    }

    // Atualiza os dados do usuário
    async function salvarPerfil(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault();

        if (!usuarioLogado || salvando) return;

        const dados = new FormData();

        dados.append("Nome", nome);
        dados.append("Email", email);

        if (senha) {
            dados.append("Senha", senha);
        }

        if (arquivoImagem) {
            dados.append("ArquivoImagem", arquivoImagem);
        }

        try {
            setSalvando(true);

            await editarUsuario(usuarioLogado.idUsuario, dados);

            const usuarioAtualizado = await buscarUsuarioPorId(usuarioLogado.idUsuario);

            setNome(usuarioAtualizado.nome);
            setEmail(usuarioAtualizado.email);
            setSenha("");
            setFotoPerfil(usuarioAtualizado.fotoPerfil || "");
            setVisualizacaoFoto(usuarioAtualizado.fotoPerfil || "");
            setArquivoImagem(null);

            const campoFoto = document.getElementById("arquivo-foto") as HTMLInputElement;

            if (campoFoto) {
                campoFoto.value = "";
            }

            const usuarioSessao = {
                ...usuarioLogado,
                nome: usuarioAtualizado.nome,
                email: usuarioAtualizado.email,
                fotoPerfil: usuarioAtualizado.fotoPerfil
            };

            sessionStorage.setItem("usuario", JSON.stringify(usuarioSessao));

            window.dispatchEvent(new Event("usuarioAtualizado"));

            alert("Perfil atualizado com sucesso!")

        } catch (error) {
            console.error("Erro ao atualizar perfil:", error)
            alert("Não foi possível atualizar o perfil.")
        } finally {
            setSalvando(false);
        }
    }

    // Atualiza a pré-visualização quando uma nova foto é selecionada
    useEffect(() => {
        if (!arquivoImagem) {
            setVisualizacaoFoto(fotoPerfil);
            return;
        }

        const url = URL.createObjectURL(arquivoImagem);
        setVisualizacaoFoto(url);

        return () => URL.revokeObjectURL(url);
    }, [arquivoImagem, fotoPerfil]);

    // Exibe uma mensagem enquanto os dados ainda estão carregando
    if (carregando) {
        return <p>Carregando perfil...</p>
    }

    return (
        <div className="layout-principal">

            <MenuLateral />

            <main className="conteudo-principal">

                <header className="cabecalho">

                    <div className="titulo-pagina">
                        <h1>Meu Perfil</h1>
                        <p>Edite suas informações pessoais.</p>
                    </div>

                    <MenuUsuario />

                </header>

                <section className="conteudo-perfil">

                    {/* FOTO DE PERFIL */}
                    <section className="foto-perfil">

                        <h2>Foto de perfil</h2>

                        <div className="alterar-foto">

                            <img src={visualizacaoFoto || avatar} alt="Foto de perfil" />

                            <label htmlFor="arquivo-foto" className="botao-foto">
                                <i className="fa-solid fa-camera"></i>
                            </label>

                            <input
                                type="file"
                                id="arquivo-foto"
                                accept="image/*"
                                onChange={(e) =>
                                    selecionarFoto(e.target.files?.[0] || null)
                                }
                            />

                        </div>

                        <p>Clique para alterar sua foto</p>

                    </section>

                    {/* DADOS PESSOAIS */}
                    <section className="dados-pessoais">

                        <h2>Dados pessoais</h2>

                        <form className="formulario-perfil" onSubmit={salvarPerfil}>

                            <div className="campo-formulario">
                                <label htmlFor="nome">Nome</label>
                                <input type="text" id="nome" name="nome"
                                    placeholder="Digite o nome completo"
                                    value={nome}
                                    onChange={(e) => setNome(e.target.value)}
                                    required />
                            </div>

                            <div className="campo-formulario">
                                <label htmlFor="email">E-mail</label>
                                <input type="email" id="email" name="email"
                                    placeholder="Digite o e-mail"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required />
                            </div>

                            <div className="campo-formulario">
                                <label htmlFor="senha">Senha</label>
                                <input type="password" id="senha" name="senha"
                                    placeholder="Deixe em branco para manter a senha"
                                    value={senha}
                                    onChange={(e) => setSenha(e.target.value)}
                                    minLength={8} />
                            </div>

                            <div className="botoes-formulario">

                                <button
                                    type="button"
                                    className="botao-limpar"
                                    onClick={limparFormulario}>
                                    Limpar
                                </button>

                                <button
                                    type="button"
                                    className="botao-salvar"
                                    disabled={salvando}
                                >
                                    <i className="fa-solid fa-floppy-disk"></i>
                                    {salvando ? "Salvando..." : "Salvar informações"}
                                </button>

                            </div>

                        </form>

                    </section>

                </section>

            </main>

        </div>
    );
}

export default Perfil;
