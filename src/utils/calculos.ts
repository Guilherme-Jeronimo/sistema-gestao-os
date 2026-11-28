import type { ItemServico } from '../types/ordemServico';

export function calcularTotalOS(itens: ItemServico[]): number {
    let total = 0;
    for (const item of itens) {
        total += item.quantidade * item.valorUnitario;
    }
    return total;
}

export function contarTotalPecas(itens: ItemServico[]) : number {
    let total = 0;
    for (const item of itens) {
        total += item.quantidade
    }