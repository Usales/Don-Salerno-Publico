import { precoComboMinimo, precoComboUnitario } from '@/lib/precoCombo'
import type { Produto } from '@/types'

const pizzaBarata: Produto = {
  id: 'p8',
  nome: 'Presunto e Mussarela',
  slug: 'presunto-e-mussarela',
  categoria: 'pizzas',
  descricao: '',
  ingredientes: [],
  alergenos: [],
  tempoPreparoMin: 22,
  imagem: '',
  precos: { P: 39.9, M: 39.9, G: 59.99 },
  massas: [],
  adicionais: [],
}

const pizzaCara: Produto = {
  id: 'p19',
  nome: 'Carne Seca com Catupiry',
  slug: 'carne-seca-com-catupiry',
  categoria: 'pizzas',
  descricao: '',
  ingredientes: [],
  alergenos: [],
  tempoPreparoMin: 25,
  imagem: '',
  precos: { P: 59.9, M: 59.9, G: 79.99 },
  massas: [],
  adicionais: [],
}

jest.mock('@/data/produtos', () => ({
  getProdutoPorId: (id: string) => {
    if (id === 'p8') return pizzaBarata
    if (id === 'p19') return pizzaCara
    if (id === 'be-coca-2l') {
      return {
        id: 'be-coca-2l',
        nome: 'Coca-Cola 2 L',
        slug: 'coca-cola-2l',
        categoria: 'bebidas',
        descricao: '',
        ingredientes: [],
        alergenos: [],
        tempoPreparoMin: 2,
        imagem: '',
        precos: { P: 13, M: 13, G: 13 },
        massas: [],
        adicionais: [],
      }
    }
    if (id === 'be-guarana-15l') {
      return {
        id: 'be-guarana-15l',
        nome: 'Refrigerante Guaraná Mineiro 1,5 L',
        slug: 'guarana-mineiro-15l',
        categoria: 'bebidas',
        descricao: '',
        ingredientes: [],
        alergenos: [],
        tempoPreparoMin: 2,
        imagem: '',
        precos: { P: 10, M: 10, G: 10 },
        massas: [],
        adicionais: [],
      }
    }
    if (id === 'be-coca-lata') {
      return {
        id: 'be-coca-lata',
        nome: 'Coca-Cola Lata 350 ml',
        slug: 'coca-cola-lata-350ml',
        categoria: 'bebidas',
        descricao: '',
        ingredientes: [],
        alergenos: [],
        tempoPreparoMin: 2,
        imagem: '',
        precos: { P: 7.7, M: 7.7, G: 7.7 },
        massas: [],
        adicionais: [],
      }
    }
    return undefined
  },
}))

const comboCasal: Produto = {
  id: 'cb2',
  nome: 'Combo Casal',
  slug: 'combo-casal',
  categoria: 'combos',
  descricao: '',
  ingredientes: [],
  alergenos: [],
  tempoPreparoMin: 22,
  imagem: '/combos/combo-casal.png',
  precos: { P: 54.99, M: 54.99, G: 54.99 },
  comboPrecoBebidaSeparado: true,
  comboItens: [
    {
      id: 'pizza1',
      titulo: 'Pizza 35cm',
      quantidade: 1,
      opcoesIds: ['p8', 'p19'],
      tamanhoCodigo: 'G',
    },
    {
      id: 'bebida1',
      titulo: 'Refrigerante 1,5 L ou 2 L',
      quantidade: 1,
      opcoesIds: ['be-coca-2l', 'be-guarana-15l'],
    },
  ],
  massas: [],
  adicionais: [],
}

const comboIndividual: Produto = {
  id: 'cb1',
  nome: 'Combo Individual',
  slug: 'combo-individual',
  categoria: 'combos',
  descricao: '',
  ingredientes: [],
  alergenos: [],
  tempoPreparoMin: 18,
  imagem: '/combos/combo-individual.png',
  precos: { P: 34.9, M: 34.9, G: 34.9 },
  comboPrecoBebidaSeparado: true,
  comboItens: [
    {
      id: 'pizza1',
      titulo: 'Pizza 25cm',
      quantidade: 1,
      opcoesIds: ['p8'],
      tamanhoCodigo: 'P',
    },
    {
      id: 'bebida1',
      titulo: 'Refrigerante Lata 350ml',
      quantidade: 1,
      opcoesIds: ['be-coca-lata'],
    },
  ],
  massas: [],
  adicionais: [],
}

describe('precoCombo', () => {
  it('usa o preço da pizza grande escolhida, desconta R$ 5 e soma a bebida', () => {
    expect(precoComboUnitario(comboCasal, 'P', { pizza1: 'p8', bebida1: 'be-coca-2l' })).toBe(67.99)
    expect(precoComboUnitario(comboCasal, 'P', { pizza1: 'p19', bebida1: 'be-guarana-15l' })).toBe(84.99)
  })

  it('usa pizza pequena no combo individual − R$ 5 + lata', () => {
    expect(precoComboUnitario(comboIndividual, 'P', { pizza1: 'p8', bebida1: 'be-coca-lata' })).toBe(42.6)
    expect(precoComboMinimo(comboIndividual)).toBe(42.6)
  })

  it('sem bebida escolhida, cobra pizzas mínimas − R$ 5', () => {
    expect(precoComboUnitario(comboCasal, 'P', {})).toBe(54.99)
  })

  it('calcula o menor preço possível para o cardápio', () => {
    expect(precoComboMinimo(comboCasal)).toBe(64.99)
  })

  it('soma o mínimo de cada pizza e bebida no combo festa', () => {
    const comboFesta: Produto = {
      id: 'cb6',
      nome: 'Combo Festa',
      slug: 'combo-festa',
      categoria: 'combos',
      descricao: '',
      ingredientes: [],
      alergenos: [],
      tempoPreparoMin: 38,
      imagem: '/combos/combo-festa.png',
      precos: { P: 174.97, M: 174.97, G: 174.97 },
      comboPrecoBebidaSeparado: true,
      comboItens: [
        { id: 'pizza1', titulo: 'Pizza 35cm (1ª)', quantidade: 1, opcoesIds: ['p8'], tamanhoCodigo: 'G' },
        { id: 'pizza2', titulo: 'Pizza 35cm (2ª)', quantidade: 1, opcoesIds: ['p8'], tamanhoCodigo: 'G' },
        { id: 'pizza3', titulo: 'Pizza 35cm (3ª)', quantidade: 1, opcoesIds: ['p8'], tamanhoCodigo: 'G' },
        { id: 'bebida1', titulo: 'Refrigerante (1º)', quantidade: 1, opcoesIds: ['be-guarana-15l', 'be-coca-2l'] },
        { id: 'bebida2', titulo: 'Refrigerante (2º)', quantidade: 1, opcoesIds: ['be-guarana-15l', 'be-coca-2l'] },
      ],
      massas: [],
      adicionais: [],
    }

    expect(precoComboMinimo(comboFesta)).toBe(194.97)
  })
})
