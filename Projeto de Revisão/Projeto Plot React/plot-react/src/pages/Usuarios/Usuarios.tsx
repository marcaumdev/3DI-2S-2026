
import MenuLateral from "../../components/MenuLateral";
import MenuUsuario from "../../components/MenuUsuario";
import "./Usuarios.css";

function Usuarios() {
    return (
        <div className="layout-principal">

            <MenuLateral />

            <main className="conteudo-principal pagina-usuarios">

                <header className="cabecalho">
                    <div className="titulo-pagina">
                        <h1>Usuários</h1>
                        <p>Cadastre, edite ou remova usuários do sistema.</p>
                    </div>

                    <MenuUsuario />
                </header>

                {/* FORMULÁRIO DE USUÁRIOS */}
                <section className="secao-usuarios">

                    <h2>Cadastrar Usuário</h2>

                    <form className="formulario-usuario">

                        <div className="coluna-formulario">

                            <div className="campo-formulario">
                                <label htmlFor="nome">Nome</label>
                                <input type="text" id="nome" placeholder="Digite o nome completo" />
                            </div>

                            <div className="campo-formulario">
                                <label htmlFor="email">E-mail</label>
                                <input type="email" id="email" placeholder="Digite o e-mail" />
                            </div>

                            <div className="campo-formulario">
                                <label htmlFor="tipo">Tipo de usuário</label>
                                <select id="tipo">
                                    <option value="Admin">Administrador</option>
                                    <option value="Usuario">Usuário</option>
                                </select>
                            </div>

                        </div>

                        <div className="coluna-formulario">

                            <div className="campo-formulario">
                                <label htmlFor="foto">Foto</label>
                                <label htmlFor="foto" className="campo-arquivo">
                                    <i className="fa-solid fa-download"></i>
                                    <span>Selecione o arquivo desejado</span>
                                </label>
                                <input type="file" id="foto" accept="image/*" hidden />
                            </div>

                            <div className="campo-formulario">
                                <label htmlFor="senha">Senha</label>
                                <input type="password" id="senha" placeholder="Digite a senha" />
                            </div>

                            <div className="campo-formulario">
                                <label htmlFor="status">Status</label>
                                <select id="status">
                                    <option value="true">Ativo</option>
                                    <option value="false">Inativo</option>
                                </select>
                            </div>

                            <div className="botoes-formulario">
                                <button type="button" className="botao-limpar">
                                    Limpar
                                </button>

                                <button type="button" className="botao-salvar">
                                    <i className="fa-solid fa-floppy-disk"></i>
                                    Salvar Usuário
                                </button>
                            </div>

                        </div>

                    </form>
                </section>

                {/* USUÁRIOS CADASTRADOS */}
                <section className="secao-usuarios usuarios-cadastrados">

                    <h2>Usuários Cadastrados</h2>

                    <div className="filtros-usuarios">

                        <div className="pesquisa-usuario">
                            <i className="fa-solid fa-magnifying-glass"></i>
                            <input type="search" placeholder="Buscar por nome ou e-mail" />
                        </div>

                        <div className="filtro-usuario">
                            <label htmlFor="filtro-tipo">Tipo de usuário</label>
                            <select id="filtro-tipo">
                                <option value="">Todos</option>
                                <option value="Admin">Administrador</option>
                                <option value="Usuario">Usuário</option>
                            </select>
                        </div>

                        <div className="filtro-usuario">
                            <label htmlFor="filtro-status">Status</label>
                            <select id="filtro-status">
                                <option value="">Todos</option>
                                <option value="true">Ativo</option>
                                <option value="false">Inativo</option>
                            </select>
                        </div>

                    </div>

                    <div className="tabela-usuarios">
                        <table>
                            <thead>
                                <tr>
                                    <th>Nome</th>
                                    <th>Email</th>
                                    <th>Tipo</th>
                                    <th>Status</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr>
                                    <td>Usuário Exemplo</td>
                                    <td>usuario@exemplo.com</td>
                                    <td>Administrador</td>
                                    <td className="status-ativo">Ativo</td>
                                    <td className="acoes">
                                        <button type="button" className="botao-acao" title="Editar">
                                            <i className="fa-regular fa-pen-to-square"></i>
                                        </button>

                                        <button type="button" className="botao-acao" title="Excluir">
                                            <i className="fa-regular fa-trash-can"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                </section>

            </main>
        </div>
    );
}

export default Usuarios;
