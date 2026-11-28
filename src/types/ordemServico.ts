export type StatusOS = 'ABERTA' | 'EM ANDAMENTO' | 'CONCLUÍDA' | 'CANCELADA';

export interface ItemServico {
  id: string;
  descricao: string;
  quantidade: number;
  valorUnitario: number;
}

export interface OrdermServico {
    id: number;
    clienteNome: string;
    equipamento: string;
    status: StatusOS;
    itens: ItemServico[];
    valorTotal: number;
}