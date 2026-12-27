export interface Servico {
    idServico: number;
    nome: string;
    slug: string;
    descricao: string;
    ativo: boolean;
    ordemExibicao: number;
    criadoEm?: Date | string;
    atualizadoEm?: Date | string;
}