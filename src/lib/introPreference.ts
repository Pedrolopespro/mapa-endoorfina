// Preferência "não ver mais" a tela de Apresentação — única coisa que
// este protótipo guarda entre sessões (o resto do estado é só em
// memória, ver src/state/AppStateContext.tsx). Isolado num módulo próprio
// e sempre com try/catch porque localStorage pode falhar (modo privado,
// navegador embutido de algum app, etc.) e isso não pode quebrar o app.

const KEY = 'endoorfina45_intro_seen'

export function hasSeenIntro(): boolean {
  try {
    return window.localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export function markIntroSeen(): void {
  try {
    window.localStorage.setItem(KEY, '1')
  } catch {
    // Sem localStorage disponível — a pessoa só vai ver a apresentação
    // de novo na próxima visita. Não é crítico para um protótipo.
  }
}

export function resetIntroSeen(): void {
  try {
    window.localStorage.removeItem(KEY)
  } catch {
    // idem
  }
}
