import { getProdutoPorId } from '@/data/produtos'
import type { ComboItemSlot, ComboSelecao, Produto, TamanhoCodigo } from '@/types'

type ComboSelecoesInput = Record<string, string> | ComboSelecao[] | undefined

/** Desconto único sobre o total das pizzas do combo (bebida permanece no preço cheio). */
export const DESCONTO_PIZZAS_COMBO = 5

export function tamanhoSlotCombo(slot: ComboItemSlot): TamanhoCodigo {
  if (slot.tamanhoCodigo) return slot.tamanhoCodigo
  if (/35\s*cm/i.test(slot.titulo)) return 'G'
  return 'P'
}

function round2(n: number): number {
  return Math.round(n * 100) / 100
}

function produtoIdDoSlot(selecoes: ComboSelecoesInput, slotId: string): string | undefined {
  if (!selecoes) return undefined
  if (Array.isArray(selecoes)) return selecoes.find((s) => s.slotId === slotId)?.produtoId
  return selecoes[slotId]
}

function precoNoSlot(item: Produto, slot: ComboItemSlot): number {
  return item.precos[tamanhoSlotCombo(slot)] * slot.quantidade
}

function minSlotCategoria(slot: ComboItemSlot, categoria: Produto['categoria']): number {
  let min = Infinity
  for (const oid of slot.opcoesIds) {
    const item = getProdutoPorId(oid)
    if (item?.categoria !== categoria) continue
    min = Math.min(min, precoNoSlot(item, slot))
  }
  return Number.isFinite(min) ? min : 0
}

function somaSlots(
  produto: Produto,
  categoria: Produto['categoria'],
  selecoes: ComboSelecoesInput,
  fallbackMinimo: boolean,
): number {
  if (!produto.comboItens?.length) return 0
  let total = 0
  for (const slot of produto.comboItens) {
    const pid = produtoIdDoSlot(selecoes, slot.id)
    const escolhido = pid ? getProdutoPorId(pid) : undefined
    if (escolhido?.categoria === categoria) {
      total += precoNoSlot(escolhido, slot)
      continue
    }
    if (fallbackMinimo) total += minSlotCategoria(slot, categoria)
  }
  return total
}

function totalCombo(produto: Produto, selecoes: ComboSelecoesInput, pizzasMinimas: boolean, bebidasMinimas: boolean): number {
  const pizzas = somaSlots(produto, 'pizzas', selecoes, pizzasMinimas)
  const desconto = pizzas > 0 ? DESCONTO_PIZZAS_COMBO : 0
  const bebidas = somaSlots(produto, 'bebidas', selecoes, bebidasMinimas)
  return round2(pizzas - desconto + bebidas)
}

/** Preço unitário: pizzas escolhidas (ou a mais barata do slot) − R$ 5 + bebidas escolhidas. */
export function precoComboUnitario(
  produto: Produto,
  _tamanho: TamanhoCodigo,
  selecoes?: ComboSelecoesInput,
): number {
  if (produto.categoria !== 'combos' || !produto.comboPrecoBebidaSeparado) {
    return produto.precos[_tamanho]
  }
  return totalCombo(produto, selecoes ?? {}, true, false)
}

/** Menor preço do cardápio: pizzas mais baratas − R$ 5 + bebidas mais baratas. */
export function precoComboMinimo(produto: Produto, tamanho: TamanhoCodigo = 'P'): number {
  if (produto.categoria !== 'combos' || !produto.comboPrecoBebidaSeparado || !produto.comboItens?.length) {
    return produto.precos[tamanho]
  }
  return totalCombo(produto, {}, true, true)
}
