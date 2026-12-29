type StatusAgendamento = "PENDENTE" | "CONFIRMADO" | "RECUSADO" | "CANCELADO";

export interface Agendamento {
    idAgendamento: number;
    idServico: number;
    idPlano: number;
    idModalidade: number;
    nomeCliente: string;
    email: string;
    telefone: string;
    dataAgendamento: Date | string | null;
    horarioAgendamento: Date | string | null;
    observacoes: string;
    status: StatusAgendamento;
    criadoEm?: Date | string | null;
    atualizadoEm?: Date | string | null;
}