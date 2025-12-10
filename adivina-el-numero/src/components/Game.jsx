import { useState } from 'react'
import InputNumber from './InputNumber'
import Message from './Message'
import RestartButton from './RestartButton'

function Game() {
  const [targetNumber] = useState(() => Math.floor(Math.random() * 3) + 1)
  const [userGuess, setUserGuess] = useState('')
  const [message, setMessage] = useState('Adivina un número entre 1 y 100')
  const [gameWon, setGameWon] = useState(false)
  const [attempts, setAttempts] = useState(0)

  const handleGuess = () => {
    const guess = parseInt(userGuess)
    if (isNaN(guess)) return
    
    setAttempts(attempts + 1)
    
    if (guess === targetNumber) {
      setMessage(`¡Correcto! Lo lograste en ${attempts + 1} intentos`)
      setGameWon(true)
    } else if (guess < targetNumber) {
      setMessage('El número es mayor')
    } else {
      setMessage('El número es menor')
    }
    
    setUserGuess('')
  }

  const restartGame = () => {
    window.location.reload()
  }

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Adivina el Número</h1>
      <InputNumber 
        value={userGuess}
        onChange={setUserGuess}
        onSubmit={handleGuess}
        disabled={gameWon}
      />
      <Message message={message} isWon={gameWon} />
      <p>Intentos: {attempts}</p>
      {gameWon && <RestartButton onRestart={restartGame} />}
    </div>
  )
}

export default Game