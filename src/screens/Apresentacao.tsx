// Tela de Apresentação — primeira coisa que a pessoa vê antes do chat com
// o Mentor: vídeo de boas-vindas do fundador e um resumo rápido do método
// dos 45 dias. Só aparece uma vez por navegador, a não ser que a pessoa
// limpe o localStorage ou use "Não quero ver isso de novo" (persistido em
// src/lib/introPreference.ts).
//
// Simplificação assumida: o vídeo é um placeholder — sem arquivo real
// ainda. Basta trocar o <VideoPlaceholder> por um <video> de verdade (ou
// um embed do YouTube/Vimeo) quando o vídeo estiver pronto.

import { useNavigate } from 'react-router-dom'
import { markIntroSeen } from '../lib/introPreference'

const STEPS = [
  { title: 'Deixa', text: 'O Mentor te ajuda a reconhecer o que dispara o hábito que você quer mudar.' },
  { title: 'Rotina', text: 'Juntos, vocês montam uma ação pequena e realista para os próximos 45 dias.' },
  { title: 'Recompensa', text: 'Cada dia cumprido vira moeda — e prova de que você é capaz de mudar.' },
]

function VideoPlaceholder() {
  return (
    <div className="video-placeholder">
      <div className="video-placeholder-play">▶</div>
      <div className="video-placeholder-label">Mensagem de boas-vindas do fundador</div>
      <div className="video-placeholder-hint">(vídeo em breve)</div>
    </div>
  )
}

export function Apresentacao() {
  const navigate = useNavigate()

  function handleStart() {
    navigate('/mentor')
  }

  function handleDontShowAgain() {
    markIntroSeen()
    navigate('/mentor')
  }

  return (
    <div className="apresentacao-screen">
      <div className="apresentacao-content">
        <VideoPlaceholder />

        <h1 className="apresentacao-title">Bem-vindo ao Endoorfina 45</h1>
        <p className="apresentacao-lead">
          Um método simples para mudar um hábito em 45 dias, um passo de cada vez.
        </p>

        <div className="apresentacao-steps">
          {STEPS.map((s, i) => (
            <div className="apresentacao-step" key={s.title}>
              <div className="apresentacao-step-num">{i + 1}</div>
              <div>
                <div className="apresentacao-step-title">{s.title}</div>
                <div className="apresentacao-step-text">{s.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="apresentacao-footer">
        <button type="button" className="btn btn-primary quick-replies-confirm" onClick={handleStart}>
          Começar
        </button>
        <button type="button" className="link-button" onClick={handleDontShowAgain}>
          Não quero ver isso de novo
        </button>
      </div>
    </div>
  )
}
