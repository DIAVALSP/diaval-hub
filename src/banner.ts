export interface Banner {
  icon: string
  /** Linhas do banner — primeira recebe destaque, demais ficam mais discretas. */
  lines: string[]
}

// 31/10/2026: parabéns aos professores pela mobilização + reforço do Provão da 3ª série e do ENEM (texto do Jeff).

/**
 * Mensagem informativa exibida no topo do portal.
 * Trocar conteúdo aqui quando a mensagem da semana mudar.
 */
export const BANNER: Banner = {
  icon: '🎉',
  lines: [
    'Parabéns, professor(a)! Fizemos uma grande mobilização até aqui. Agora é a reta final: Provão e ENEM!',
    'Provão Paulista da 3ª série - 4 e 5 de novembro',
    'ENEM - 8 e 15 de novembro',
  ],
}
