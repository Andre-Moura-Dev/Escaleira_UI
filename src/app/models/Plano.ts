export interface Plano {
    idPlano: number;
    idServico: number; // FK TBL_SERVICOS
    nome: string;
    descricao: string;
    duracaoMeses: number;
    preco: number;
    ativo: boolean;
    ordemExibicao: number;
    criadoEm: Date | string | null;
    atualizadoEm: Date | string | null;
}