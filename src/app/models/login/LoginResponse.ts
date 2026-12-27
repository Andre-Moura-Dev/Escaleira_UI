export type TipoUsuario = "ADMINISTRADOR" | "VISITANTE";

export interface LoginResponse {
    accessToken: string;
    refreshToken: string;

    idUsuario: number;
    tipoUsuario: TipoUsuario;
}