import { TipoUsuario } from "./login/LoginResponse";

export interface Usuario {
    idUsuario: number;
    nome: string;
    email: string;
    senha?: string;
    tipoUsuario: TipoUsuario;
    ativo: boolean;
    criadoEm?: Date | string;
    atualizadoEm?: Date | string;
}