/**
 * Dados institucionais (rodapé, contato).
 * Preencha CNPJ e razão social quando formalizados; telefone deve bater com o WhatsApp.
 */
export const empresa = {
  nomeFantasia: 'Don Salerno',
  razaoSocial: 'Don Salerno',
  endereco: 'Av. Hilário Sebastião de Figueiredo - Santo Hilario, Goiânia - GO, 74780-250',
  telefoneLabel: '+55 62 9444-5929',
  telefoneHref: 'tel:+556294445929',
  whatsappDigits: '556294445929',
  /** Vazio = linha de CNPJ oculta no rodapé */
  cnpj: '',
} as const
