import { useState, useEffect } from 'react'

const linhasFake = [
  "> INICIANDO PROTOCOLO FANTASMA...",
  "> Conectando ao servidor principal...",
  "> Quebrando firewall nivel 5...",
  "> Bypass de seguranca... OK",
  "> Acessando sistema interno...",
  "> 0100101010110101010101",
  "> Descriptografando arquivos...",
  "> Rastreando IP... 192.168.0.1",
  "> Apagando rastros...",
  "> Injetando codigo...",
  "> Processando transferencia...",
  "> Validando dados...",
  "> ALERTA: Rastreamento detectado...",
  "> Desviando rastreamento... OK",
  "> Quase la...",
  "> 99% concluido..."
]

const caracteres = '0123456789ABCDEF@#$%&*'

function gerarLinhaMatrix() {
  let s = ''
  for (let i = 0; i < 90; i++) {
    s += caracteres[Math.floor(Math.random() * caracteres.length)] + ' '
  }
  return s
}

export default function Hacker() {
  const [etapa, setEtapa] = useState('inicio')
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState(false)
  const [linhas, setLinhas] = useState([])
  const [matrix, setMatrix] = useState([])

  function tocarSom(url) {
    try {
      const a = new Audio(url)
      a.volume = 0.6
      a.play()
    } catch (e) {}
  }

  function tocarSuspense() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sawtooth'
      osc.frequency.value = 55
      gain.gain.value = 0.04
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      setTimeout(function() {
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1)
        osc.stop(ctx.currentTime + 1)
      }, 28000)
    } catch (e) {}
  }

  function verificarComando() {
    const cmd = texto.trim().toLowerCase()
    if (cmd === 'command357' || cmd === 'comando74') {
      tocarSuspense()
      setEtapa('hacker')
    } else {
      setErro(true)
      setTexto('')
    }
  }

  useEffect(function() {
    if (etapa !== 'hacker') return
    let i = 0
    const intervalo = setInterval(function() {
      if (i < 130) {
        const aleatoria = linhasFake[Math.floor(Math.random() * linhasFake.length)]
        setLinhas(function(ant) { return ant.slice(-16).concat([aleatoria]) })
        i = i + 1
      } else {
        clearInterval(intervalo)
        setEtapa('matrix')
      }
    }, 220)
    return function() { clearInterval(intervalo) }
  }, [etapa])

  // NOVA TELA MATRIX - 7 SEGUNDOS
  useEffect(function() {
    if (etapa !== 'matrix') return
    const intervalo = setInterval(function() {
      const novas = []
      for (let k = 0; k < 28; k++) {
        novas.push(gerarLinhaMatrix())
      }
      setMatrix(novas)
      if (Math.random() > 0.7) {
        tocarSom('https://actions.google.com/sounds/v1/alarms/beep_short.ogg')
      }
    }, 90)
    const timer = setTimeout(function() {
      clearInterval(intervalo)
      setEtapa('transferencia')
      tocarSom('https://www.myinstants.com/media/sounds/cash-register-sound-effect.mp3')
    }, 7000)
    return function() { clearInterval(intervalo); clearTimeout(timer) }
  }, [etapa])

  useEffect(function() {
    if (etapa !== 'transferencia') return
    const timer = setTimeout(function() { setEtapa('musica') }, 8000)
    return function() { clearTimeout(timer) }
  }, [etapa])

  useEffect(function() {
    if (etapa !== 'musica') return
    const timer = setTimeout(function() {
      setEtapa('trollado')
      tocarSom('https://www.myinstants.com/media/sounds/troll-laugh.mp3')
    }, 15000)
    return function() { clearTimeout(timer) }
  }, [etapa])

  if (etapa === 'inicio') {
    return (
      <div style={{ background: 'black', color: '#00ff00', width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', padding: '20px', boxSizing: 'border-box' }}>
        <h1 style={{ fontSize: '22px', textAlign: 'center' }}>DIGITE O COMANDO PARA INICIAR</h1>
        <input
          value={texto}
          onChange={function(e) { setTexto(e.target.value); setErro(false) }}
          onKeyDown={function(e) { if (e.key === 'Enter') { verificarComando() } }}
          placeholder="Digite o comando..."
          autoFocus
          style={{ marginTop: '20px', padding: '14px', fontSize: '20px', width: '100%', maxWidth: '340px', background: '#111', border: '2px solid #00ff00', color: '#00ff00', outline: 'none', textAlign: 'center', borderRadius: '8px' }}
        />
        <button onClick={function() { verificarComando() }} style={{ marginTop: '16px', padding: '12px 30px', fontSize: '16px', background: '#00ff00', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>EXECUTAR</button>
        {erro && <p style={{ color: 'red', marginTop: '14px' }}>ACESSO NEGADO! Comando incorreto.</p>}
      </div>
    )
  }

  if (etapa === 'matrix') {
    return (
      <div style={{ background: 'black', width: '100vw', height: '100vh', overflow: 'hidden', padding: '0', margin: '0' }}>
        {matrix.map(function(linha, i) {
          return <p key={i} style={{ color: '#00ff00', fontFamily: 'monospace', fontSize: '16px', margin: '0', lineHeight: '1.2', whiteSpace: 'nowrap', opacity: '0.9' }}>{linha}</p>
        })}
        <p style={{ color: 'white', textAlign: 'center', fontFamily: 'monospace', fontSize: '14px', marginTop: '10px' }}>DECODIFICANDO DADOS...</p>
      </div>
    )
  }

  if (etapa === 'musica') {
    return (
      <div style={{ background: '#111', width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', textAlign: 'center', padding: '20px' }}>
        <div style={{ fontSize: '110px' }}>🎵</div>
        <h1 style={{ color: 'white', fontSize: '28px' }}>Tocando agora...</h1>
        <p style={{ color: '#00ff00', fontSize: '20px' }}>Happy Nation - Refrao</p>
        <audio src="/happynationcat.mp3" autoPlay controls style={{ marginTop: '20px', width: '280px' }} />
        <p style={{ color: '#777', fontSize: '13px', marginTop: '16px' }}>System ok</p>
        <button onClick={function() { setEtapa('trollado'); tocarSom('https://www.myinstants.com/media/sounds/troll-laugh.mp3') }} style={{ marginTop: '16px', padding: '12px 24px', borderRadius: '10px', border: 'none', background: '#00ff00', fontWeight: 'bold', cursor: 'pointer' }}>Pular musica</button>
      </div>
    )
  }

  if (etapa === 'trollado') {
    return (
      <div style={{ background: '#000', width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', textAlign: 'center', padding: '20px' }}>
        <div style={{ fontSize: '100px' }}>😂</div>
        <h1 style={{ color: '#00ff00', fontSize: '60px', margin: '10px 0' }}>VOCE FOI TROLLADO!</h1>
        <p style={{ color: 'white', fontSize: '20px' }}>Nenhum banco foi hackeado, era pegadinha!</p>
        <button onClick={function() { window.location.reload() }} style={{ marginTop: '20px', padding: '14px 28px', fontSize: '17px', cursor: 'pointer', borderRadius: '12px', border: 'none', background: '#00ff00', fontWeight: 'bold' }}>Trolar de novo</button>
      </div>
    )
  }

  if (etapa === 'transferencia') {
    return (
      <div style={{ background: '#f2f2f2', width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', padding: '20px', boxSizing: 'border-box' }}>
        <div style={{ background: 'white', width: '100%', maxWidth: '420px', borderRadius: '24px', padding: '36px 28px', textAlign: 'center', boxShadow: '0 20px 50px rgba(0,0,0,0.15)' }}>
          <span style={{ background: '#ffe600', padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>System ok</span>
          <div style={{ width: '90px', height: '90px', background: '#e6f9e6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', margin: '22px auto 10px' }}>✅</div>
          <h1 style={{ fontSize: '28px', margin: '10px 0 5px' }}>Transferencia concluida!</h1>
          <p style={{ color: '#777', fontSize: '15px', margin: '0' }}>transferencia bancária</p>
          <p style={{ color: '#999', fontSize: '13px', marginTop: '16px' }}>Aguarde, processando...</p>
        </div>
      </div>
    )
  }

  return (
    <div style={{ background: 'black', color: '#00ff00', width: '100vw', height: '100vh', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: 'monospace', fontSize: '17px', boxSizing: 'border-box' }}>
      <div style={{ width: '100%', maxWidth: '720px', textAlign: 'left' }}>
        <p style={{ color: '#ff0000', fontWeight: 'bold' }}>ACESSO NAO AUTORIZADO DETECTADO</p>
        {linhas.map(function(linha, i) {
          return <p key={i} style={{ margin: '3px 0' }}>{linha}</p>
        })}
        <p>█</p>
      </div>
    </div>
  )
}