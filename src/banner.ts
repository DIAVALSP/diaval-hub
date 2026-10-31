export interface Banner {
  icon: string
  /** Linhas do banner — primeira recebe destaque, demais ficam mais discretas. */
  lines: string[]
}

// 31/10/2026: parabéns pela reta do Simulado do ENEM e do SARESP 9º ano + reforço do Provão e do ENEM (4 a 15/11).

/**
 * Mensagem informativa exibida no topo do portal.
 * Trocar conteúdo aqui quando a mensagem da semana mudar.
 */
export const BANNER: Banner = {
  icon: '🎉',
  lines: [
    'Parabéns, rede! Simulado do ENEM e SARESP do 9º ano feitos. Agora é a reta final: Provão e ENEM!',
    'Provão Paulista: 3ª série em 4 e 5/11, 2ª série em 10 e 11/11 e 1ª série em 12 e 13/11. ENEM: 8 e 15/11. ' +
      'Garanta que todo estudante esteja presente e chegue no horário. Nas aulas desta semana, retome com a turma ' +
      'o resultado do Simulado: cada questão revisada é ponto a mais na prova.',
  ],
}
