type EstadoConteudo = "PUBLICADO" | "OCULTO";

export interface Conteudo {
    idConteudo: string;
    titulo: string;
    slug: string;
    resumo: string;
    conteudo: EstadoConteudo;
    imagemUrl?: string;
    publicado: boolean;
    dataPublicacao: Date | string | null;
    criadoEm?: Date | string | null;
    atualizadoEm?: Date | string | null;
}