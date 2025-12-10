function RestartButton({ onRestart }) {
  return (
    <button 
      onClick={onRestart}
      style={{
        padding: '10px 20px',
        fontSize: '16px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        marginTop: '20px'
      }}
    >
      Jugar de Nuevo
    </button>
  )
}

export default RestartButton