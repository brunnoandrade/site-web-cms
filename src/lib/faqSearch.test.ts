import { describe, expect, it } from 'vitest'

import { matchQuestions, splitMatch } from './faqSearch'

const item = (topic: string, question: string) => ({ topic, question, href: `/${question}/` })

const items = [
  item('Conta Digio', 'A digioConta tem tarifas?'),
  item('Cartão Digio', 'Minha conta parcelada não foi paga, e agora?'),
  item('Cartão Digio', 'Como parcelar uma conta/boleto?'),
  item('Pix', 'O que é o Pix?'),
]

describe('matchQuestions', () => {
  it('needs at least 3 characters', () => {
    expect(matchQuestions(items, 'co')).toEqual([])
    expect(matchQuestions(items, '  co  ')).toEqual([])
  })

  it('lists "Topic: question" in alphabetical order, matching the question title only', () => {
    expect(matchQuestions(items, 'conta').map((result) => result.label)).toEqual([
      'Cartão Digio: Como parcelar uma conta/boleto?',
      'Cartão Digio: Minha conta parcelada não foi paga, e agora?',
      'Conta Digio: A digioConta tem tarifas?',
    ])
    expect(matchQuestions(items, 'cartão')).toEqual([])
  })

  it('ignores accents and case', () => {
    expect(matchQuestions(items, 'NAO FOI')).toHaveLength(1)
    expect(matchQuestions(items, 'que e o')[0]?.href).toBe('/O que é o Pix?/')
  })
})

describe('splitMatch', () => {
  it('finds the typed term in the original text, with or without accents', () => {
    expect(splitMatch('Meu cartão Digio', 'CARTAO')).toEqual(['Meu ', 'cartão', ' Digio'])
    expect(splitMatch('Meu cartão', 'pix')).toEqual(['Meu cartão', '', ''])
  })
})
