import type { OrdemServico } from '../types/ordemServico';

export const ordensIniciais: OrdemServico[] = [
  {
    id: 1,
    clienteNome: 'Carlos Mendes',
    equipamento: 'Notebook Dell Inspiron 15',
    status: 'ABERTA',
    itens: [
      {
        id: '101',
        descricao: 'Formatação e Instalação Windows',
        quantidade: 1,
        valorUnitario: 120,
      },
      {
        id: '102',
        descricao: 'SSD 480GB Kingston',
        quantidade: 1,
        valorUnitario: 240,
      },
    ],
    valorTotal: 360,
  },
  {
    id: 2,
    clienteNome: 'Guilherme Jeronimo',
    equipamento: 'Placa de Video RTX 5070',
    status: 'EM_ANDAMENTO',
    itens: [
        {
            id:'103',
            descricao:'Manutenção da ventoinha',
            quantidade:2,
            valorUnitario:150,
        }
],
valorTotal:300,
},
];