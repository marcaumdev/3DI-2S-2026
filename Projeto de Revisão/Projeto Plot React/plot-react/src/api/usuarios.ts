import type { usuario } from "../types/usuario";
import { api } from "./api";

// Lista os usuários cadastrados
export async function listarUsuarios(): Promise<usuario[]>{
    const resposta = await api.get<usuario[]>("Usuario");

    return resposta.data;
}

// Busca um usuário pelo ID
export async function buscarUsuarioPorId(id: number): Promise<usuario>{
    const resposta = await api.get<usuario>(`Usuario/${id}`)

    return resposta.data;
}

//Cadastra um novo usuário
export async function cadastrarUsuario(dados: FormData): Promise<usuario>{
    const resposta = await api.post<usuario>("Usuario", dados);

    return resposta.data;
}

// Atualiza os dados de um usuário
export async function editarUsuario(id: number, dados: FormData): Promise<void>{
    await api.put(`Usuario/${id}`, dados);
}

// Exclui um usuário
export async function excluirUsuario(id: number): Promise<void>{
    await api.delete(`Usuario/${id}`)
}