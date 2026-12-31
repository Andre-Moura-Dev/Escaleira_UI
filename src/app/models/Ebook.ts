type CategoriaEbook = "NUTRICAO" | "TREINAMENTO";

export interface Ebook {
    idEbook: number;
    titulo: string;
    slug: string;
    descricao: string;
    categoria: CategoriaEbook;
    preco: number;
    capaUrl: string;
    arquivoUrl: string;
    ativo: boolean | null;
    criadoEm: Date | string | null;
    atualizadoEm: Date | string | null; 
}