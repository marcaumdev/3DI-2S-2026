import type { Genero } from "../types/genero";
import { api } from "./api";

export async function listarGeneros() : Promise<Genero[]> {
    
    // Realiza uma requisição GET na API e aguarda a resposta com uma lista de generos
    const resposta = await api.get<Genero[]>("Genero");

    return resposta.data;
}

// Cadastra um novo gênero
export async function CadastrarGenero(nome: string){
    const resposta = await api.post("Genero", { nome });

    return resposta.data;
}